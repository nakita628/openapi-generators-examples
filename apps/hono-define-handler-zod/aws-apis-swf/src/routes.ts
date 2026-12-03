import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CountSchema = z.int().min(0)

export type Count = z.infer<typeof CountSchema>

export const TruncatedSchema = z.boolean()

export type Truncated = z.infer<typeof TruncatedSchema>

export const WorkflowExecutionCountSchema = z
  .object({
    count: z.intersection(
      CountSchema,
      z.any().meta({ description: 'The number of workflow executions.' }),
    ),
    truncated: z
      .intersection(
        TruncatedSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the count of workflow executions returned from <a>CountOpenWorkflowExecutions</a> or <a>CountClosedWorkflowExecutions</a> ',
  })

export type WorkflowExecutionCount = z.infer<typeof WorkflowExecutionCountSchema>

export const DomainNameSchema = z.string().min(1).max(256)

export type DomainName = z.infer<typeof DomainNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ExecutionTimeFilterSchema = z
  .object({
    oldestDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Specifies the oldest start or close date and time to return.' }),
    ),
    latestDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Specifies the latest start or close date and time to return.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to filter the workflow executions in visibility APIs by various time-based rules. Each parameter, if specified, defines a rule that must be satisfied by each returned query result. The parameter values are in the <a href="https://en.wikipedia.org/wiki/Unix_time">Unix Time format</a>. For example: <code>"oldestDate": 1325376070.</code> ',
  })

export type ExecutionTimeFilter = z.infer<typeof ExecutionTimeFilterSchema>

export const WorkflowIdSchema = z.string().min(1).max(256)

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const WorkflowExecutionFilterSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z.any().meta({ description: 'The workflowId to pass of match the criteria of this filter.' }),
    ),
  })
  .meta({
    description:
      'Used to filter the workflow executions in visibility APIs by their <code>workflowId</code>.',
  })

export type WorkflowExecutionFilter = z.infer<typeof WorkflowExecutionFilterSchema>

export const NameSchema = z.string().min(1).max(256)

export type Name = z.infer<typeof NameSchema>

export const VersionOptionalSchema = z.string().max(64)

export type VersionOptional = z.infer<typeof VersionOptionalSchema>

export const WorkflowTypeFilterSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: ' Name of the workflow type.' })),
    version: z
      .intersection(
        VersionOptionalSchema,
        z.any().meta({ description: 'Version of the workflow type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to filter workflow execution query results by type. Each parameter, if specified, defines a rule that must be satisfied by each returned result.',
  })

export type WorkflowTypeFilter = z.infer<typeof WorkflowTypeFilterSchema>

export const TagSchema = z.string().min(0).max(256)

export type Tag = z.infer<typeof TagSchema>

export const TagFilterSchema = z
  .object({
    tag: z.intersection(
      TagSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies the tag that must be associated with the execution for it to meet the filter criteria.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
    ),
  })
  .meta({
    description: 'Used to filter the workflow executions in visibility APIs based on a tag.',
  })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const CloseStatusSchema = z.enum([
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'TERMINATED',
  'CONTINUED_AS_NEW',
  'TIMED_OUT',
])

export type CloseStatus = z.infer<typeof CloseStatusSchema>

export const CloseStatusFilterSchema = z
  .object({
    status: z.intersection(
      CloseStatusSchema,
      z
        .any()
        .meta({
          description:
            ' The close status that must match the close status of an execution for it to meet the criteria of this filter.',
        }),
    ),
  })
  .meta({
    description:
      'Used to filter the closed workflow executions in visibility APIs by their close status.',
  })

export type CloseStatusFilter = z.infer<typeof CloseStatusFilterSchema>

export const CountClosedWorkflowExecutionsInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain containing the workflow executions to count.' }),
  ),
  startTimeFilter: z
    .intersection(
      ExecutionTimeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions that meet the start time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
    )
    .exactOptional(),
  closeTimeFilter: z
    .intersection(
      ExecutionTimeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions that meet the close time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
    )
    .exactOptional(),
  executionFilter: z
    .intersection(
      WorkflowExecutionFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  typeFilter: z
    .intersection(
      WorkflowTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, indicates the type of the workflow executions to be counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  tagFilter: z
    .intersection(
      TagFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  closeStatusFilter: z
    .intersection(
      CloseStatusFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions that match this close status are counted. This filter has an affect only if <code>executionStatus</code> is specified as <code>CLOSED</code>.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CountClosedWorkflowExecutionsInput = z.infer<
  typeof CountClosedWorkflowExecutionsInputSchema
>

export const UnknownResourceFaultSchema = z.any()

export type UnknownResourceFault = z.infer<typeof UnknownResourceFaultSchema>

export const OperationNotPermittedFaultSchema = z.any()

export type OperationNotPermittedFault = z.infer<typeof OperationNotPermittedFaultSchema>

export const CountOpenWorkflowExecutionsInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain containing the workflow executions to count.' }),
  ),
  startTimeFilter: z.intersection(
    ExecutionTimeFilterSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the start time criteria that workflow executions must meet in order to be counted.',
      }),
  ),
  typeFilter: z
    .intersection(
      WorkflowTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the type of the workflow executions to be counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  tagFilter: z
    .intersection(
      TagFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  executionFilter: z
    .intersection(
      WorkflowExecutionFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CountOpenWorkflowExecutionsInput = z.infer<
  typeof CountOpenWorkflowExecutionsInputSchema
>

export const PendingTaskCountSchema = z
  .object({
    count: z.intersection(
      CountSchema,
      z.any().meta({ description: 'The number of tasks in the task list.' }),
    ),
    truncated: z
      .intersection(
        TruncatedSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the count of tasks in a task list.' })

export type PendingTaskCount = z.infer<typeof PendingTaskCountSchema>

export const TaskListSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the task list.' })),
  })
  .meta({ description: 'Represents a task list.' })

export type TaskList = z.infer<typeof TaskListSchema>

export const CountPendingActivityTasksInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain that contains the task list.' }),
  ),
  taskList: z.intersection(
    TaskListSchema,
    z.any().meta({ description: 'The name of the task list.' }),
  ),
})

export type CountPendingActivityTasksInput = z.infer<typeof CountPendingActivityTasksInputSchema>

export const CountPendingDecisionTasksInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain that contains the task list.' }),
  ),
  taskList: z.intersection(
    TaskListSchema,
    z.any().meta({ description: 'The name of the task list.' }),
  ),
})

export type CountPendingDecisionTasksInput = z.infer<typeof CountPendingDecisionTasksInputSchema>

export const VersionSchema = z.string().min(1).max(64)

export type Version = z.infer<typeof VersionSchema>

export const ActivityTypeSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of this activity.</p> <note> <p>The combination of activity type name and version must be unique within a domain.</p> </note>',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version of this activity.</p> <note> <p>The combination of activity type name and version must be unique with in a domain.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Represents an activity type.' })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const DeprecateActivityTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the activity type is registered.' }),
  ),
  activityType: z.intersection(
    ActivityTypeSchema,
    z.any().meta({ description: 'The activity type to deprecate.' }),
  ),
})

export type DeprecateActivityTypeInput = z.infer<typeof DeprecateActivityTypeInputSchema>

export const TypeDeprecatedFaultSchema = z.any()

export type TypeDeprecatedFault = z.infer<typeof TypeDeprecatedFaultSchema>

export const DeprecateDomainInputSchema = z.object({
  name: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain to deprecate.' }),
  ),
})

export type DeprecateDomainInput = z.infer<typeof DeprecateDomainInputSchema>

export const DomainDeprecatedFaultSchema = z.any()

export type DomainDeprecatedFault = z.infer<typeof DomainDeprecatedFaultSchema>

export const WorkflowTypeSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p> The name of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
        }),
    ),
    version: z.intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            '<p> The version of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Represents a workflow type.' })

export type WorkflowType = z.infer<typeof WorkflowTypeSchema>

export const DeprecateWorkflowTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the workflow type is registered.' }),
  ),
  workflowType: z.intersection(
    WorkflowTypeSchema,
    z.any().meta({ description: 'The workflow type to deprecate.' }),
  ),
})

export type DeprecateWorkflowTypeInput = z.infer<typeof DeprecateWorkflowTypeInputSchema>

export const RegistrationStatusSchema = z.enum(['REGISTERED', 'DEPRECATED'])

export type RegistrationStatus = z.infer<typeof RegistrationStatusSchema>

export const DescriptionSchema = z.string().max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const ActivityTypeInfoSchema = z
  .object({
    activityType: z.intersection(
      ActivityTypeSchema,
      z
        .any()
        .meta({
          description: 'The <a>ActivityType</a> type structure representing the activity type.',
        }),
    ),
    status: z.intersection(
      RegistrationStatusSchema,
      z.any().meta({ description: 'The current status of the activity type.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the activity type provided in <a>RegisterActivityType</a>.',
          }),
      )
      .exactOptional(),
    creationDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time this activity type was created through <a>RegisterActivityType</a>.',
        }),
    ),
    deprecationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'If DEPRECATED, the date and time <a>DeprecateActivityType</a> was called.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an activity type.' })

export type ActivityTypeInfo = z.infer<typeof ActivityTypeInfoSchema>

export const DurationInSecondsOptionalSchema = z.string().max(8)

export type DurationInSecondsOptional = z.infer<typeof DurationInSecondsOptionalSchema>

export const TaskPrioritySchema = z.string()

export type TaskPriority = z.infer<typeof TaskPrioritySchema>

export const ActivityTypeConfigurationSchema = z
  .object({
    defaultTaskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The default maximum duration for tasks of an activity type specified when registering the activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    defaultTaskHeartbeatTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The default maximum time, in seconds, before which a worker processing a task must report progress by calling <a>RecordActivityTaskHeartbeat</a>.</p> <p>You can specify this value only when <i>registering</i> an activity type. The registered default value can be overridden when you schedule a task through the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    defaultTaskList: z
      .intersection(
        TaskListSchema,
        z
          .any()
          .meta({
            description:
              " The default task list specified for this activity type at registration. This default is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>. You can override the default registered task list when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
          }),
      )
      .exactOptional(),
    defaultTaskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> The default task priority for tasks of this activity type, specified at registration. If not set, then <code>0</code> is used as the default priority. This default can be overridden when scheduling an activity task.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    defaultTaskScheduleToStartTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The default maximum duration, specified when registering the activity type, that a task of an activity type can wait before being assigned to a worker. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    defaultTaskScheduleToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The default maximum duration, specified when registering the activity type, for tasks of this activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration settings registered with the activity type.' })

export type ActivityTypeConfiguration = z.infer<typeof ActivityTypeConfigurationSchema>

export const ActivityTypeDetailSchema = z
  .object({
    typeInfo: z.intersection(
      ActivityTypeInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>General information about the activity type.</p> <p>The status of activity type (returned in the ActivityTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running. </p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateActivityType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new tasks of this type. </p> </li> </ul>',
        }),
    ),
    configuration: z.intersection(
      ActivityTypeConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration settings registered with the activity type.' }),
    ),
  })
  .meta({ description: 'Detailed information about an activity type.' })

export type ActivityTypeDetail = z.infer<typeof ActivityTypeDetailSchema>

export const DescribeActivityTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the activity type is registered.' }),
  ),
  activityType: z.intersection(
    ActivityTypeSchema,
    z
      .any()
      .meta({
        description:
          'The activity type to get information about. Activity types are identified by the <code>name</code> and <code>version</code> that were supplied when the activity was registered.',
      }),
  ),
})

export type DescribeActivityTypeInput = z.infer<typeof DescribeActivityTypeInputSchema>

export const ArnSchema = z.string().min(1).max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const DomainInfoSchema = z
  .object({
    name: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: 'The name of the domain. This name is unique within the account.' }),
    ),
    status: z.intersection(
      RegistrationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the domain:</p> <ul> <li> <p> <code>REGISTERED</code> – The domain is properly registered and available. You can use this domain for registering types and creating new workflow executions. </p> </li> <li> <p> <code>DEPRECATED</code> – The domain was deprecated using <a>DeprecateDomain</a>, but is still in use. You should not create new workflow executions in this domain. </p> </li> </ul>',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: 'The description of the domain provided through <a>RegisterDomain</a>.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the domain.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains general information about a domain.' })

export type DomainInfo = z.infer<typeof DomainInfoSchema>

export const DurationInDaysSchema = z.string().min(1).max(8)

export type DurationInDays = z.infer<typeof DurationInDaysSchema>

export const DomainConfigurationSchema = z
  .object({
    workflowExecutionRetentionPeriodInDays: z.intersection(
      DurationInDaysSchema,
      z.any().meta({ description: 'The retention period for workflow executions in this domain.' }),
    ),
  })
  .meta({ description: 'Contains the configuration settings of a domain.' })

export type DomainConfiguration = z.infer<typeof DomainConfigurationSchema>

export const DomainDetailSchema = z
  .object({
    domainInfo: z.intersection(
      DomainInfoSchema,
      z
        .any()
        .meta({
          description:
            'The basic information about a domain, such as its name, status, and description.',
        }),
    ),
    configuration: z.intersection(
      DomainConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "The domain configuration. Currently, this includes only the domain's retention period.",
        }),
    ),
  })
  .meta({ description: 'Contains details of a domain.' })

export type DomainDetail = z.infer<typeof DomainDetailSchema>

export const DescribeDomainInputSchema = z.object({
  name: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain to describe.' }),
  ),
})

export type DescribeDomainInput = z.infer<typeof DescribeDomainInputSchema>

export const WorkflowRunIdSchema = z.string().min(1).max(64)

export type WorkflowRunId = z.infer<typeof WorkflowRunIdSchema>

export const WorkflowExecutionSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description: 'The user defined identifier associated with the workflow execution.',
        }),
    ),
    runId: z.intersection(
      WorkflowRunIdSchema,
      z
        .any()
        .meta({ description: 'A system-generated unique identifier for the workflow execution.' }),
    ),
  })
  .meta({ description: 'Represents a workflow execution.' })

export type WorkflowExecution = z.infer<typeof WorkflowExecutionSchema>

export const ExecutionStatusSchema = z.enum(['OPEN', 'CLOSED'])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const TagListSchema = z.array(TagSchema).max(5)

export type TagList = z.infer<typeof TagListSchema>

export const CanceledSchema = z.boolean()

export type Canceled = z.infer<typeof CanceledSchema>

export const WorkflowExecutionInfoSchema = z
  .object({
    execution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The workflow execution this information is about.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the workflow execution.' }),
    ),
    startTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the execution was started.' }),
    ),
    closeTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the workflow execution was closed. Set only if the execution status is CLOSED.',
          }),
      )
      .exactOptional(),
    executionStatus: z.intersection(
      ExecutionStatusSchema,
      z.any().meta({ description: 'The current status of the execution.' }),
    ),
    closeStatus: z
      .intersection(
        CloseStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the execution status is closed then this specifies how the execution was closed:</p> <ul> <li> <p> <code>COMPLETED</code> – the execution was successfully completed.</p> </li> <li> <p> <code>CANCELED</code> – the execution was canceled.Cancellation allows the implementation to gracefully clean up before the execution is closed.</p> </li> <li> <p> <code>TERMINATED</code> – the execution was force terminated.</p> </li> <li> <p> <code>FAILED</code> – the execution failed to complete.</p> </li> <li> <p> <code>TIMED_OUT</code> – the execution did not complete in the alloted time and was automatically timed out.</p> </li> <li> <p> <code>CONTINUED_AS_NEW</code> – the execution is logically continued. This means the current execution was completed and a new execution was started to carry on the workflow.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    parent: z
      .intersection(
        WorkflowExecutionSchema,
        z
          .any()
          .meta({
            description:
              'If this workflow execution is a child of another execution then contains the workflow execution that started this execution.',
          }),
      )
      .exactOptional(),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags associated with the workflow execution. Tags can be used to identify and list workflow executions of interest through the visibility APIs. A workflow execution can have a maximum of 5 tags.',
          }),
      )
      .exactOptional(),
    cancelRequested: z
      .intersection(
        CanceledSchema,
        z
          .any()
          .meta({
            description: 'Set to true if a cancellation is requested for this workflow execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a workflow execution.' })

export type WorkflowExecutionInfo = z.infer<typeof WorkflowExecutionInfoSchema>

export const DurationInSecondsSchema = z.string().min(1).max(8)

export type DurationInSeconds = z.infer<typeof DurationInSecondsSchema>

export const ChildPolicySchema = z.enum(['TERMINATE', 'REQUEST_CANCEL', 'ABANDON'])

export type ChildPolicy = z.infer<typeof ChildPolicySchema>

export const WorkflowExecutionConfigurationSchema = z
  .object({
    taskStartToCloseTimeout: z.intersection(
      DurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum duration allowed for decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    ),
    executionStartToCloseTimeout: z.intersection(
      DurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The total duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    ),
    taskList: z.intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            'The task list used for the decision tasks generated for this workflow execution.',
        }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>The priority assigned to decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The IAM role attached to the child workflow execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration settings for a workflow execution including timeout values, tasklist etc. These configuration settings are determined from the defaults specified when registering the workflow type and those specified when starting the workflow execution.',
  })

export type WorkflowExecutionConfiguration = z.infer<typeof WorkflowExecutionConfigurationSchema>

export const OpenDecisionTasksCountSchema = z.int().min(0).max(1)

export type OpenDecisionTasksCount = z.infer<typeof OpenDecisionTasksCountSchema>

export const WorkflowExecutionOpenCountsSchema = z
  .object({
    openActivityTasks: z.intersection(
      CountSchema,
      z
        .any()
        .meta({ description: 'The count of activity tasks whose status is <code>OPEN</code>.' }),
    ),
    openDecisionTasks: z.intersection(
      OpenDecisionTasksCountSchema,
      z
        .any()
        .meta({
          description:
            'The count of decision tasks whose status is OPEN. A workflow execution can have at most one open decision task.',
        }),
    ),
    openTimers: z.intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The count of timers started by this workflow execution that have not fired yet.',
        }),
    ),
    openChildWorkflowExecutions: z.intersection(
      CountSchema,
      z
        .any()
        .meta({
          description: 'The count of child workflow executions whose status is <code>OPEN</code>.',
        }),
    ),
    openLambdaFunctions: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({ description: 'The count of Lambda tasks whose status is <code>OPEN</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the counts of open tasks, child workflow executions and timers for a workflow execution.',
  })

export type WorkflowExecutionOpenCounts = z.infer<typeof WorkflowExecutionOpenCountsSchema>

export const DataSchema = z.string().max(32768)

export type Data = z.infer<typeof DataSchema>

export const WorkflowExecutionDetailSchema = z
  .object({
    executionInfo: z.intersection(
      WorkflowExecutionInfoSchema,
      z.any().meta({ description: 'Information about the workflow execution.' }),
    ),
    executionConfiguration: z.intersection(
      WorkflowExecutionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings for this workflow execution including timeout values, tasklist etc.',
        }),
    ),
    openCounts: z.intersection(
      WorkflowExecutionOpenCountsSchema,
      z
        .any()
        .meta({
          description:
            'The number of tasks for this workflow execution. This includes open and closed tasks of all types.',
        }),
    ),
    latestActivityTaskTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the last activity task was scheduled for this workflow execution. You can use this information to determine if the workflow has not made progress for an unusually long period of time and might require a corrective action.',
          }),
      )
      .exactOptional(),
    latestExecutionContext: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The latest executionContext provided by the decider for this workflow execution. A decider can provide an executionContext (a free-form string) when closing a decision task using <a>RespondDecisionTaskCompleted</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a workflow execution.' })

export type WorkflowExecutionDetail = z.infer<typeof WorkflowExecutionDetailSchema>

export const DescribeWorkflowExecutionInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain containing the workflow execution.' }),
  ),
  execution: z.intersection(
    WorkflowExecutionSchema,
    z.any().meta({ description: 'The workflow execution to describe.' }),
  ),
})

export type DescribeWorkflowExecutionInput = z.infer<typeof DescribeWorkflowExecutionInputSchema>

export const WorkflowTypeInfoSchema = z
  .object({
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The workflow type this information is about.' }),
    ),
    status: z.intersection(
      RegistrationStatusSchema,
      z.any().meta({ description: 'The current status of the workflow type.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the type registered through <a>RegisterWorkflowType</a>.',
          }),
      )
      .exactOptional(),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when this type was registered.' }),
    ),
    deprecationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'If the type is in deprecated state, then it is set to the date when the type was deprecated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a workflow type.' })

export type WorkflowTypeInfo = z.infer<typeof WorkflowTypeInfoSchema>

export const WorkflowTypeConfigurationSchema = z
  .object({
    defaultTaskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p> The default maximum duration, specified when registering the workflow type, that a decision task for executions of this workflow type might take before returning completion or failure. If the task doesn'tdo close in the specified time then the task is automatically timed out and rescheduled. If the decider eventually reports a completion or failure, it is ignored. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
          }),
      )
      .exactOptional(),
    defaultExecutionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The default maximum duration, specified when registering the workflow type, for executions of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    defaultTaskList: z
      .intersection(
        TaskListSchema,
        z
          .any()
          .meta({
            description:
              ' The default task list, specified when registering the workflow type, for decisions tasks scheduled for workflow executions of this type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.',
          }),
      )
      .exactOptional(),
    defaultTaskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> The default task priority, specified when registering the workflow type, for all decision tasks of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> decision.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    defaultChildPolicy: z
      .intersection(
        ChildPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p> The default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    defaultLambdaRole: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when starting this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration settings of a workflow type.' })

export type WorkflowTypeConfiguration = z.infer<typeof WorkflowTypeConfigurationSchema>

export const WorkflowTypeDetailSchema = z
  .object({
    typeInfo: z.intersection(
      WorkflowTypeInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>General information about the workflow type.</p> <p>The status of the workflow type (returned in the WorkflowTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running.</p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateWorkflowType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new workflow executions of this type.</p> </li> </ul>',
        }),
    ),
    configuration: z.intersection(
      WorkflowTypeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings of the workflow type registered through <a>RegisterWorkflowType</a> ',
        }),
    ),
  })
  .meta({ description: 'Contains details about a workflow type.' })

export type WorkflowTypeDetail = z.infer<typeof WorkflowTypeDetailSchema>

export const DescribeWorkflowTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which this workflow type is registered.' }),
  ),
  workflowType: z.intersection(
    WorkflowTypeSchema,
    z.any().meta({ description: 'The workflow type to describe.' }),
  ),
})

export type DescribeWorkflowTypeInput = z.infer<typeof DescribeWorkflowTypeInputSchema>

export const EventTypeSchema = z.enum([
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
])

export type EventType = z.infer<typeof EventTypeSchema>

export const EventIdSchema = z.int()

export type EventId = z.infer<typeof EventIdSchema>

export const WorkflowRunIdOptionalSchema = z.string().max(64)

export type WorkflowRunIdOptional = z.infer<typeof WorkflowRunIdOptionalSchema>

export const WorkflowExecutionStartedEventAttributesSchema = z
  .object({
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input provided to the workflow execution.' }),
      )
      .exactOptional(),
    executionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    taskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum duration of decision tasks for this workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
    taskList: z.intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            'The name of the task list for scheduling the decision tasks for this workflow execution.',
        }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({ description: 'The priority of the decision tasks in the workflow execution.' }),
      )
      .exactOptional(),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The workflow type of this execution.' }),
    ),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags associated with this workflow execution. An execution can have up to 5 tags.',
          }),
      )
      .exactOptional(),
    continuedExecutionRunId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If this workflow execution was started due to a <code>ContinueAsNewWorkflowExecution</code> decision, then it contains the <code>runId</code> of the previous workflow execution that was closed and continued as this execution.',
          }),
      )
      .exactOptional(),
    parentWorkflowExecution: z
      .intersection(
        WorkflowExecutionSchema,
        z
          .any()
          .meta({
            description:
              "The source workflow execution that started this workflow execution. The member isn't set if the workflow execution was not started by a workflow.",
          }),
      )
      .exactOptional(),
    parentInitiatedEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this workflow execution. The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          }),
      )
      .exactOptional(),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The IAM role attached to the workflow execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details of <code>WorkflowExecutionStarted</code> event.' })

export type WorkflowExecutionStartedEventAttributes = z.infer<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = z
  .object({
    result: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The result produced by the workflow execution upon successful completion.',
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionCompleted</code> event.',
  })

export type WorkflowExecutionCompletedEventAttributes = z.infer<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const CompleteWorkflowExecutionFailedCauseSchema = z.enum([
  'UNHANDLED_DECISION',
  'OPERATION_NOT_PERMITTED',
])

export type CompleteWorkflowExecutionFailedCause = z.infer<
  typeof CompleteWorkflowExecutionFailedCauseSchema
>

export const CompleteWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    cause: z.intersection(
      CompleteWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>CompleteWorkflowExecutionFailed</code> event.',
  })

export type CompleteWorkflowExecutionFailedEventAttributes = z.infer<
  typeof CompleteWorkflowExecutionFailedEventAttributesSchema
>

export const FailureReasonSchema = z.string().max(256)

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const WorkflowExecutionFailedEventAttributesSchema = z
  .object({
    reason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The descriptive reason provided for the failure.' }),
      )
      .exactOptional(),
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'The details of the failure.' }))
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>WorkflowExecutionFailed</code> event.' })

export type WorkflowExecutionFailedEventAttributes = z.infer<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const FailWorkflowExecutionFailedCauseSchema = z.enum([
  'UNHANDLED_DECISION',
  'OPERATION_NOT_PERMITTED',
])

export type FailWorkflowExecutionFailedCause = z.infer<
  typeof FailWorkflowExecutionFailedCauseSchema
>

export const FailWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    cause: z.intersection(
      FailWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>FailWorkflowExecutionFailed</code> event.',
  })

export type FailWorkflowExecutionFailedEventAttributes = z.infer<
  typeof FailWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimeoutTypeSchema = z.literal('START_TO_CLOSE')

export type WorkflowExecutionTimeoutType = z.infer<typeof WorkflowExecutionTimeoutTypeSchema>

export const WorkflowExecutionTimedOutEventAttributesSchema = z
  .object({
    timeoutType: z.intersection(
      WorkflowExecutionTimeoutTypeSchema,
      z.any().meta({ description: 'The type of timeout that caused this event.' }),
    ),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionTimedOut</code> event.',
  })

export type WorkflowExecutionTimedOutEventAttributes = z.infer<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = z
  .object({
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'The details of the cancellation.' }))
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionCanceled</code> event.',
  })

export type WorkflowExecutionCanceledEventAttributes = z.infer<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const CancelWorkflowExecutionFailedCauseSchema = z.enum([
  'UNHANDLED_DECISION',
  'OPERATION_NOT_PERMITTED',
])

export type CancelWorkflowExecutionFailedCause = z.infer<
  typeof CancelWorkflowExecutionFailedCauseSchema
>

export const CancelWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    cause: z.intersection(
      CancelWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>CancelWorkflowExecutionFailed</code> event.',
  })

export type CancelWorkflowExecutionFailedEventAttributes = z.infer<
  typeof CancelWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = z
  .object({
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input provided to the new workflow execution.' }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    newExecutionRunId: z.intersection(
      WorkflowRunIdSchema,
      z.any().meta({ description: 'The <code>runId</code> of the new workflow execution.' }),
    ),
    executionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The total duration allowed for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    taskList: z.intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            'The task list to use for the decisions of the new (continued) workflow execution.',
        }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority of the task to use for the decisions of the new (continued) workflow execution.',
          }),
      )
      .exactOptional(),
    taskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum duration of decision tasks for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The list of tags associated with the new workflow execution.' }),
      )
      .exactOptional(),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The workflow type of this execution.' }),
    ),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The IAM role to attach to the new (continued) workflow execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionContinuedAsNew</code> event.',
  })

export type WorkflowExecutionContinuedAsNewEventAttributes = z.infer<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const ContinueAsNewWorkflowExecutionFailedCauseSchema = z.enum([
  'UNHANDLED_DECISION',
  'WORKFLOW_TYPE_DEPRECATED',
  'WORKFLOW_TYPE_DOES_NOT_EXIST',
  'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_TASK_LIST_UNDEFINED',
  'DEFAULT_CHILD_POLICY_UNDEFINED',
  'CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED',
  'OPERATION_NOT_PERMITTED',
])

export type ContinueAsNewWorkflowExecutionFailedCause = z.infer<
  typeof ContinueAsNewWorkflowExecutionFailedCauseSchema
>

export const ContinueAsNewWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    cause: z.intersection(
      ContinueAsNewWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the details of the <code>ContinueAsNewWorkflowExecutionFailed</code> event.',
  })

export type ContinueAsNewWorkflowExecutionFailedEventAttributes = z.infer<
  typeof ContinueAsNewWorkflowExecutionFailedEventAttributesSchema
>

export const TerminateReasonSchema = z.string().max(256)

export type TerminateReason = z.infer<typeof TerminateReasonSchema>

export const WorkflowExecutionTerminatedCauseSchema = z.enum([
  'CHILD_POLICY_APPLIED',
  'EVENT_LIMIT_EXCEEDED',
  'OPERATOR_INITIATED',
])

export type WorkflowExecutionTerminatedCause = z.infer<
  typeof WorkflowExecutionTerminatedCauseSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = z
  .object({
    reason: z
      .intersection(
        TerminateReasonSchema,
        z.any().meta({ description: 'The reason provided for the termination.' }),
      )
      .exactOptional(),
    details: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The details provided for the termination.' }),
      )
      .exactOptional(),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
    cause: z
      .intersection(
        WorkflowExecutionTerminatedCauseSchema,
        z
          .any()
          .meta({
            description:
              'If set, indicates that the workflow execution was automatically terminated, and specifies the cause. This happens if the parent workflow execution times out or is terminated and the child policy is set to terminate child executions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionTerminated</code> event.',
  })

export type WorkflowExecutionTerminatedEventAttributes = z.infer<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedCauseSchema = z.literal('CHILD_POLICY_APPLIED')

export type WorkflowExecutionCancelRequestedCause = z.infer<
  typeof WorkflowExecutionCancelRequestedCauseSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = z
  .object({
    externalWorkflowExecution: z
      .intersection(
        WorkflowExecutionSchema,
        z
          .any()
          .meta({
            description:
              'The external workflow execution for which the cancellation was requested.',
          }),
      )
      .exactOptional(),
    externalInitiatedEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        WorkflowExecutionCancelRequestedCauseSchema,
        z
          .any()
          .meta({
            description:
              'If set, indicates that the request to cancel the workflow execution was automatically generated, and specifies the cause. This happens if the parent workflow execution times out or is terminated, and the child policy is set to cancel child executions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionCancelRequested</code> event.',
  })

export type WorkflowExecutionCancelRequestedEventAttributes = z.infer<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const DecisionTaskScheduledEventAttributesSchema = z
  .object({
    taskList: z.intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description: 'The name of the task list in which the decision task was scheduled.',
        }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> A task priority that, if set, specifies the priority for this decision task. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    startToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The maximum duration for this decision task. The task is considered timed out if it doesn't completed within this duration.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about the <code>DecisionTaskScheduled</code> event.' })

export type DecisionTaskScheduledEventAttributes = z.infer<
  typeof DecisionTaskScheduledEventAttributesSchema
>

export const IdentitySchema = z.string().max(256)

export type Identity = z.infer<typeof IdentitySchema>

export const DecisionTaskStartedEventAttributesSchema = z
  .object({
    identity: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description:
              'Identity of the decider making the request. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
          }),
      )
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>DecisionTaskStarted</code> event.' })

export type DecisionTaskStartedEventAttributes = z.infer<
  typeof DecisionTaskStartedEventAttributesSchema
>

export const DecisionTaskCompletedEventAttributesSchema = z
  .object({
    executionContext: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'User defined context for the workflow execution.' }),
      )
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>DecisionTaskCompleted</code> event.' })

export type DecisionTaskCompletedEventAttributes = z.infer<
  typeof DecisionTaskCompletedEventAttributesSchema
>

export const DecisionTaskTimeoutTypeSchema = z.literal('START_TO_CLOSE')

export type DecisionTaskTimeoutType = z.infer<typeof DecisionTaskTimeoutTypeSchema>

export const DecisionTaskTimedOutEventAttributesSchema = z
  .object({
    timeoutType: z.intersection(
      DecisionTaskTimeoutTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of timeout that expired before the decision task could be completed.',
        }),
    ),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>DecisionTaskTimedOut</code> event.' })

export type DecisionTaskTimedOutEventAttributes = z.infer<
  typeof DecisionTaskTimedOutEventAttributesSchema
>

export const ActivityIdSchema = z.string().min(1).max(256)

export type ActivityId = z.infer<typeof ActivityIdSchema>

export const ActivityTaskScheduledEventAttributesSchema = z
  .object({
    activityType: z.intersection(
      ActivityTypeSchema,
      z.any().meta({ description: 'The type of the activity task.' }),
    ),
    activityId: z.intersection(
      ActivityIdSchema,
      z.any().meta({ description: 'The unique ID of the activity task.' }),
    ),
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input provided to the activity task.' }),
      )
      .exactOptional(),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
          }),
      )
      .exactOptional(),
    scheduleToStartTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time the activity task can wait to be assigned to a worker.',
          }),
      )
      .exactOptional(),
    scheduleToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z.any().meta({ description: 'The maximum amount of time for this activity task.' }),
      )
      .exactOptional(),
    startToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time a worker may take to process the activity task.',
          }),
      )
      .exactOptional(),
    taskList: z.intersection(
      TaskListSchema,
      z.any().meta({ description: 'The task list in which the activity task has been scheduled.' }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> The priority to assign to the scheduled activity task. If set, this overrides any default priority value that was assigned when the activity type was registered.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    heartbeatTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time before which the worker processing this task must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or return a result, it is ignored.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskScheduled</code> event.' })

export type ActivityTaskScheduledEventAttributes = z.infer<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = z
  .object({
    identity: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({
            description:
              'Identity of the worker that was assigned this task. This aids diagnostics when problems arise. The form of this identity is user defined.',
          }),
      )
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskStarted</code> event.' })

export type ActivityTaskStartedEventAttributes = z.infer<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = z
  .object({
    result: z
      .intersection(DataSchema, z.any().meta({ description: 'The results of the activity task.' }))
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskCompleted</code> event.' })

export type ActivityTaskCompletedEventAttributes = z.infer<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = z
  .object({
    reason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reason provided for the failure.' }),
      )
      .exactOptional(),
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'The details of the failure.' }))
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskFailed</code> event.' })

export type ActivityTaskFailedEventAttributes = z.infer<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskTimeoutTypeSchema = z.enum([
  'START_TO_CLOSE',
  'SCHEDULE_TO_START',
  'SCHEDULE_TO_CLOSE',
  'HEARTBEAT',
])

export type ActivityTaskTimeoutType = z.infer<typeof ActivityTaskTimeoutTypeSchema>

export const LimitedDataSchema = z.string().max(2048)

export type LimitedData = z.infer<typeof LimitedDataSchema>

export const ActivityTaskTimedOutEventAttributesSchema = z
  .object({
    timeoutType: z.intersection(
      ActivityTaskTimeoutTypeSchema,
      z.any().meta({ description: 'The type of the timeout that caused this event.' }),
    ),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    details: z
      .intersection(
        LimitedDataSchema,
        z
          .any()
          .meta({
            description:
              'Contains the content of the <code>details</code> parameter for the last call made by the activity to <code>RecordActivityTaskHeartbeat</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskTimedOut</code> event.' })

export type ActivityTaskTimedOutEventAttributes = z.infer<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const ActivityTaskCanceledEventAttributesSchema = z
  .object({
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'Details of the cancellation.' }))
      .exactOptional(),
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    latestCancelRequestedEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'If set, contains the ID of the last <code>ActivityTaskCancelRequested</code> event recorded for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of the <code>ActivityTaskCanceled</code> event.' })

export type ActivityTaskCanceledEventAttributes = z.infer<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = z
  .object({
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    activityId: z.intersection(
      ActivityIdSchema,
      z.any().meta({ description: 'The unique ID of the task.' }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ActivityTaskCancelRequested</code> event.',
  })

export type ActivityTaskCancelRequestedEventAttributes = z.infer<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const SignalNameSchema = z.string().min(1).max(256)

export type SignalName = z.infer<typeof SignalNameSchema>

export const WorkflowExecutionSignaledEventAttributesSchema = z
  .object({
    signalName: z.intersection(
      SignalNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the signal received. The decider can use the signal name and inputs to determine how to the process the signal.',
        }),
    ),
    input: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The inputs provided with the signal. The decider can use the signal name and inputs to determine how to process the signal.',
          }),
      )
      .exactOptional(),
    externalWorkflowExecution: z
      .intersection(
        WorkflowExecutionSchema,
        z
          .any()
          .meta({
            description:
              'The workflow execution that sent the signal. This is set only of the signal was sent by another workflow execution.',
          }),
      )
      .exactOptional(),
    externalInitiatedEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflow</code> decision to signal this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event. This field is set only if the signal was initiated by another workflow execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides the details of the <code>WorkflowExecutionSignaled</code> event.',
  })

export type WorkflowExecutionSignaledEventAttributes = z.infer<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const MarkerNameSchema = z.string().min(1).max(256)

export type MarkerName = z.infer<typeof MarkerNameSchema>

export const MarkerRecordedEventAttributesSchema = z
  .object({
    markerName: z.intersection(
      MarkerNameSchema,
      z.any().meta({ description: 'The name of the marker.' }),
    ),
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'The details of the marker.' }))
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarker</code> decision that requested this marker. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>MarkerRecorded</code> event.' })

export type MarkerRecordedEventAttributes = z.infer<typeof MarkerRecordedEventAttributesSchema>

export const RecordMarkerFailedCauseSchema = z.literal('OPERATION_NOT_PERMITTED')

export type RecordMarkerFailedCause = z.infer<typeof RecordMarkerFailedCauseSchema>

export const RecordMarkerFailedEventAttributesSchema = z
  .object({
    markerName: z.intersection(
      MarkerNameSchema,
      z.any().meta({ description: "The marker's name." }),
    ),
    cause: z.intersection(
      RecordMarkerFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarkerFailed</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>RecordMarkerFailed</code> event.' })

export type RecordMarkerFailedEventAttributes = z.infer<
  typeof RecordMarkerFailedEventAttributesSchema
>

export const TimerIdSchema = z.string().min(1).max(256)

export type TimerId = z.infer<typeof TimerIdSchema>

export const TimerStartedEventAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z.any().meta({ description: 'The unique ID of the timer that was started.' }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
          }),
      )
      .exactOptional(),
    startToFireTimeout: z.intersection(
      DurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The duration of time after which the timer fires.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>TimerStarted</code> event.' })

export type TimerStartedEventAttributes = z.infer<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z.any().meta({ description: 'The unique ID of the timer that fired.' }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>TimerFired</code> event.' })

export type TimerFiredEventAttributes = z.infer<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z.any().meta({ description: 'The unique ID of the timer that was canceled.' }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: ' Provides the details of the <code>TimerCanceled</code> event. ' })

export type TimerCanceledEventAttributes = z.infer<typeof TimerCanceledEventAttributesSchema>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z.any().meta({ description: 'The <code>workflowId</code> of the child workflow execution.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "Data attached to the event that can be used by the decider in subsequent decision tasks. This data isn't sent to the activity.",
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The inputs provided to the child workflow execution.' }),
      )
      .exactOptional(),
    executionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The maximum duration for the child workflow execution. If the workflow execution isn't closed within this duration, it is timed out and force-terminated.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
          }),
      )
      .exactOptional(),
    taskList: z.intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            'The name of the task list used for the decision tasks of the child workflow execution.',
        }),
    ),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> The priority assigned for the decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the cause of events.',
        }),
    ),
    childPolicy: z.intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The policy to use for the child workflow executions if this execution gets terminated by explicitly calling the <a>TerminateWorkflowExecution</a> action or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    ),
    taskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum duration allowed for the decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'The list of tags to associated with the child workflow execution.',
          }),
      )
      .exactOptional(),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The IAM role to attach to the child workflow execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionInitiated</code> event.',
  })

export type StartChildWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that was started.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ChildWorkflowExecutionStarted</code> event.',
  })

export type ChildWorkflowExecutionStartedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that was completed.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    result: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The result of the child workflow execution.' }),
      )
      .exactOptional(),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ChildWorkflowExecutionCompleted</code> event.',
  })

export type ChildWorkflowExecutionCompletedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that failed.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    reason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reason for the failure (if provided).' }),
      )
      .exactOptional(),
    details: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The details of the failure (if provided).' }),
      )
      .exactOptional(),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ChildWorkflowExecutionFailed</code> event.',
  })

export type ChildWorkflowExecutionFailedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that timed out.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    timeoutType: z.intersection(
      WorkflowExecutionTimeoutTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the timeout that caused the child workflow execution to time out.',
        }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ChildWorkflowExecutionTimedOut</code> event.',
  })

export type ChildWorkflowExecutionTimedOutEventAttributes = z.infer<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that was canceled.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    details: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'Details of the cancellation (if provided).' }),
      )
      .exactOptional(),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provide details of the <code>ChildWorkflowExecutionCanceled</code> event.',
  })

export type ChildWorkflowExecutionCanceledEventAttributes = z.infer<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The child workflow execution that was terminated.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: 'The type of the child workflow execution.' }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ChildWorkflowExecutionTerminated</code> event.',
  })

export type ChildWorkflowExecutionTerminatedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({ description: 'The <code>workflowId</code> of the external workflow execution.' }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The <code>runId</code> of the external workflow execution to send the signal to.',
          }),
      )
      .exactOptional(),
    signalName: z.intersection(
      SignalNameSchema,
      z.any().meta({ description: 'The name of the signal.' }),
    ),
    input: z
      .intersection(DataSchema, z.any().meta({ description: 'The input provided to the signal.' }))
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'Data attached to the event that can be used by the decider in subsequent decision tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionInitiated</code> event.',
  })

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z
        .any()
        .meta({ description: 'The external workflow execution that the signal was delivered to.' }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionSignaled</code> event.',
  })

export type ExternalWorkflowExecutionSignaledEventAttributes = z.infer<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedCauseSchema = z.enum([
  'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
  'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
  'OPERATION_NOT_PERMITTED',
])

export type SignalExternalWorkflowExecutionFailedCause = z.infer<
  typeof SignalExternalWorkflowExecutionFailedCauseSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>workflowId</code> of the external workflow execution that the signal was being delivered to.',
        }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The <code>runId</code> of the external workflow execution that the signal was being delivered to.',
          }),
      )
      .exactOptional(),
    cause: z.intersection(
      SignalExternalWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionFailed</code> event.',
  })

export type SignalExternalWorkflowExecutionFailedEventAttributes = z.infer<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = z
  .object({
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z
        .any()
        .meta({
          description:
            'The external workflow execution to which the cancellation request was delivered.',
        }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionCancelRequested</code> event.',
  })

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = z.infer<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>workflowId</code> of the external workflow execution to be canceled.',
        }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The <code>runId</code> of the external workflow execution to be canceled.',
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event.',
  })

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedCauseSchema = z.enum([
  'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
  'REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
  'OPERATION_NOT_PERMITTED',
])

export type RequestCancelExternalWorkflowExecutionFailedCause = z.infer<
  typeof RequestCancelExternalWorkflowExecutionFailedCauseSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>workflowId</code> of the external workflow to which the cancel request was to be delivered.',
        }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z.any().meta({ description: 'The <code>runId</code> of the external workflow execution.' }),
      )
      .exactOptional(),
    cause: z.intersection(
      RequestCancelExternalWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionFailed</code> event.',
  })

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = z.infer<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ScheduleActivityTaskFailedCauseSchema = z.enum([
  'ACTIVITY_TYPE_DEPRECATED',
  'ACTIVITY_TYPE_DOES_NOT_EXIST',
  'ACTIVITY_ID_ALREADY_IN_USE',
  'OPEN_ACTIVITIES_LIMIT_EXCEEDED',
  'ACTIVITY_CREATION_RATE_EXCEEDED',
  'DEFAULT_SCHEDULE_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_TASK_LIST_UNDEFINED',
  'DEFAULT_SCHEDULE_TO_START_TIMEOUT_UNDEFINED',
  'DEFAULT_START_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_HEARTBEAT_TIMEOUT_UNDEFINED',
  'OPERATION_NOT_PERMITTED',
])

export type ScheduleActivityTaskFailedCause = z.infer<typeof ScheduleActivityTaskFailedCauseSchema>

export const ScheduleActivityTaskFailedEventAttributesSchema = z
  .object({
    activityType: z.intersection(
      ActivityTypeSchema,
      z
        .any()
        .meta({
          description:
            'The activity type provided in the <code>ScheduleActivityTask</code> decision that failed.',
        }),
    ),
    activityId: z.intersection(
      ActivityIdSchema,
      z
        .any()
        .meta({
          description:
            'The activityId provided in the <code>ScheduleActivityTask</code> decision that failed.',
        }),
    ),
    cause: z.intersection(
      ScheduleActivityTaskFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>ScheduleActivityTaskFailed</code> event.',
  })

export type ScheduleActivityTaskFailedEventAttributes = z.infer<
  typeof ScheduleActivityTaskFailedEventAttributesSchema
>

export const RequestCancelActivityTaskFailedCauseSchema = z.enum([
  'ACTIVITY_ID_UNKNOWN',
  'OPERATION_NOT_PERMITTED',
])

export type RequestCancelActivityTaskFailedCause = z.infer<
  typeof RequestCancelActivityTaskFailedCauseSchema
>

export const RequestCancelActivityTaskFailedEventAttributesSchema = z
  .object({
    activityId: z.intersection(
      ActivityIdSchema,
      z
        .any()
        .meta({
          description:
            'The activityId provided in the <code>RequestCancelActivityTask</code> decision that failed.',
        }),
    ),
    cause: z.intersection(
      RequestCancelActivityTaskFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description: 'Provides the details of the <code>RequestCancelActivityTaskFailed</code> event.',
  })

export type RequestCancelActivityTaskFailedEventAttributes = z.infer<
  typeof RequestCancelActivityTaskFailedEventAttributesSchema
>

export const StartTimerFailedCauseSchema = z.enum([
  'TIMER_ID_ALREADY_IN_USE',
  'OPEN_TIMERS_LIMIT_EXCEEDED',
  'TIMER_CREATION_RATE_EXCEEDED',
  'OPERATION_NOT_PERMITTED',
])

export type StartTimerFailedCause = z.infer<typeof StartTimerFailedCauseSchema>

export const StartTimerFailedEventAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z
        .any()
        .meta({
          description: 'The timerId provided in the <code>StartTimer</code> decision that failed.',
        }),
    ),
    cause: z.intersection(
      StartTimerFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>StartTimerFailed</code> event.' })

export type StartTimerFailedEventAttributes = z.infer<typeof StartTimerFailedEventAttributesSchema>

export const CancelTimerFailedCauseSchema = z.enum(['TIMER_ID_UNKNOWN', 'OPERATION_NOT_PERMITTED'])

export type CancelTimerFailedCause = z.infer<typeof CancelTimerFailedCauseSchema>

export const CancelTimerFailedEventAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z
        .any()
        .meta({
          description: 'The timerId provided in the <code>CancelTimer</code> decision that failed.',
        }),
    ),
    cause: z.intersection(
      CancelTimerFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({ description: 'Provides the details of the <code>CancelTimerFailed</code> event.' })

export type CancelTimerFailedEventAttributes = z.infer<
  typeof CancelTimerFailedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedCauseSchema = z.enum([
  'WORKFLOW_TYPE_DOES_NOT_EXIST',
  'WORKFLOW_TYPE_DEPRECATED',
  'OPEN_CHILDREN_LIMIT_EXCEEDED',
  'OPEN_WORKFLOWS_LIMIT_EXCEEDED',
  'CHILD_CREATION_RATE_EXCEEDED',
  'WORKFLOW_ALREADY_RUNNING',
  'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_TASK_LIST_UNDEFINED',
  'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED',
  'DEFAULT_CHILD_POLICY_UNDEFINED',
  'OPERATION_NOT_PERMITTED',
])

export type StartChildWorkflowExecutionFailedCause = z.infer<
  typeof StartChildWorkflowExecutionFailedCauseSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = z
  .object({
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description:
            'The workflow type provided in the <code>StartChildWorkflowExecution</code> <a>Decision</a> that failed.',
        }),
    ),
    cause: z.intersection(
      StartChildWorkflowExecutionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>When <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision fails because it lacks sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html"> Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    workflowId: z.intersection(
      WorkflowIdSchema,
      z.any().meta({ description: 'The <code>workflowId</code> of the child workflow execution.' }),
    ),
    initiatedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>When the <code>cause</code> is <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is the ID of the <code>StartChildWorkflowExecutionInitiated</code> event that corresponds to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start the workflow execution. You can use this information to diagnose problems by tracing back the chain of events leading up to this event.</p> <p>When the <code>cause</code> isn't <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is set to <code>0</code> because the <code>StartChildWorkflowExecutionInitiated</code> event doesn't exist.</p>",
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events.',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionFailed</code> event.',
  })

export type StartChildWorkflowExecutionFailedEventAttributes = z.infer<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const FunctionIdSchema = z.string().min(1).max(256)

export type FunctionId = z.infer<typeof FunctionIdSchema>

export const FunctionNameSchema = z.string().min(1).max(64)

export type FunctionName = z.infer<typeof FunctionNameSchema>

export const FunctionInputSchema = z.string().min(0).max(32768)

export type FunctionInput = z.infer<typeof FunctionInputSchema>

export const LambdaFunctionScheduledEventAttributesSchema = z
  .object({
    id: z.intersection(
      FunctionIdSchema,
      z.any().meta({ description: 'The unique ID of the Lambda task.' }),
    ),
    name: z.intersection(
      FunctionNameSchema,
      z.any().meta({ description: 'The name of the Lambda function.' }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "Data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        FunctionInputSchema,
        z.any().meta({ description: 'The input provided to the Lambda task.' }),
      )
      .exactOptional(),
    startToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description: 'The maximum amount of time a worker can take to process the Lambda task.',
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this activity task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
  })

export type LambdaFunctionScheduledEventAttributes = z.infer<
  typeof LambdaFunctionScheduledEventAttributesSchema
>

export const LambdaFunctionStartedEventAttributesSchema = z
  .object({
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
  })

export type LambdaFunctionStartedEventAttributes = z.infer<
  typeof LambdaFunctionStartedEventAttributesSchema
>

export const LambdaFunctionCompletedEventAttributesSchema = z
  .object({
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this Lambda task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    result: z
      .intersection(DataSchema, z.any().meta({ description: 'The results of the Lambda task.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
  })

export type LambdaFunctionCompletedEventAttributes = z.infer<
  typeof LambdaFunctionCompletedEventAttributesSchema
>

export const LambdaFunctionFailedEventAttributesSchema = z
  .object({
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    reason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reason provided for the failure.' }),
      )
      .exactOptional(),
    details: z
      .intersection(DataSchema, z.any().meta({ description: 'The details of the failure.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
  })

export type LambdaFunctionFailedEventAttributes = z.infer<
  typeof LambdaFunctionFailedEventAttributesSchema
>

export const LambdaFunctionTimeoutTypeSchema = z.literal('START_TO_CLOSE')

export type LambdaFunctionTimeoutType = z.infer<typeof LambdaFunctionTimeoutTypeSchema>

export const LambdaFunctionTimedOutEventAttributesSchema = z
  .object({
    scheduledEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event that was recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
    timeoutType: z
      .intersection(
        LambdaFunctionTimeoutTypeSchema,
        z.any().meta({ description: 'The type of the timeout that caused this event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details of the <code>LambdaFunctionTimedOut</code> event.' })

export type LambdaFunctionTimedOutEventAttributes = z.infer<
  typeof LambdaFunctionTimedOutEventAttributesSchema
>

export const ScheduleLambdaFunctionFailedCauseSchema = z.enum([
  'ID_ALREADY_IN_USE',
  'OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED',
  'LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED',
  'LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION',
])

export type ScheduleLambdaFunctionFailedCause = z.infer<
  typeof ScheduleLambdaFunctionFailedCauseSchema
>

export const ScheduleLambdaFunctionFailedEventAttributesSchema = z
  .object({
    id: z.intersection(
      FunctionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID provided in the <code>ScheduleLambdaFunction</code> decision that failed. ',
        }),
    ),
    name: z.intersection(
      FunctionNameSchema,
      z.any().meta({ description: 'The name of the Lambda function.' }),
    ),
    cause: z.intersection(
      ScheduleLambdaFunctionFailedCauseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    ),
    decisionTaskCompletedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this Lambda task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
    ),
  })
  .meta({
    description:
      "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
  })

export type ScheduleLambdaFunctionFailedEventAttributes = z.infer<
  typeof ScheduleLambdaFunctionFailedEventAttributesSchema
>

export const StartLambdaFunctionFailedCauseSchema = z.literal('ASSUME_ROLE_FAILED')

export type StartLambdaFunctionFailedCause = z.infer<typeof StartLambdaFunctionFailedCauseSchema>

export const CauseMessageSchema = z.string().max(1728)

export type CauseMessage = z.infer<typeof CauseMessageSchema>

export const StartLambdaFunctionFailedEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          }),
      )
      .exactOptional(),
    cause: z
      .intersection(
        StartLambdaFunctionFailedCauseSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because the IAM role attached to the execution lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">Lambda Tasks</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        CauseMessageSchema,
        z
          .any()
          .meta({ description: 'A description that can help diagnose the cause of the fault.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
  })

export type StartLambdaFunctionFailedEventAttributes = z.infer<
  typeof StartLambdaFunctionFailedEventAttributesSchema
>

export const HistoryEventSchema = z
  .object({
    eventTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the event occurred.' }),
    ),
    eventType: z.intersection(
      EventTypeSchema,
      z.any().meta({ description: 'The type of the history event.' }),
    ),
    eventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The system generated ID of the event. This ID uniquely identifies the event with in the workflow execution history.',
        }),
    ),
    workflowExecutionStartedEventAttributes: z
      .intersection(
        WorkflowExecutionStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionCompletedEventAttributes: z
      .intersection(
        WorkflowExecutionCompletedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    completeWorkflowExecutionFailedEventAttributes: z
      .intersection(
        CompleteWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>CompleteWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionFailedEventAttributes: z
      .intersection(
        WorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    failWorkflowExecutionFailedEventAttributes: z
      .intersection(
        FailWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>FailWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionTimedOutEventAttributes: z
      .intersection(
        WorkflowExecutionTimedOutEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionCanceledEventAttributes: z
      .intersection(
        WorkflowExecutionCanceledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    cancelWorkflowExecutionFailedEventAttributes: z
      .intersection(
        CancelWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>CancelWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionContinuedAsNewEventAttributes: z
      .intersection(
        WorkflowExecutionContinuedAsNewEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionContinuedAsNew</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    continueAsNewWorkflowExecutionFailedEventAttributes: z
      .intersection(
        ContinueAsNewWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ContinueAsNewWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionTerminatedEventAttributes: z
      .intersection(
        WorkflowExecutionTerminatedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionCancelRequestedEventAttributes: z
      .intersection(
        WorkflowExecutionCancelRequestedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    decisionTaskScheduledEventAttributes: z
      .intersection(
        DecisionTaskScheduledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>DecisionTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    decisionTaskStartedEventAttributes: z
      .intersection(
        DecisionTaskStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>DecisionTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    decisionTaskCompletedEventAttributes: z
      .intersection(
        DecisionTaskCompletedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>DecisionTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    decisionTaskTimedOutEventAttributes: z
      .intersection(
        DecisionTaskTimedOutEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>DecisionTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskScheduledEventAttributes: z
      .intersection(
        ActivityTaskScheduledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskStartedEventAttributes: z
      .intersection(
        ActivityTaskStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskCompletedEventAttributes: z
      .intersection(
        ActivityTaskCompletedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskFailedEventAttributes: z
      .intersection(
        ActivityTaskFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskTimedOutEventAttributes: z
      .intersection(
        ActivityTaskTimedOutEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskCanceledEventAttributes: z
      .intersection(
        ActivityTaskCanceledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    activityTaskCancelRequestedEventAttributes: z
      .intersection(
        ActivityTaskCancelRequestedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ActivityTaskcancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    workflowExecutionSignaledEventAttributes: z
      .intersection(
        WorkflowExecutionSignaledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>WorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    markerRecordedEventAttributes: z
      .intersection(
        MarkerRecordedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>MarkerRecorded</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    recordMarkerFailedEventAttributes: z
      .intersection(
        RecordMarkerFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>DecisionTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    timerStartedEventAttributes: z
      .intersection(
        TimerStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>TimerStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    timerFiredEventAttributes: z
      .intersection(
        TimerFiredEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>TimerFired</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    timerCanceledEventAttributes: z
      .intersection(
        TimerCanceledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>TimerCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    startChildWorkflowExecutionInitiatedEventAttributes: z
      .intersection(
        StartChildWorkflowExecutionInitiatedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>StartChildWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionStartedEventAttributes: z
      .intersection(
        ChildWorkflowExecutionStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionCompletedEventAttributes: z
      .intersection(
        ChildWorkflowExecutionCompletedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionFailedEventAttributes: z
      .intersection(
        ChildWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionTimedOutEventAttributes: z
      .intersection(
        ChildWorkflowExecutionTimedOutEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionCanceledEventAttributes: z
      .intersection(
        ChildWorkflowExecutionCanceledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    childWorkflowExecutionTerminatedEventAttributes: z
      .intersection(
        ChildWorkflowExecutionTerminatedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ChildWorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    signalExternalWorkflowExecutionInitiatedEventAttributes: z
      .intersection(
        SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>SignalExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    externalWorkflowExecutionSignaledEventAttributes: z
      .intersection(
        ExternalWorkflowExecutionSignaledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ExternalWorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    signalExternalWorkflowExecutionFailedEventAttributes: z
      .intersection(
        SignalExternalWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>SignalExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    externalWorkflowExecutionCancelRequestedEventAttributes: z
      .intersection(
        ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ExternalWorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types. ",
          }),
      )
      .exactOptional(),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes: z
      .intersection(
        RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>RequestCancelExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    requestCancelExternalWorkflowExecutionFailedEventAttributes: z
      .intersection(
        RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>RequestCancelExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    scheduleActivityTaskFailedEventAttributes: z
      .intersection(
        ScheduleActivityTaskFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>ScheduleActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    requestCancelActivityTaskFailedEventAttributes: z
      .intersection(
        RequestCancelActivityTaskFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>RequestCancelActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    startTimerFailedEventAttributes: z
      .intersection(
        StartTimerFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>StartTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    cancelTimerFailedEventAttributes: z
      .intersection(
        CancelTimerFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>CancelTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    startChildWorkflowExecutionFailedEventAttributes: z
      .intersection(
        StartChildWorkflowExecutionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "If the event is of type <code>StartChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    lambdaFunctionScheduledEventAttributes: z
      .intersection(
        LambdaFunctionScheduledEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    lambdaFunctionStartedEventAttributes: z
      .intersection(
        LambdaFunctionStartedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    lambdaFunctionCompletedEventAttributes: z
      .intersection(
        LambdaFunctionCompletedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    lambdaFunctionFailedEventAttributes: z
      .intersection(
        LambdaFunctionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    lambdaFunctionTimedOutEventAttributes: z
      .intersection(
        LambdaFunctionTimedOutEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>LambdaFunctionTimedOut</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    scheduleLambdaFunctionFailedEventAttributes: z
      .intersection(
        ScheduleLambdaFunctionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
    startLambdaFunctionFailedEventAttributes: z
      .intersection(
        StartLambdaFunctionFailedEventAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Event within a workflow execution. A history event can be one of these types:</p> <ul> <li> <p> <code>ActivityTaskCancelRequested</code> – A <code>RequestCancelActivityTask</code> decision was received by the system.</p> </li> <li> <p> <code>ActivityTaskCanceled</code> – The activity task was successfully canceled.</p> </li> <li> <p> <code>ActivityTaskCompleted</code> – An activity worker successfully completed an activity task by calling <a>RespondActivityTaskCompleted</a>.</p> </li> <li> <p> <code>ActivityTaskFailed</code> – An activity worker failed an activity task by calling <a>RespondActivityTaskFailed</a>.</p> </li> <li> <p> <code>ActivityTaskScheduled</code> – An activity task was scheduled for execution.</p> </li> <li> <p> <code>ActivityTaskStarted</code> – The scheduled activity task was dispatched to a worker.</p> </li> <li> <p> <code>ActivityTaskTimedOut</code> – The activity task timed out.</p> </li> <li> <p> <code>CancelTimerFailed</code> – Failed to process CancelTimer decision. This happens when the decision isn't configured properly, for example no timer exists with the specified timer Id.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A request to cancel a workflow execution failed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCanceled</code> – A child workflow execution, started by this workflow execution, was canceled and closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCompleted</code> – A child workflow execution, started by this workflow execution, completed successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionFailed</code> – A child workflow execution, started by this workflow execution, failed to complete successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionStarted</code> – A child workflow execution was successfully started.</p> </li> <li> <p> <code>ChildWorkflowExecutionTerminated</code> – A child workflow execution, started by this workflow execution, was terminated.</p> </li> <li> <p> <code>ChildWorkflowExecutionTimedOut</code> – A child workflow execution, started by this workflow execution, timed out and was closed.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – The workflow execution failed to complete.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – The workflow execution failed to complete after being continued as a new workflow execution.</p> </li> <li> <p> <code>DecisionTaskCompleted</code> – The decider successfully completed a decision task by calling <a>RespondDecisionTaskCompleted</a>.</p> </li> <li> <p> <code>DecisionTaskScheduled</code> – A decision task was scheduled for the workflow execution.</p> </li> <li> <p> <code>DecisionTaskStarted</code> – The decision task was dispatched to a decider.</p> </li> <li> <p> <code>DecisionTaskTimedOut</code> – The decision task timed out.</p> </li> <li> <p> <code>ExternalWorkflowExecutionCancelRequested</code> – Request to cancel an external workflow execution was successfully delivered to the target execution.</p> </li> <li> <p> <code>ExternalWorkflowExecutionSignaled</code> – A signal, requested by this workflow execution, was successfully delivered to the target external workflow execution.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A request to mark a workflow execution as failed, itself failed.</p> </li> <li> <p> <code>MarkerRecorded</code> – A marker was recorded in the workflow history as the result of a <code>RecordMarker</code> decision.</p> </li> <li> <p> <code>RecordMarkerFailed</code> – A <code>RecordMarker</code> decision was returned as failed.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – Failed to process RequestCancelActivityTask decision. This happens when the decision isn't configured properly.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – Request to cancel an external workflow execution failed.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionInitiated</code> – A request was made to request the cancellation of an external workflow execution.</p> </li> <li> <p> <code>ScheduleActivityTaskFailed</code> – Failed to process ScheduleActivityTask decision. This happens when the decision isn't configured properly, for example the activity type specified isn't registered.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – The request to signal an external workflow execution failed.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionInitiated</code> – A request to signal an external workflow was made.</p> </li> <li> <p> <code>StartActivityTaskFailed</code> – A scheduled activity task failed to start.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – Failed to process StartChildWorkflowExecution decision. This happens when the decision isn't configured properly, for example the workflow type specified isn't registered.</p> </li> <li> <p> <code>StartChildWorkflowExecutionInitiated</code> – A request was made to start a child workflow execution.</p> </li> <li> <p> <code>StartTimerFailed</code> – Failed to process StartTimer decision. This happens when the decision isn't configured properly, for example a timer already exists with the specified timer Id.</p> </li> <li> <p> <code>TimerCanceled</code> – A timer, previously started for this workflow execution, was successfully canceled.</p> </li> <li> <p> <code>TimerFired</code> – A timer, previously started for this workflow execution, fired.</p> </li> <li> <p> <code>TimerStarted</code> – A timer was started for the workflow execution due to a <code>StartTimer</code> decision.</p> </li> <li> <p> <code>WorkflowExecutionCancelRequested</code> – A request to cancel this workflow execution was made.</p> </li> <li> <p> <code>WorkflowExecutionCanceled</code> – The workflow execution was successfully canceled and closed.</p> </li> <li> <p> <code>WorkflowExecutionCompleted</code> – The workflow execution was closed due to successful completion.</p> </li> <li> <p> <code>WorkflowExecutionContinuedAsNew</code> – The workflow execution was closed and a new execution of the same type was created with the same workflowId.</p> </li> <li> <p> <code>WorkflowExecutionFailed</code> – The workflow execution closed due to a failure.</p> </li> <li> <p> <code>WorkflowExecutionSignaled</code> – An external signal was received for the workflow execution.</p> </li> <li> <p> <code>WorkflowExecutionStarted</code> – The workflow execution was started.</p> </li> <li> <p> <code>WorkflowExecutionTerminated</code> – The workflow execution was terminated.</p> </li> <li> <p> <code>WorkflowExecutionTimedOut</code> – The workflow execution was closed because a time out was exceeded.</p> </li> </ul>",
  })

export type HistoryEvent = z.infer<typeof HistoryEventSchema>

export const HistoryEventListSchema = z.array(HistoryEventSchema)

export type HistoryEventList = z.infer<typeof HistoryEventListSchema>

export const PageTokenSchema = z.string().max(2048)

export type PageToken = z.infer<typeof PageTokenSchema>

export const HistorySchema = z
  .object({
    events: z.intersection(
      HistoryEventListSchema,
      z.any().meta({ description: 'The list of history events.' }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Paginated representation of a workflow history for a workflow execution. This is the up to date, complete and authoritative record of the events related to all tasks and events in the life of the workflow execution.',
  })

export type History = z.infer<typeof HistorySchema>

export const PageSizeSchema = z.int().min(0).max(1000)

export type PageSize = z.infer<typeof PageSizeSchema>

export const ReverseOrderSchema = z.boolean()

export type ReverseOrder = z.infer<typeof ReverseOrderSchema>

export const GetWorkflowExecutionHistoryInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain containing the workflow execution.' }),
  ),
  execution: z.intersection(
    WorkflowExecutionSchema,
    z
      .any()
      .meta({ description: 'Specifies the workflow execution for which to return the history.' }),
  ),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowExecutionHistoryInput = z.infer<
  typeof GetWorkflowExecutionHistoryInputSchema
>

export const ActivityTypeInfoListSchema = z.array(ActivityTypeInfoSchema)

export type ActivityTypeInfoList = z.infer<typeof ActivityTypeInfoListSchema>

export const ActivityTypeInfosSchema = z
  .object({
    typeInfos: z.intersection(
      ActivityTypeInfoListSchema,
      z.any().meta({ description: 'List of activity type information.' }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a paginated list of activity type information structures.' })

export type ActivityTypeInfos = z.infer<typeof ActivityTypeInfosSchema>

export const ListActivityTypesInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain in which the activity types have been registered.',
      }),
  ),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'If specified, only lists the activity types that have this name.' }),
    )
    .exactOptional(),
  registrationStatus: z.intersection(
    RegistrationStatusSchema,
    z
      .any()
      .meta({ description: 'Specifies the registration status of the activity types to list.' }),
  ),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
        }),
    )
    .exactOptional(),
})

export type ListActivityTypesInput = z.infer<typeof ListActivityTypesInputSchema>

export const WorkflowExecutionInfoListSchema = z.array(WorkflowExecutionInfoSchema)

export type WorkflowExecutionInfoList = z.infer<typeof WorkflowExecutionInfoListSchema>

export const WorkflowExecutionInfosSchema = z
  .object({
    executionInfos: z.intersection(
      WorkflowExecutionInfoListSchema,
      z.any().meta({ description: 'The list of workflow information structures.' }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a paginated list of information about workflow executions.' })

export type WorkflowExecutionInfos = z.infer<typeof WorkflowExecutionInfosSchema>

export const ListClosedWorkflowExecutionsInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain that contains the workflow executions to list.',
      }),
  ),
  startTimeFilter: z
    .intersection(
      ExecutionTimeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, the workflow executions are included in the returned results based on whether their start times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their start times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
    )
    .exactOptional(),
  closeTimeFilter: z
    .intersection(
      ExecutionTimeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, the workflow executions are included in the returned results based on whether their close times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their close times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
    )
    .exactOptional(),
  executionFilter: z
    .intersection(
      WorkflowExecutionFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  closeStatusFilter: z
    .intersection(
      CloseStatusFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions that match this <i>close status</i> are listed. For example, if TERMINATED is specified, then only TERMINATED workflow executions are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  typeFilter: z
    .intersection(
      WorkflowTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  tagFilter: z
    .intersection(
      TagFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start or the close time of the executions.',
        }),
    )
    .exactOptional(),
})

export type ListClosedWorkflowExecutionsInput = z.infer<
  typeof ListClosedWorkflowExecutionsInputSchema
>

export const DomainInfoListSchema = z.array(DomainInfoSchema)

export type DomainInfoList = z.infer<typeof DomainInfoListSchema>

export const DomainInfosSchema = z
  .object({
    domainInfos: z.intersection(
      DomainInfoListSchema,
      z.any().meta({ description: 'A list of DomainInfo structures.' }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a paginated collection of DomainInfo structures.' })

export type DomainInfos = z.infer<typeof DomainInfosSchema>

export const ListDomainsInputSchema = z.object({
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  registrationStatus: z.intersection(
    RegistrationStatusSchema,
    z.any().meta({ description: 'Specifies the registration status of the domains to list.' }),
  ),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
        }),
    )
    .exactOptional(),
})

export type ListDomainsInput = z.infer<typeof ListDomainsInputSchema>

export const ListOpenWorkflowExecutionsInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain that contains the workflow executions to list.',
      }),
  ),
  startTimeFilter: z.intersection(
    ExecutionTimeFilterSchema,
    z
      .any()
      .meta({
        description:
          'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
      }),
  ),
  typeFilter: z
    .intersection(
      WorkflowTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  tagFilter: z
    .intersection(
      TagFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
        }),
    )
    .exactOptional(),
  executionFilter: z
    .intersection(
      WorkflowExecutionFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListOpenWorkflowExecutionsInput = z.infer<typeof ListOpenWorkflowExecutionsInputSchema>

export const ResourceTagKeySchema = z.string().min(1).max(128)

export type ResourceTagKey = z.infer<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = z.string().max(256)

export type ResourceTagValue = z.infer<typeof ResourceTagValueSchema>

export const ResourceTagSchema = z
  .object({
    key: z.intersection(ResourceTagKeySchema, z.any().meta({ description: 'The key of a tag.' })),
    value: z
      .intersection(ResourceTagValueSchema, z.any().meta({ description: 'The value of a tag.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Tags are key-value pairs that can be associated with Amazon SWF state machines and activities.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
  })

export type ResourceTag = z.infer<typeof ResourceTagSchema>

export const ResourceTagListSchema = z.array(ResourceTagSchema)

export type ResourceTagList = z.infer<typeof ResourceTagListSchema>

export const ListTagsForResourceOutputSchema = z.object({
  tags: z
    .intersection(
      ResourceTagListSchema,
      z.any().meta({ description: 'An array of tags associated with the domain.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const LimitExceededFaultSchema = z.any()

export type LimitExceededFault = z.infer<typeof LimitExceededFaultSchema>

export const WorkflowTypeInfoListSchema = z.array(WorkflowTypeInfoSchema)

export type WorkflowTypeInfoList = z.infer<typeof WorkflowTypeInfoListSchema>

export const WorkflowTypeInfosSchema = z
  .object({
    typeInfos: z.intersection(
      WorkflowTypeInfoListSchema,
      z.any().meta({ description: 'The list of workflow type information.' }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains a paginated list of information structures about workflow types.',
  })

export type WorkflowTypeInfos = z.infer<typeof WorkflowTypeInfosSchema>

export const ListWorkflowTypesInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain in which the workflow types have been registered.',
      }),
  ),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'If specified, lists the workflow type with this name.' }),
    )
    .exactOptional(),
  registrationStatus: z.intersection(
    RegistrationStatusSchema,
    z
      .any()
      .meta({ description: 'Specifies the registration status of the workflow types to list.' }),
  ),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
        }),
    )
    .exactOptional(),
})

export type ListWorkflowTypesInput = z.infer<typeof ListWorkflowTypesInputSchema>

export const TaskTokenSchema = z.string().min(1).max(1024)

export type TaskToken = z.infer<typeof TaskTokenSchema>

export const ActivityTaskSchema = z
  .object({
    taskToken: z.intersection(
      TaskTokenSchema,
      z
        .any()
        .meta({
          description:
            'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
        }),
    ),
    activityId: z.intersection(
      ActivityIdSchema,
      z.any().meta({ description: 'The unique ID of the task.' }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>ActivityTaskStarted</code> event recorded in the history.',
        }),
    ),
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z.any().meta({ description: 'The workflow execution that started this activity task.' }),
    ),
    activityType: z.intersection(
      ActivityTypeSchema,
      z.any().meta({ description: 'The type of this activity task.' }),
    ),
    input: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The inputs provided when the activity task was scheduled. The form of the input is user defined and should be meaningful to the activity implementation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Unit of work sent to an activity worker.' })

export type ActivityTask = z.infer<typeof ActivityTaskSchema>

export const PollForActivityTaskInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain that contains the task lists being polled.' }),
  ),
  taskList: z.intersection(
    TaskListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the task list to poll for activity tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  identity: z
    .intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'Identity of the worker making the request, recorded in the <code>ActivityTaskStarted</code> event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
        }),
    )
    .exactOptional(),
})

export type PollForActivityTaskInput = z.infer<typeof PollForActivityTaskInputSchema>

export const DecisionTaskSchema = z
  .object({
    taskToken: z.intersection(
      TaskTokenSchema,
      z
        .any()
        .meta({
          description:
            'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
        }),
    ),
    startedEventId: z.intersection(
      EventIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>DecisionTaskStarted</code> event recorded in the history.',
        }),
    ),
    workflowExecution: z.intersection(
      WorkflowExecutionSchema,
      z
        .any()
        .meta({ description: 'The workflow execution for which this decision task was created.' }),
    ),
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the workflow execution for which this decision task was created.',
        }),
    ),
    events: z.intersection(
      HistoryEventListSchema,
      z
        .any()
        .meta({
          description:
            'A paginated list of history events of the workflow execution. The decider uses this during the processing of the decision task.',
        }),
    ),
    nextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
          }),
      )
      .exactOptional(),
    previousStartedEventId: z
      .intersection(
        EventIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the DecisionTaskStarted event of the previous decision task of this workflow execution that was processed by the decider. This can be used to determine the events in the history new since the last decision task received by the decider.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that represents a decision task. Decision tasks are sent to deciders in order for them to make decisions.',
  })

export type DecisionTask = z.infer<typeof DecisionTaskSchema>

export const PollForDecisionTaskInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain containing the task lists to poll.' }),
  ),
  taskList: z.intersection(
    TaskListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the task list to poll for decision tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  identity: z
    .intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'Identity of the decider making the request, which is recorded in the DecisionTaskStarted event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      PageTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p> <note> <p>The <code>nextPageToken</code> returned by this action cannot be used with <a>GetWorkflowExecutionHistory</a> to get the next page. You must call <a>PollForDecisionTask</a> again (with the <code>nextPageToken</code>) to retrieve the next page of history records. Calling <a>PollForDecisionTask</a> with a <code>nextPageToken</code> doesn\'t return a new decision task.</p> </note>',
        }),
    )
    .exactOptional(),
  maximumPageSize: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. </p> <p>This is an upper limit only; the actual number of results returned per call may be fewer than the specified maximum.</p>',
        }),
    )
    .exactOptional(),
  reverseOrder: z
    .intersection(
      ReverseOrderSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimestamp</code> of the events.',
        }),
    )
    .exactOptional(),
})

export type PollForDecisionTaskInput = z.infer<typeof PollForDecisionTaskInputSchema>

export const ActivityTaskStatusSchema = z
  .object({
    cancelRequested: z.intersection(
      CanceledSchema,
      z
        .any()
        .meta({
          description: 'Set to <code>true</code> if cancellation of the task is requested.',
        }),
    ),
  })
  .meta({ description: 'Status information about an activity task.' })

export type ActivityTaskStatus = z.infer<typeof ActivityTaskStatusSchema>

export const RecordActivityTaskHeartbeatInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results. </p> </important>',
      }),
  ),
  details: z
    .intersection(
      LimitedDataSchema,
      z
        .any()
        .meta({ description: 'If specified, contains details about the progress of the task.' }),
    )
    .exactOptional(),
})

export type RecordActivityTaskHeartbeatInput = z.infer<
  typeof RecordActivityTaskHeartbeatInputSchema
>

export const RegisterActivityTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which this activity is to be registered.' }),
  ),
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the activity type within the domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  version: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The version of the activity type.</p> <note> <p>The activity type consists of the name and version, the combination of which must be unique within the domain.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A textual description of the activity type.' }),
    )
    .exactOptional(),
  defaultTaskStartToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum duration that a worker can take to process tasks of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    )
    .exactOptional(),
  defaultTaskHeartbeatTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    )
    .exactOptional(),
  defaultTaskList: z
    .intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            "If set, specifies the default task list to use for scheduling tasks of this activity type. This default task list is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
        }),
    )
    .exactOptional(),
  defaultTaskPriority: z
    .intersection(
      TaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>The default task priority to assign to the activity type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>in the <i>Amazon SWF Developer Guide</i>.</i>.</p>',
        }),
    )
    .exactOptional(),
  defaultTaskScheduleToStartTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum duration that a task of this activity type can wait before being assigned to a worker. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    )
    .exactOptional(),
  defaultTaskScheduleToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum duration for a task of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    )
    .exactOptional(),
})

export type RegisterActivityTypeInput = z.infer<typeof RegisterActivityTypeInputSchema>

export const TypeAlreadyExistsFaultSchema = z.any()

export type TypeAlreadyExistsFault = z.infer<typeof TypeAlreadyExistsFaultSchema>

export const RegisterDomainInputSchema = z.object({
  name: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>Name of the domain to register. The name must be unique in the region that the domain is registered in.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A text description of the domain.' }),
    )
    .exactOptional(),
  workflowExecutionRetentionPeriodInDays: z.intersection(
    DurationInDaysSchema,
    z
      .any()
      .meta({
        description:
          '<p>The duration (in days) that records and histories of workflow executions on the domain should be kept by the service. After the retention period, the workflow execution isn\'t available in the results of visibility calls.</p> <p>If you pass the value <code>NONE</code> or <code>0</code> (zero), then the workflow execution history isn\'t retained. As soon as the workflow execution completes, the execution record and its history are deleted.</p> <p>The maximum workflow execution retention period is 90 days. For more information about Amazon SWF service limits, see: <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dg-limits.html">Amazon SWF Service Limits</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
      }),
  ),
  tags: z
    .intersection(
      ResourceTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags to be added when registering a domain.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type RegisterDomainInput = z.infer<typeof RegisterDomainInputSchema>

export const DomainAlreadyExistsFaultSchema = z.any()

export type DomainAlreadyExistsFault = z.infer<typeof DomainAlreadyExistsFaultSchema>

export const TooManyTagsFaultSchema = z.any()

export type TooManyTagsFault = z.infer<typeof TooManyTagsFaultSchema>

export const RegisterWorkflowTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain in which to register the workflow type.' }),
  ),
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the workflow type.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  version: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The version of the workflow type.</p> <note> <p>The workflow type consists of the name and version, the combination of which must be unique within the domain. To get a list of all currently registered workflow types, use the <a>ListWorkflowTypes</a> action.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Textual description of the workflow type.' }),
    )
    .exactOptional(),
  defaultTaskStartToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum duration of decision tasks for this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
    )
    .exactOptional(),
  defaultExecutionStartToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default maximum duration for executions of this workflow type. You can override this default when starting an execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds; an integer greater than or equal to 0. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for <code>defaultExecutionStartToCloseTimeout</code>; there is a one-year max limit on the time that a workflow execution can run. Exceeding this limit always causes the workflow execution to time out.</p>',
        }),
    )
    .exactOptional(),
  defaultTaskList: z
    .intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            "If set, specifies the default task list to use for scheduling decision tasks for executions of this workflow type. This default is used only if a task list isn't provided when starting the execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.",
        }),
    )
    .exactOptional(),
  defaultTaskPriority: z
    .intersection(
      TaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>The default task priority to assign to the workflow type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  defaultChildPolicy: z
    .intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  defaultLambdaRole: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when you start this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type RegisterWorkflowTypeInput = z.infer<typeof RegisterWorkflowTypeInputSchema>

export const RequestCancelWorkflowExecutionInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain containing the workflow execution to cancel.' }),
  ),
  workflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'The workflowId of the workflow execution to cancel.' }),
  ),
  runId: z
    .intersection(
      WorkflowRunIdOptionalSchema,
      z.any().meta({ description: 'The runId of the workflow execution to cancel.' }),
    )
    .exactOptional(),
})

export type RequestCancelWorkflowExecutionInput = z.infer<
  typeof RequestCancelWorkflowExecutionInputSchema
>

export const RespondActivityTaskCanceledInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
  ),
  details: z
    .intersection(DataSchema, z.any().meta({ description: ' Information about the cancellation.' }))
    .exactOptional(),
})

export type RespondActivityTaskCanceledInput = z.infer<
  typeof RespondActivityTaskCanceledInputSchema
>

export const RespondActivityTaskCompletedInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
  ),
  result: z
    .intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The result of the activity task. It is a free form string that is implementation specific.',
        }),
    )
    .exactOptional(),
})

export type RespondActivityTaskCompletedInput = z.infer<
  typeof RespondActivityTaskCompletedInputSchema
>

export const RespondActivityTaskFailedInputSchema = z.object({
  taskToken: z.intersection(
    TaskTokenSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
  ),
  reason: z
    .intersection(
      FailureReasonSchema,
      z.any().meta({ description: 'Description of the error that may assist in diagnostics.' }),
    )
    .exactOptional(),
  details: z
    .intersection(
      DataSchema,
      z.any().meta({ description: ' Detailed information about the failure.' }),
    )
    .exactOptional(),
})

export type RespondActivityTaskFailedInput = z.infer<typeof RespondActivityTaskFailedInputSchema>

export const DecisionTypeSchema = z.enum([
  'ScheduleActivityTask',
  'RequestCancelActivityTask',
  'CompleteWorkflowExecution',
  'FailWorkflowExecution',
  'CancelWorkflowExecution',
  'ContinueAsNewWorkflowExecution',
  'RecordMarker',
  'StartTimer',
  'CancelTimer',
  'SignalExternalWorkflowExecution',
  'RequestCancelExternalWorkflowExecution',
  'StartChildWorkflowExecution',
  'ScheduleLambdaFunction',
])

export type DecisionType = z.infer<typeof DecisionTypeSchema>

export const ScheduleActivityTaskDecisionAttributesSchema = z
  .object({
    activityType: z.intersection(
      ActivityTypeSchema,
      z.any().meta({ description: ' The type of the activity task to schedule.' }),
    ),
    activityId: z.intersection(
      ActivityIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The <code>activityId</code> of the activity task.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input provided to the activity task.' }),
      )
      .exactOptional(),
    scheduleToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum duration for this activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    taskList: z
      .intersection(
        TaskListSchema,
        z
          .any()
          .meta({
            description:
              '<p>If set, specifies the name of the task list in which to schedule the activity task. If not specified, the <code>defaultTaskList</code> registered with the activity type is used.</p> <note> <p>A task list for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
          }),
      )
      .exactOptional(),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> If set, specifies the priority with which the activity task is to be assigned to a worker. This overrides the defaultTaskPriority specified when registering the activity type using <a>RegisterActivityType</a>. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    scheduleToStartTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> If set, specifies the maximum duration the activity task can wait to be assigned to a worker. This overrides the default schedule-to-start timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-start timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-start timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    startToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If set, specifies the maximum duration a worker may take to process this activity task. This overrides the default start-to-close timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A start-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    heartbeatTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If set, specifies the maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or returns a result, it is ignored. This overrides the default heartbeat timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>ScheduleActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>activityType.name</code> – String constraint. The key is <code>swf:activityType.name</code>.</p> </li> <li> <p> <code>activityType.version</code> – String constraint. The key is <code>swf:activityType.version</code>.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type ScheduleActivityTaskDecisionAttributes = z.infer<
  typeof ScheduleActivityTaskDecisionAttributesSchema
>

export const RequestCancelActivityTaskDecisionAttributesSchema = z
  .object({
    activityId: z.intersection(
      ActivityIdSchema,
      z
        .any()
        .meta({ description: 'The <code>activityId</code> of the activity task to be canceled.' }),
    ),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>RequestCancelActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type RequestCancelActivityTaskDecisionAttributes = z.infer<
  typeof RequestCancelActivityTaskDecisionAttributesSchema
>

export const CompleteWorkflowExecutionDecisionAttributesSchema = z
  .object({
    result: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The result of the workflow execution. The form of the result is implementation defined.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>CompleteWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type CompleteWorkflowExecutionDecisionAttributes = z.infer<
  typeof CompleteWorkflowExecutionDecisionAttributesSchema
>

export const FailWorkflowExecutionDecisionAttributesSchema = z
  .object({
    reason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description: 'A descriptive reason for the failure that may help in diagnostics.',
          }),
      )
      .exactOptional(),
    details: z
      .intersection(DataSchema, z.any().meta({ description: ' Details of the failure.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>FailWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type FailWorkflowExecutionDecisionAttributes = z.infer<
  typeof FailWorkflowExecutionDecisionAttributesSchema
>

export const CancelWorkflowExecutionDecisionAttributesSchema = z
  .object({
    details: z
      .intersection(DataSchema, z.any().meta({ description: ' Details of the cancellation.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>CancelWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type CancelWorkflowExecutionDecisionAttributes = z.infer<
  typeof CancelWorkflowExecutionDecisionAttributesSchema
>

export const ContinueAsNewWorkflowExecutionDecisionAttributesSchema = z
  .object({
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input provided to the new workflow execution.' }),
      )
      .exactOptional(),
    executionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If set, specifies the total duration for this workflow execution. This overrides the <code>defaultExecutionStartToCloseTimeout</code> specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this field. If neither this field is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    taskList: z
      .intersection(
        TaskListSchema,
        z
          .any()
          .meta({
            description:
              'The task list to use for the decisions of the new (continued) workflow execution.',
          }),
      )
      .exactOptional(),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> The task priority that, if set, specifies the priority for the decision tasks for this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    taskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the maximum duration of decision tasks for the new workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for the new workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    childPolicy: z
      .intersection(
        ChildPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>If set, specifies the policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags to associate with the new workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
          }),
      )
      .exactOptional(),
    workflowTypeVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the workflow to start.' }),
      )
      .exactOptional(),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The IAM role to attach to the new (continued) execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tag</code> – A tag used to identify the workflow execution</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type ContinueAsNewWorkflowExecutionDecisionAttributes = z.infer<
  typeof ContinueAsNewWorkflowExecutionDecisionAttributesSchema
>

export const RecordMarkerDecisionAttributesSchema = z
  .object({
    markerName: z.intersection(
      MarkerNameSchema,
      z.any().meta({ description: ' The name of the marker.' }),
    ),
    details: z
      .intersection(DataSchema, z.any().meta({ description: ' The details of the marker.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>RecordMarker</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type RecordMarkerDecisionAttributes = z.infer<typeof RecordMarkerDecisionAttributesSchema>

export const StartTimerDecisionAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The unique ID of the timer.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
          }),
      )
      .exactOptional(),
    startToFireTimeout: z.intersection(
      DurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p> The duration to wait before firing the timer.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>StartTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type StartTimerDecisionAttributes = z.infer<typeof StartTimerDecisionAttributesSchema>

export const CancelTimerDecisionAttributesSchema = z
  .object({
    timerId: z.intersection(
      TimerIdSchema,
      z.any().meta({ description: ' The unique ID of the timer to cancel.' }),
    ),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>CancelTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type CancelTimerDecisionAttributes = z.infer<typeof CancelTimerDecisionAttributesSchema>

export const SignalExternalWorkflowExecutionDecisionAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description: ' The <code>workflowId</code> of the workflow execution to be signaled.',
        }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description: 'The <code>runId</code> of the workflow execution to be signaled.',
          }),
      )
      .exactOptional(),
    signalName: z.intersection(
      SignalNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the signal.The target workflow execution uses the signal name and input to process the signal.',
        }),
    ),
    input: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              ' The input data to be provided with the signal. The target workflow execution uses the signal name and input data to process the signal.',
          }),
      )
      .exactOptional(),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The data attached to the event that can be used by the decider in subsequent decision tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>SignalExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type SignalExternalWorkflowExecutionDecisionAttributes = z.infer<
  typeof SignalExternalWorkflowExecutionDecisionAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionDecisionAttributesSchema = z
  .object({
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description: ' The <code>workflowId</code> of the external workflow execution to cancel.',
        }),
    ),
    runId: z
      .intersection(
        WorkflowRunIdOptionalSchema,
        z
          .any()
          .meta({
            description: 'The <code>runId</code> of the external workflow execution to cancel.',
          }),
      )
      .exactOptional(),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  })

export type RequestCancelExternalWorkflowExecutionDecisionAttributes = z.infer<
  typeof RequestCancelExternalWorkflowExecutionDecisionAttributesSchema
>

export const StartChildWorkflowExecutionDecisionAttributesSchema = z
  .object({
    workflowType: z.intersection(
      WorkflowTypeSchema,
      z.any().meta({ description: ' The type of the workflow execution to be started.' }),
    ),
    workflowId: z.intersection(
      WorkflowIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The <code>workflowId</code> of the workflow execution.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
        }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "The data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The input to be provided to the workflow execution.' }),
      )
      .exactOptional(),
    executionStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    taskList: z
      .intersection(
        TaskListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the task list to be used for decision tasks of the child workflow execution.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
          }),
      )
      .exactOptional(),
    taskPriority: z
      .intersection(
        TaskPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> A task priority that, if set, specifies the priority for a decision task of this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    taskStartToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    childPolicy: z
      .intersection(
        ChildPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p> If set, specifies the policy to use for the child workflow executions if the workflow execution being started is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    tagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags to associate with the child workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
          }),
      )
      .exactOptional(),
    lambdaRole: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The IAM role attached to the child workflow execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the details of the <code>StartChildWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision\'s access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.N</code> – The key is "swf:tagList.N" where N is the tag number from 0 to 4, inclusive.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code> – String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn\'t have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute\'s <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
  })

export type StartChildWorkflowExecutionDecisionAttributes = z.infer<
  typeof StartChildWorkflowExecutionDecisionAttributesSchema
>

export const ScheduleLambdaFunctionDecisionAttributesSchema = z
  .object({
    id: z.intersection(
      FunctionIdSchema,
      z
        .any()
        .meta({
          description:
            'A string that identifies the Lambda function execution in the event history.',
        }),
    ),
    name: z.intersection(
      FunctionNameSchema,
      z.any().meta({ description: 'The name, or ARN, of the Lambda function to schedule.' }),
    ),
    control: z
      .intersection(
        DataSchema,
        z
          .any()
          .meta({
            description:
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
          }),
      )
      .exactOptional(),
    input: z
      .intersection(
        FunctionInputSchema,
        z
          .any()
          .meta({ description: 'The optional input data to be supplied to the Lambda function.' }),
      )
      .exactOptional(),
    startToCloseTimeout: z
      .intersection(
        DurationInSecondsOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The timeout value, in seconds, after which the Lambda function is considered to be failed once it has started. This can be any integer from 1-300 (1s-5m). If no value is supplied, than a default value of 300s is assumed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Decision attributes specified in <code>scheduleLambdaFunctionDecisionAttributes</code> within the list of decisions <code>decisions</code> passed to <a>RespondDecisionTaskCompleted</a>.',
  })

export type ScheduleLambdaFunctionDecisionAttributes = z.infer<
  typeof ScheduleLambdaFunctionDecisionAttributesSchema
>

export const DecisionSchema = z
  .object({
    decisionType: z.intersection(
      DecisionTypeSchema,
      z.any().meta({ description: 'Specifies the type of the decision.' }),
    ),
    scheduleActivityTaskDecisionAttributes: z
      .intersection(
        ScheduleActivityTaskDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>ScheduleActivityTask</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    requestCancelActivityTaskDecisionAttributes: z
      .intersection(
        RequestCancelActivityTaskDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>RequestCancelActivityTask</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    completeWorkflowExecutionDecisionAttributes: z
      .intersection(
        CompleteWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>CompleteWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    failWorkflowExecutionDecisionAttributes: z
      .intersection(
        FailWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>FailWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    cancelWorkflowExecutionDecisionAttributes: z
      .intersection(
        CancelWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>CancelWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    continueAsNewWorkflowExecutionDecisionAttributes: z
      .intersection(
        ContinueAsNewWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    recordMarkerDecisionAttributes: z
      .intersection(
        RecordMarkerDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>RecordMarker</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    startTimerDecisionAttributes: z
      .intersection(
        StartTimerDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>StartTimer</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    cancelTimerDecisionAttributes: z
      .intersection(
        CancelTimerDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>CancelTimer</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    signalExternalWorkflowExecutionDecisionAttributes: z
      .intersection(
        SignalExternalWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>SignalExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    requestCancelExternalWorkflowExecutionDecisionAttributes: z
      .intersection(
        RequestCancelExternalWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    startChildWorkflowExecutionDecisionAttributes: z
      .intersection(
        StartChildWorkflowExecutionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>StartChildWorkflowExecution</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
    scheduleLambdaFunctionDecisionAttributes: z
      .intersection(
        ScheduleLambdaFunctionDecisionAttributesSchema,
        z
          .any()
          .meta({
            description:
              "Provides the details of the <code>ScheduleLambdaFunction</code> decision. It isn't set for other decision types.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Specifies a decision made by the decider. A decision can be one of these types:</p> <ul> <li> <p> <code>CancelTimer</code> – Cancels a previously started timer and records a <code>TimerCanceled</code> event in the history.</p> </li> <li> <p> <code>CancelWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCanceled</code> event in the history.</p> </li> <li> <p> <code>CompleteWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCompleted</code> event in the history .</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecution</code> – Closes the workflow execution and starts a new workflow execution of the same type using the same workflow ID and a unique run Id. A <code>WorkflowExecutionContinuedAsNew</code> event is recorded in the history.</p> </li> <li> <p> <code>FailWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionFailed</code> event in the history.</p> </li> <li> <p> <code>RecordMarker</code> – Records a <code>MarkerRecorded</code> event in the history. Markers can be used for adding custom information in the history for instance to let deciders know that they don't need to look at the history beyond the marker event.</p> </li> <li> <p> <code>RequestCancelActivityTask</code> – Attempts to cancel a previously scheduled activity task. If the activity task was scheduled but has not been assigned to a worker, then it is canceled. If the activity task was already assigned to a worker, then the worker is informed that cancellation has been requested in the response to <a>RecordActivityTaskHeartbeat</a>.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecution</code> – Requests that a request be made to cancel the specified external workflow execution and records a <code>RequestCancelExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>ScheduleActivityTask</code> – Schedules an activity task.</p> </li> <li> <p> <code>SignalExternalWorkflowExecution</code> – Requests a signal to be delivered to the specified external workflow execution and records a <code>SignalExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>StartChildWorkflowExecution</code> – Requests that a child workflow execution be started and records a <code>StartChildWorkflowExecutionInitiated</code> event in the history. The child workflow execution is a separate workflow execution with its own history.</p> </li> <li> <p> <code>StartTimer</code> – Starts a timer for this workflow execution and records a <code>TimerStarted</code> event in the history. This timer fires after the specified delay and record a <code>TimerFired</code> event.</p> </li> </ul> <p> <b>Access Control</b> </p> <p>If you grant permission to use <code>RespondDecisionTaskCompleted</code>, you can use IAM policies to express permissions for the list of decisions returned by this action as if they were members of the API. Treating decisions as a pseudo API maintains a uniform conceptual model and helps keep policies readable. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <p> <b>Decision Failure</b> </p> <p>Decisions can fail for several reasons</p> <ul> <li> <p>The ordering of decisions should follow a logical flow. Some decisions might not make sense in the current context of the workflow execution and therefore fails.</p> </li> <li> <p>A limit on your account was reached.</p> </li> <li> <p>The decision lacks sufficient permissions.</p> </li> </ul> <p>One of the following events might be added to the history to indicate an error. The event attribute's <code>cause</code> parameter indicates the cause. If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <ul> <li> <p> <code>ScheduleActivityTaskFailed</code> – A <code>ScheduleActivityTask</code> decision failed. This could happen if the activity type specified in the decision isn't registered, is in a deprecated state, or the decision isn't properly configured.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – A <code>RequestCancelActivityTask</code> decision failed. This could happen if there is no open activity task with the specified activityId.</p> </li> <li> <p> <code>StartTimerFailed</code> – A <code>StartTimer</code> decision failed. This could happen if there is another open timer with the same timerId.</p> </li> <li> <p> <code>CancelTimerFailed</code> – A <code>CancelTimer</code> decision failed. This could happen if there is no open timer with the specified timerId.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – A <code>StartChildWorkflowExecution</code> decision failed. This could happen if the workflow type specified isn't registered, is deprecated, or the decision isn't properly configured.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – A <code>SignalExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – A <code>RequestCancelExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A <code>CancelWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – A <code>CompleteWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – A <code>ContinueAsNewWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution or the ContinueAsNewWorkflowExecution decision was not configured correctly.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A <code>FailWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> </ul> <p>The preceding error events might occur due to an error in the decider logic, which might put the workflow execution in an unstable state The cause field in the event structure for the error event indicates the cause of the error.</p> <note> <p>A workflow execution may be closed by the decider by returning one of the following decisions when completing a decision task: <code>CompleteWorkflowExecution</code>, <code>FailWorkflowExecution</code>, <code>CancelWorkflowExecution</code> and <code>ContinueAsNewWorkflowExecution</code>. An <code>UnhandledDecision</code> fault is returned if a workflow closing decision is specified and a signal or activity event had been added to the history while the decision task was being performed by the decider. Unlike the above situations which are logic issues, this fault is always possible because of race conditions in a distributed system. The right action here is to call <a>RespondDecisionTaskCompleted</a> without any decisions. This would result in another decision task with these new events included in the history. The decider should handle the new events and may decide to close the workflow execution.</p> </note> <p> <b>How to Code a Decision</b> </p> <p>You code a decision by first setting the decision type field to one of the above decision values, and then set the corresponding attributes field shown below:</p> <ul> <li> <p> <code> <a>ScheduleActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CompleteWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>FailWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>ContinueAsNewWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RecordMarkerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>SignalExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartChildWorkflowExecutionDecisionAttributes</a> </code> </p> </li> </ul>",
  })

export type Decision = z.infer<typeof DecisionSchema>

export const DecisionListSchema = z.array(DecisionSchema)

export type DecisionList = z.infer<typeof DecisionListSchema>

export const RespondDecisionTaskCompletedInputSchema = z
  .object({
    taskToken: z.intersection(
      TaskTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>taskToken</code> from the <a>DecisionTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
        }),
    ),
    decisions: z
      .intersection(
        DecisionListSchema,
        z
          .any()
          .meta({
            description:
              'The list of decisions (possibly empty) made by the decider while processing this decision task. See the docs for the <a>Decision</a> structure for details.',
          }),
      )
      .exactOptional(),
    executionContext: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'User defined context to add to workflow execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input data for a TaskCompleted response to a decision task.' })

export type RespondDecisionTaskCompletedInput = z.infer<
  typeof RespondDecisionTaskCompletedInputSchema
>

export const SignalWorkflowExecutionInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain containing the workflow execution to signal.' }),
  ),
  workflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'The workflowId of the workflow execution to signal.' }),
  ),
  runId: z
    .intersection(
      WorkflowRunIdOptionalSchema,
      z.any().meta({ description: 'The runId of the workflow execution to signal.' }),
    )
    .exactOptional(),
  signalName: z.intersection(
    SignalNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the signal. This name must be meaningful to the target workflow.',
      }),
  ),
  input: z
    .intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            "Data to attach to the <code>WorkflowExecutionSignaled</code> event in the target workflow execution's history.",
        }),
    )
    .exactOptional(),
})

export type SignalWorkflowExecutionInput = z.infer<typeof SignalWorkflowExecutionInputSchema>

export const RunSchema = z
  .object({
    runId: z
      .intersection(
        WorkflowRunIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>runId</code> of a workflow execution. This ID is generated by the service and can be used to uniquely identify the workflow execution within a domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the <code>runId</code> of a workflow execution.' })

export type Run = z.infer<typeof RunSchema>

export const StartWorkflowExecutionInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The name of the domain in which the workflow execution is created.' }),
  ),
  workflowId: z.intersection(
    WorkflowIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The user defined identifier associated with the workflow execution. You can use this to associate a custom identifier with the workflow execution. You may specify the same identifier if a workflow execution is logically a <i>restart</i> of a previous execution. You cannot have two open workflow executions with the same <code>workflowId</code> at the same time within the same domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
  ),
  workflowType: z.intersection(
    WorkflowTypeSchema,
    z.any().meta({ description: 'The type of the workflow to start.' }),
  ),
  taskList: z
    .intersection(
      TaskListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The task list to use for the decision tasks generated for this workflow execution. This overrides the <code>defaultTaskList</code> specified when registering the workflow type.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        }),
    )
    .exactOptional(),
  taskPriority: z
    .intersection(
      TaskPrioritySchema,
      z
        .any()
        .meta({
          description:
            '<p>The task priority to use for this workflow execution. This overrides any default priority that was assigned when the workflow type was registered. If not set, then the default task priority for the workflow type is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  input: z
    .intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The input for the workflow execution. This is a free form string which should be meaningful to the workflow you are starting. This <code>input</code> is made available to the new workflow execution in the <code>WorkflowExecutionStarted</code> history event.',
        }),
    )
    .exactOptional(),
  executionStartToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds; an integer greater than or equal to <code>0</code>. Exceeding this limit causes the workflow execution to time out. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for this timeout; there is a one-year max limit on the time that a workflow execution can run.</p> <note> <p>An execution start-to-close timeout must be specified either through this parameter or as a default when the workflow type is registered. If neither this parameter nor a default execution start-to-close timeout is specified, a fault is returned.</p> </note>',
        }),
    )
    .exactOptional(),
  tagList: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The list of tags to associate with the workflow execution. You can specify a maximum of 5 tags. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
        }),
    )
    .exactOptional(),
  taskStartToCloseTimeout: z
    .intersection(
      DurationInSecondsOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
    )
    .exactOptional(),
  childPolicy: z
    .intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the policy to use for the child workflow executions of this workflow execution if it is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
    )
    .exactOptional(),
  lambdaRole: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IAM role to attach to this workflow execution.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t attach an IAM role, any attempt to schedule a Lambda task fails. This results in a <code>ScheduleLambdaFunctionFailed</code> history event. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type StartWorkflowExecutionInput = z.infer<typeof StartWorkflowExecutionInputSchema>

export const WorkflowExecutionAlreadyStartedFaultSchema = z.any()

export type WorkflowExecutionAlreadyStartedFault = z.infer<
  typeof WorkflowExecutionAlreadyStartedFaultSchema
>

export const DefaultUndefinedFaultSchema = z.any()

export type DefaultUndefinedFault = z.infer<typeof DefaultUndefinedFaultSchema>

export const TagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
  ),
  tags: z.intersection(
    ResourceTagListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list of tags to add to a domain. </p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const TerminateWorkflowExecutionInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The domain of the workflow execution to terminate.' }),
  ),
  workflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'The workflowId of the workflow execution to terminate.' }),
  ),
  runId: z
    .intersection(
      WorkflowRunIdOptionalSchema,
      z.any().meta({ description: 'The runId of the workflow execution to terminate.' }),
    )
    .exactOptional(),
  reason: z
    .intersection(
      TerminateReasonSchema,
      z
        .any()
        .meta({ description: ' A descriptive reason for terminating the workflow execution.' }),
    )
    .exactOptional(),
  details: z
    .intersection(
      DataSchema,
      z.any().meta({ description: ' Details for terminating the workflow execution.' }),
    )
    .exactOptional(),
  childPolicy: z
    .intersection(
      ChildPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>If set, specifies the policy to use for the child workflow executions of the workflow execution being terminated. This policy overrides the child policy specified for the workflow execution at registration time or when starting the execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type TerminateWorkflowExecutionInput = z.infer<typeof TerminateWorkflowExecutionInputSchema>

export const UndeprecateActivityTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain of the deprecated activity type.' }),
  ),
  activityType: z.intersection(
    ActivityTypeSchema,
    z.any().meta({ description: 'The activity type to undeprecate.' }),
  ),
})

export type UndeprecateActivityTypeInput = z.infer<typeof UndeprecateActivityTypeInputSchema>

export const UndeprecateDomainInputSchema = z.object({
  name: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain of the deprecated workflow type.' }),
  ),
})

export type UndeprecateDomainInput = z.infer<typeof UndeprecateDomainInputSchema>

export const UndeprecateWorkflowTypeInputSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain of the deprecated workflow type.' }),
  ),
  workflowType: z.intersection(
    WorkflowTypeSchema,
    z.any().meta({ description: 'The name of the domain of the deprecated workflow type.' }),
  ),
})

export type UndeprecateWorkflowTypeInput = z.infer<typeof UndeprecateWorkflowTypeInputSchema>

export const ResourceTagKeyListSchema = z.array(ResourceTagKeySchema)

export type ResourceTagKeyList = z.infer<typeof ResourceTagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
  ),
  tagKeys: z.intersection(
    ResourceTagKeyListSchema,
    z.any().meta({ description: 'The list of tags to remove from the Amazon SWF domain.' }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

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

export const postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.CountClosedWorkflowExecutions'),
    }),
    json: CountClosedWorkflowExecutionsInputSchema,
    response: WorkflowExecutionCountSchema,
  })

export const postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.CountOpenWorkflowExecutions'),
  }),
  json: CountOpenWorkflowExecutionsInputSchema,
  response: WorkflowExecutionCountSchema,
})

export const postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.CountPendingActivityTasks'),
  }),
  json: CountPendingActivityTasksInputSchema,
  response: PendingTaskCountSchema,
})

export const postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.CountPendingDecisionTasks'),
  }),
  json: CountPendingDecisionTasksInputSchema,
  response: PendingTaskCountSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DeprecateActivityType'),
  }),
  json: DeprecateActivityTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DeprecateDomain'),
  }),
  json: DeprecateDomainInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DeprecateWorkflowType'),
  }),
  json: DeprecateWorkflowTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDescribeActivityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DescribeActivityType'),
  }),
  json: DescribeActivityTypeInputSchema,
  response: ActivityTypeDetailSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDescribeDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DescribeDomain'),
  }),
  json: DescribeDomainInputSchema,
  response: DomainDetailSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DescribeWorkflowExecution'),
  }),
  json: DescribeWorkflowExecutionInputSchema,
  response: WorkflowExecutionDetailSchema,
})

export const postXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.DescribeWorkflowType'),
  }),
  json: DescribeWorkflowTypeInputSchema,
  response: WorkflowTypeDetailSchema,
})

export const postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.GetWorkflowExecutionHistory'),
  }),
  json: GetWorkflowExecutionHistoryInputSchema,
  response: HistorySchema,
})

export const postXAmzTargetSimpleWorkflowServiceListActivityTypesHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.ListActivityTypes'),
  }),
  json: ListActivityTypesInputSchema,
  response: ActivityTypeInfosSchema,
})

export const postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler = defineHandler(
  {
    query: z.object({
      maximumPageSize: z.string().exactOptional(),
      nextPageToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.ListClosedWorkflowExecutions'),
    }),
    json: ListClosedWorkflowExecutionsInputSchema,
    response: WorkflowExecutionInfosSchema,
  },
)

export const postXAmzTargetSimpleWorkflowServiceListDomainsHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.ListDomains'),
  }),
  json: ListDomainsInputSchema,
  response: DomainInfosSchema,
})

export const postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.ListOpenWorkflowExecutions'),
  }),
  json: ListOpenWorkflowExecutionsInputSchema,
  response: WorkflowExecutionInfosSchema,
})

export const postXAmzTargetSimpleWorkflowServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.ListWorkflowTypes'),
  }),
  json: ListWorkflowTypesInputSchema,
  response: WorkflowTypeInfosSchema,
})

export const postXAmzTargetSimpleWorkflowServicePollForActivityTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.PollForActivityTask'),
  }),
  json: PollForActivityTaskInputSchema,
  response: ActivityTaskSchema,
})

export const postXAmzTargetSimpleWorkflowServicePollForDecisionTaskHandler = defineHandler({
  query: z.object({
    maximumPageSize: z.string().exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.PollForDecisionTask'),
  }),
  json: PollForDecisionTaskInputSchema,
  response: DecisionTaskSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RecordActivityTaskHeartbeat'),
  }),
  json: RecordActivityTaskHeartbeatInputSchema,
  response: ActivityTaskStatusSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRegisterActivityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RegisterActivityType'),
  }),
  json: RegisterActivityTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRegisterDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RegisterDomain'),
  }),
  json: RegisterDomainInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RegisterWorkflowType'),
  }),
  json: RegisterWorkflowTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.RequestCancelWorkflowExecution'),
    }),
    json: RequestCancelWorkflowExecutionInputSchema,
  })

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RespondActivityTaskCanceled'),
  }),
  json: RespondActivityTaskCanceledInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.RespondActivityTaskCompleted'),
    }),
    json: RespondActivityTaskCompletedInputSchema,
  },
)

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.RespondActivityTaskFailed'),
  }),
  json: RespondActivityTaskFailedInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.RespondDecisionTaskCompleted'),
    }),
    json: RespondDecisionTaskCompletedInputSchema,
  },
)

export const postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.SignalWorkflowExecution'),
  }),
  json: SignalWorkflowExecutionInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.StartWorkflowExecution'),
  }),
  json: StartWorkflowExecutionInputSchema,
  response: RunSchema,
})

export const postXAmzTargetSimpleWorkflowServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.TagResource'),
  }),
  json: TagResourceInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.TerminateWorkflowExecution'),
  }),
  json: TerminateWorkflowExecutionInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.UndeprecateActivityType'),
  }),
  json: UndeprecateActivityTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.UndeprecateDomain'),
  }),
  json: UndeprecateDomainInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.UndeprecateWorkflowType'),
  }),
  json: UndeprecateWorkflowTypeInputSchema,
})

export const postXAmzTargetSimpleWorkflowServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SimpleWorkflowService.UntagResource'),
  }),
  json: UntagResourceInputSchema,
})
