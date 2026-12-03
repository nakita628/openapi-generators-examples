import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'Count' }),
)

export type Count = v.InferOutput<typeof CountSchema>

export const TruncatedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Truncated' }))

export type Truncated = v.InferOutput<typeof TruncatedSchema>

export const WorkflowExecutionCountSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.intersect([
        CountSchema,
        v.pipe(v.any(), v.description('The number of workflow executions.')),
      ]),
      truncated: v.optional(
        v.intersect([
          TruncatedSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains the count of workflow executions returned from <a>CountOpenWorkflowExecutions</a> or <a>CountClosedWorkflowExecutions</a> ',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionCount' }),
)

export type WorkflowExecutionCount = v.InferOutput<typeof WorkflowExecutionCountSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DomainName' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ExecutionTimeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      oldestDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the oldest start or close date and time to return.'),
        ),
      ]),
      latestDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the latest start or close date and time to return.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Used to filter the workflow executions in visibility APIs by various time-based rules. Each parameter, if specified, defines a rule that must be satisfied by each returned query result. The parameter values are in the <a href="https://en.wikipedia.org/wiki/Unix_time">Unix Time format</a>. For example: <code>"oldestDate": 1325376070.</code> ',
    ),
  ),
  v.metadata({ ref: 'ExecutionTimeFilter' }),
)

export type ExecutionTimeFilter = v.InferOutput<typeof ExecutionTimeFilterSchema>

export const WorkflowIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'WorkflowId' }),
)

export type WorkflowId = v.InferOutput<typeof WorkflowIdSchema>

export const WorkflowExecutionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description('The workflowId to pass of match the criteria of this filter.'),
        ),
      ]),
    }),
    v.description(
      'Used to filter the workflow executions in visibility APIs by their <code>workflowId</code>.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionFilter' }),
)

export type WorkflowExecutionFilter = v.InferOutput<typeof WorkflowExecutionFilterSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const VersionOptionalSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'VersionOptional' }),
)

export type VersionOptional = v.InferOutput<typeof VersionOptionalSchema>

export const WorkflowTypeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description(' Name of the workflow type.')),
      ]),
      version: v.optional(
        v.intersect([
          VersionOptionalSchema,
          v.pipe(v.any(), v.description('Version of the workflow type.')),
        ]),
      ),
    }),
    v.description(
      'Used to filter workflow execution query results by type. Each parameter, if specified, defines a rule that must be satisfied by each returned result.',
    ),
  ),
  v.metadata({ ref: 'WorkflowTypeFilter' }),
)

export type WorkflowTypeFilter = v.InferOutput<typeof WorkflowTypeFilterSchema>

export const TagSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagFilterSchema = v.pipe(
  v.pipe(
    v.object({
      tag: v.intersect([
        TagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the tag that must be associated with the execution for it to meet the filter criteria.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
          ),
        ),
      ]),
    }),
    v.description('Used to filter the workflow executions in visibility APIs based on a tag.'),
  ),
  v.metadata({ ref: 'TagFilter' }),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const CloseStatusSchema = v.pipe(
  v.picklist(['COMPLETED', 'FAILED', 'CANCELED', 'TERMINATED', 'CONTINUED_AS_NEW', 'TIMED_OUT']),
  v.metadata({ ref: 'CloseStatus' }),
)

export type CloseStatus = v.InferOutput<typeof CloseStatusSchema>

export const CloseStatusFilterSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.intersect([
        CloseStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The close status that must match the close status of an execution for it to meet the criteria of this filter.',
          ),
        ),
      ]),
    }),
    v.description(
      'Used to filter the closed workflow executions in visibility APIs by their close status.',
    ),
  ),
  v.metadata({ ref: 'CloseStatusFilter' }),
)

export type CloseStatusFilter = v.InferOutput<typeof CloseStatusFilterSchema>

export const CountClosedWorkflowExecutionsInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain containing the workflow executions to count.'),
      ),
    ]),
    startTimeFilter: v.optional(
      v.intersect([
        ExecutionTimeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions that meet the start time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
          ),
        ),
      ]),
    ),
    closeTimeFilter: v.optional(
      v.intersect([
        ExecutionTimeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions that meet the close time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
          ),
        ),
      ]),
    ),
    executionFilter: v.optional(
      v.intersect([
        WorkflowExecutionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    typeFilter: v.optional(
      v.intersect([
        WorkflowTypeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, indicates the type of the workflow executions to be counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    tagFilter: v.optional(
      v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    closeStatusFilter: v.optional(
      v.intersect([
        CloseStatusFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions that match this close status are counted. This filter has an affect only if <code>executionStatus</code> is specified as <code>CLOSED</code>.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CountClosedWorkflowExecutionsInput' }),
)

export type CountClosedWorkflowExecutionsInput = v.InferOutput<
  typeof CountClosedWorkflowExecutionsInputSchema
>

export const UnknownResourceFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnknownResourceFault' }),
)

export type UnknownResourceFault = v.InferOutput<typeof UnknownResourceFaultSchema>

export const OperationNotPermittedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotPermittedFault' }),
)

export type OperationNotPermittedFault = v.InferOutput<typeof OperationNotPermittedFaultSchema>

export const CountOpenWorkflowExecutionsInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain containing the workflow executions to count.'),
      ),
    ]),
    startTimeFilter: v.intersect([
      ExecutionTimeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the start time criteria that workflow executions must meet in order to be counted.',
        ),
      ),
    ]),
    typeFilter: v.optional(
      v.intersect([
        WorkflowTypeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the type of the workflow executions to be counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    tagFilter: v.optional(
      v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    executionFilter: v.optional(
      v.intersect([
        WorkflowExecutionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CountOpenWorkflowExecutionsInput' }),
)

export type CountOpenWorkflowExecutionsInput = v.InferOutput<
  typeof CountOpenWorkflowExecutionsInputSchema
>

export const PendingTaskCountSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.intersect([
        CountSchema,
        v.pipe(v.any(), v.description('The number of tasks in the task list.')),
      ]),
      truncated: v.optional(
        v.intersect([
          TruncatedSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains the count of tasks in a task list.'),
  ),
  v.metadata({ ref: 'PendingTaskCount' }),
)

export type PendingTaskCount = v.InferOutput<typeof PendingTaskCountSchema>

export const TaskListSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the task list.'))]),
    }),
    v.description('Represents a task list.'),
  ),
  v.metadata({ ref: 'TaskList' }),
)

export type TaskList = v.InferOutput<typeof TaskListSchema>

export const CountPendingActivityTasksInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain that contains the task list.')),
    ]),
    taskList: v.intersect([
      TaskListSchema,
      v.pipe(v.any(), v.description('The name of the task list.')),
    ]),
  }),
  v.metadata({ ref: 'CountPendingActivityTasksInput' }),
)

export type CountPendingActivityTasksInput = v.InferOutput<
  typeof CountPendingActivityTasksInputSchema
>

export const CountPendingDecisionTasksInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain that contains the task list.')),
    ]),
    taskList: v.intersect([
      TaskListSchema,
      v.pipe(v.any(), v.description('The name of the task list.')),
    ]),
  }),
  v.metadata({ ref: 'CountPendingDecisionTasksInput' }),
)

export type CountPendingDecisionTasksInput = v.InferOutput<
  typeof CountPendingDecisionTasksInputSchema
>

export const VersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ActivityTypeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of this activity.</p> <note> <p>The combination of activity type name and version must be unique within a domain.</p> </note>',
          ),
        ),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of this activity.</p> <note> <p>The combination of activity type name and version must be unique with in a domain.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Represents an activity type.'),
  ),
  v.metadata({ ref: 'ActivityType' }),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const DeprecateActivityTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the activity type is registered.'),
      ),
    ]),
    activityType: v.intersect([
      ActivityTypeSchema,
      v.pipe(v.any(), v.description('The activity type to deprecate.')),
    ]),
  }),
  v.metadata({ ref: 'DeprecateActivityTypeInput' }),
)

export type DeprecateActivityTypeInput = v.InferOutput<typeof DeprecateActivityTypeInputSchema>

export const TypeDeprecatedFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'TypeDeprecatedFault' }))

export type TypeDeprecatedFault = v.InferOutput<typeof TypeDeprecatedFaultSchema>

export const DeprecateDomainInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain to deprecate.')),
    ]),
  }),
  v.metadata({ ref: 'DeprecateDomainInput' }),
)

export type DeprecateDomainInput = v.InferOutput<typeof DeprecateDomainInputSchema>

export const DomainDeprecatedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DomainDeprecatedFault' }),
)

export type DomainDeprecatedFault = v.InferOutput<typeof DomainDeprecatedFaultSchema>

export const WorkflowTypeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The name of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
          ),
        ),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The version of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Represents a workflow type.'),
  ),
  v.metadata({ ref: 'WorkflowType' }),
)

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const DeprecateWorkflowTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the workflow type is registered.'),
      ),
    ]),
    workflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(v.any(), v.description('The workflow type to deprecate.')),
    ]),
  }),
  v.metadata({ ref: 'DeprecateWorkflowTypeInput' }),
)

export type DeprecateWorkflowTypeInput = v.InferOutput<typeof DeprecateWorkflowTypeInputSchema>

export const RegistrationStatusSchema = v.pipe(
  v.picklist(['REGISTERED', 'DEPRECATED']),
  v.metadata({ ref: 'RegistrationStatus' }),
)

export type RegistrationStatus = v.InferOutput<typeof RegistrationStatusSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ActivityTypeInfoSchema = v.pipe(
  v.pipe(
    v.object({
      activityType: v.intersect([
        ActivityTypeSchema,
        v.pipe(
          v.any(),
          v.description('The <a>ActivityType</a> type structure representing the activity type.'),
        ),
      ]),
      status: v.intersect([
        RegistrationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the activity type.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the activity type provided in <a>RegisterActivityType</a>.',
            ),
          ),
        ]),
      ),
      creationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time this activity type was created through <a>RegisterActivityType</a>.',
          ),
        ),
      ]),
      deprecationDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'If DEPRECATED, the date and time <a>DeprecateActivityType</a> was called.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Detailed information about an activity type.'),
  ),
  v.metadata({ ref: 'ActivityTypeInfo' }),
)

export type ActivityTypeInfo = v.InferOutput<typeof ActivityTypeInfoSchema>

export const DurationInSecondsOptionalSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8)),
  v.metadata({ ref: 'DurationInSecondsOptional' }),
)

export type DurationInSecondsOptional = v.InferOutput<typeof DurationInSecondsOptionalSchema>

export const TaskPrioritySchema = v.pipe(v.string(), v.metadata({ ref: 'TaskPriority' }))

export type TaskPriority = v.InferOutput<typeof TaskPrioritySchema>

export const ActivityTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultTaskStartToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default maximum duration for tasks of an activity type specified when registering the activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
        defaultTaskHeartbeatTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default maximum time, in seconds, before which a worker processing a task must report progress by calling <a>RecordActivityTaskHeartbeat</a>.</p> <p>You can specify this value only when <i>registering</i> an activity type. The registered default value can be overridden when you schedule a task through the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
        defaultTaskList: v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              " The default task list specified for this activity type at registration. This default is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>. You can override the default registered task list when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
            ),
          ),
        ]),
        defaultTaskPriority: v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default task priority for tasks of this activity type, specified at registration. If not set, then <code>0</code> is used as the default priority. This default can be overridden when scheduling an activity task.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
        defaultTaskScheduleToStartTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default maximum duration, specified when registering the activity type, that a task of an activity type can wait before being assigned to a worker. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
        defaultTaskScheduleToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default maximum duration, specified when registering the activity type, for tasks of this activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Configuration settings registered with the activity type.'),
  ),
  v.metadata({ ref: 'ActivityTypeConfiguration' }),
)

export type ActivityTypeConfiguration = v.InferOutput<typeof ActivityTypeConfigurationSchema>

export const ActivityTypeDetailSchema = v.pipe(
  v.pipe(
    v.object({
      typeInfo: v.intersect([
        ActivityTypeInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>General information about the activity type.</p> <p>The status of activity type (returned in the ActivityTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running. </p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateActivityType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new tasks of this type. </p> </li> </ul>',
          ),
        ),
      ]),
      configuration: v.intersect([
        ActivityTypeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration settings registered with the activity type.'),
        ),
      ]),
    }),
    v.description('Detailed information about an activity type.'),
  ),
  v.metadata({ ref: 'ActivityTypeDetail' }),
)

export type ActivityTypeDetail = v.InferOutput<typeof ActivityTypeDetailSchema>

export const DescribeActivityTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the activity type is registered.'),
      ),
    ]),
    activityType: v.intersect([
      ActivityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The activity type to get information about. Activity types are identified by the <code>name</code> and <code>version</code> that were supplied when the activity was registered.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeActivityTypeInput' }),
)

export type DescribeActivityTypeInput = v.InferOutput<typeof DescribeActivityTypeInputSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const DomainInfoSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the domain. This name is unique within the account.'),
        ),
      ]),
      status: v.intersect([
        RegistrationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the domain:</p> <ul> <li> <p> <code>REGISTERED</code> – The domain is properly registered and available. You can use this domain for registering types and creating new workflow executions. </p> </li> <li> <p> <code>DEPRECATED</code> – The domain was deprecated using <a>DeprecateDomain</a>, but is still in use. You should not create new workflow executions in this domain. </p> </li> </ul>',
          ),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The description of the domain provided through <a>RegisterDomain</a>.'),
          ),
        ]),
      ),
      arn: v.optional(
        v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the domain.'))]),
      ),
    }),
    v.description('Contains general information about a domain.'),
  ),
  v.metadata({ ref: 'DomainInfo' }),
)

export type DomainInfo = v.InferOutput<typeof DomainInfoSchema>

export const DurationInDaysSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'DurationInDays' }),
)

export type DurationInDays = v.InferOutput<typeof DurationInDaysSchema>

export const DomainConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecutionRetentionPeriodInDays: v.intersect([
        DurationInDaysSchema,
        v.pipe(
          v.any(),
          v.description('The retention period for workflow executions in this domain.'),
        ),
      ]),
    }),
    v.description('Contains the configuration settings of a domain.'),
  ),
  v.metadata({ ref: 'DomainConfiguration' }),
)

export type DomainConfiguration = v.InferOutput<typeof DomainConfigurationSchema>

export const DomainDetailSchema = v.pipe(
  v.pipe(
    v.object({
      domainInfo: v.intersect([
        DomainInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The basic information about a domain, such as its name, status, and description.',
          ),
        ),
      ]),
      configuration: v.intersect([
        DomainConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The domain configuration. Currently, this includes only the domain's retention period.",
          ),
        ),
      ]),
    }),
    v.description('Contains details of a domain.'),
  ),
  v.metadata({ ref: 'DomainDetail' }),
)

export type DomainDetail = v.InferOutput<typeof DomainDetailSchema>

export const DescribeDomainInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDomainInput' }),
)

export type DescribeDomainInput = v.InferOutput<typeof DescribeDomainInputSchema>

export const WorkflowRunIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'WorkflowRunId' }),
)

export type WorkflowRunId = v.InferOutput<typeof WorkflowRunIdSchema>

export const WorkflowExecutionSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description('The user defined identifier associated with the workflow execution.'),
        ),
      ]),
      runId: v.intersect([
        WorkflowRunIdSchema,
        v.pipe(
          v.any(),
          v.description('A system-generated unique identifier for the workflow execution.'),
        ),
      ]),
    }),
    v.description('Represents a workflow execution.'),
  ),
  v.metadata({ ref: 'WorkflowExecution' }),
)

export type WorkflowExecution = v.InferOutput<typeof WorkflowExecutionSchema>

export const ExecutionStatusSchema = v.pipe(
  v.picklist(['OPEN', 'CLOSED']),
  v.metadata({ ref: 'ExecutionStatus' }),
)

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.maxLength(5)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CanceledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Canceled' }))

export type Canceled = v.InferOutput<typeof CanceledSchema>

export const WorkflowExecutionInfoSchema = v.pipe(
  v.pipe(
    v.object({
      execution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The workflow execution this information is about.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the workflow execution.')),
      ]),
      startTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the execution was started.')),
      ]),
      closeTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the workflow execution was closed. Set only if the execution status is CLOSED.',
            ),
          ),
        ]),
      ),
      executionStatus: v.intersect([
        ExecutionStatusSchema,
        v.pipe(v.any(), v.description('The current status of the execution.')),
      ]),
      closeStatus: v.optional(
        v.intersect([
          CloseStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the execution status is closed then this specifies how the execution was closed:</p> <ul> <li> <p> <code>COMPLETED</code> – the execution was successfully completed.</p> </li> <li> <p> <code>CANCELED</code> – the execution was canceled.Cancellation allows the implementation to gracefully clean up before the execution is closed.</p> </li> <li> <p> <code>TERMINATED</code> – the execution was force terminated.</p> </li> <li> <p> <code>FAILED</code> – the execution failed to complete.</p> </li> <li> <p> <code>TIMED_OUT</code> – the execution did not complete in the alloted time and was automatically timed out.</p> </li> <li> <p> <code>CONTINUED_AS_NEW</code> – the execution is logically continued. This means the current execution was completed and a new execution was started to carry on the workflow.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      parent: v.optional(
        v.intersect([
          WorkflowExecutionSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this workflow execution is a child of another execution then contains the workflow execution that started this execution.',
            ),
          ),
        ]),
      ),
      tagList: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of tags associated with the workflow execution. Tags can be used to identify and list workflow executions of interest through the visibility APIs. A workflow execution can have a maximum of 5 tags.',
            ),
          ),
        ]),
      ),
      cancelRequested: v.optional(
        v.intersect([
          CanceledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to true if a cancellation is requested for this workflow execution.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains information about a workflow execution.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionInfo' }),
)

export type WorkflowExecutionInfo = v.InferOutput<typeof WorkflowExecutionInfoSchema>

export const DurationInSecondsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'DurationInSeconds' }),
)

export type DurationInSeconds = v.InferOutput<typeof DurationInSecondsSchema>

export const ChildPolicySchema = v.pipe(
  v.picklist(['TERMINATE', 'REQUEST_CANCEL', 'ABANDON']),
  v.metadata({ ref: 'ChildPolicy' }),
)

export type ChildPolicy = v.InferOutput<typeof ChildPolicySchema>

export const WorkflowExecutionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      taskStartToCloseTimeout: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum duration allowed for decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
      executionStartToCloseTimeout: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The task list used for the decision tasks generated for this workflow execution.',
          ),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The priority assigned to decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
      lambdaRole: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The IAM role attached to the child workflow execution.')),
        ]),
      ),
    }),
    v.description(
      'The configuration settings for a workflow execution including timeout values, tasklist etc. These configuration settings are determined from the defaults specified when registering the workflow type and those specified when starting the workflow execution.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionConfiguration' }),
)

export type WorkflowExecutionConfiguration = v.InferOutput<
  typeof WorkflowExecutionConfigurationSchema
>

export const OpenDecisionTasksCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'OpenDecisionTasksCount' }),
)

export type OpenDecisionTasksCount = v.InferOutput<typeof OpenDecisionTasksCountSchema>

export const WorkflowExecutionOpenCountsSchema = v.pipe(
  v.pipe(
    v.object({
      openActivityTasks: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description('The count of activity tasks whose status is <code>OPEN</code>.'),
        ),
      ]),
      openDecisionTasks: v.intersect([
        OpenDecisionTasksCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The count of decision tasks whose status is OPEN. A workflow execution can have at most one open decision task.',
          ),
        ),
      ]),
      openTimers: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The count of timers started by this workflow execution that have not fired yet.',
          ),
        ),
      ]),
      openChildWorkflowExecutions: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The count of child workflow executions whose status is <code>OPEN</code>.',
          ),
        ),
      ]),
      openLambdaFunctions: v.optional(
        v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description('The count of Lambda tasks whose status is <code>OPEN</code>.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains the counts of open tasks, child workflow executions and timers for a workflow execution.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionOpenCounts' }),
)

export type WorkflowExecutionOpenCounts = v.InferOutput<typeof WorkflowExecutionOpenCountsSchema>

export const DataSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(32768)),
  v.metadata({ ref: 'Data' }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const WorkflowExecutionDetailSchema = v.pipe(
  v.pipe(
    v.object({
      executionInfo: v.intersect([
        WorkflowExecutionInfoSchema,
        v.pipe(v.any(), v.description('Information about the workflow execution.')),
      ]),
      executionConfiguration: v.intersect([
        WorkflowExecutionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings for this workflow execution including timeout values, tasklist etc.',
          ),
        ),
      ]),
      openCounts: v.intersect([
        WorkflowExecutionOpenCountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of tasks for this workflow execution. This includes open and closed tasks of all types.',
          ),
        ),
      ]),
      latestActivityTaskTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the last activity task was scheduled for this workflow execution. You can use this information to determine if the workflow has not made progress for an unusually long period of time and might require a corrective action.',
            ),
          ),
        ]),
      ),
      latestExecutionContext: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The latest executionContext provided by the decider for this workflow execution. A decider can provide an executionContext (a free-form string) when closing a decision task using <a>RespondDecisionTaskCompleted</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains details about a workflow execution.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionDetail' }),
)

export type WorkflowExecutionDetail = v.InferOutput<typeof WorkflowExecutionDetailSchema>

export const DescribeWorkflowExecutionInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain containing the workflow execution.')),
    ]),
    execution: v.intersect([
      WorkflowExecutionSchema,
      v.pipe(v.any(), v.description('The workflow execution to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeWorkflowExecutionInput' }),
)

export type DescribeWorkflowExecutionInput = v.InferOutput<
  typeof DescribeWorkflowExecutionInputSchema
>

export const WorkflowTypeInfoSchema = v.pipe(
  v.pipe(
    v.object({
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The workflow type this information is about.')),
      ]),
      status: v.intersect([
        RegistrationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the workflow type.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the type registered through <a>RegisterWorkflowType</a>.',
            ),
          ),
        ]),
      ),
      creationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when this type was registered.')),
      ]),
      deprecationDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the type is in deprecated state, then it is set to the date when the type was deprecated.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains information about a workflow type.'),
  ),
  v.metadata({ ref: 'WorkflowTypeInfo' }),
)

export type WorkflowTypeInfo = v.InferOutput<typeof WorkflowTypeInfoSchema>

export const WorkflowTypeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultTaskStartToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> The default maximum duration, specified when registering the workflow type, that a decision task for executions of this workflow type might take before returning completion or failure. If the task doesn'tdo close in the specified time then the task is automatically timed out and rescheduled. If the decider eventually reports a completion or failure, it is ignored. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
            ),
          ),
        ]),
        defaultExecutionStartToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default maximum duration, specified when registering the workflow type, for executions of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
        defaultTaskList: v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The default task list, specified when registering the workflow type, for decisions tasks scheduled for workflow executions of this type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.',
            ),
          ),
        ]),
        defaultTaskPriority: v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default task priority, specified when registering the workflow type, for all decision tasks of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> decision.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
        defaultChildPolicy: v.intersect([
          ChildPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
            ),
          ),
        ]),
        defaultLambdaRole: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when starting this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration settings of a workflow type.'),
  ),
  v.metadata({ ref: 'WorkflowTypeConfiguration' }),
)

export type WorkflowTypeConfiguration = v.InferOutput<typeof WorkflowTypeConfigurationSchema>

export const WorkflowTypeDetailSchema = v.pipe(
  v.pipe(
    v.object({
      typeInfo: v.intersect([
        WorkflowTypeInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>General information about the workflow type.</p> <p>The status of the workflow type (returned in the WorkflowTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running.</p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateWorkflowType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new workflow executions of this type.</p> </li> </ul>',
          ),
        ),
      ]),
      configuration: v.intersect([
        WorkflowTypeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration settings of the workflow type registered through <a>RegisterWorkflowType</a> ',
          ),
        ),
      ]),
    }),
    v.description('Contains details about a workflow type.'),
  ),
  v.metadata({ ref: 'WorkflowTypeDetail' }),
)

export type WorkflowTypeDetail = v.InferOutput<typeof WorkflowTypeDetailSchema>

export const DescribeWorkflowTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which this workflow type is registered.'),
      ),
    ]),
    workflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(v.any(), v.description('The workflow type to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeWorkflowTypeInput' }),
)

export type DescribeWorkflowTypeInput = v.InferOutput<typeof DescribeWorkflowTypeInputSchema>

export const EventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventIdSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'EventId' }))

export type EventId = v.InferOutput<typeof EventIdSchema>

export const WorkflowRunIdOptionalSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'WorkflowRunIdOptional' }),
)

export type WorkflowRunIdOptional = v.InferOutput<typeof WorkflowRunIdOptionalSchema>

export const WorkflowExecutionStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the workflow execution.')),
        ]),
      ),
      executionStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
      taskStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum duration of decision tasks for this workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the task list for scheduling the decision tasks for this workflow execution.',
          ),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description('The priority of the decision tasks in the workflow execution.'),
          ),
        ]),
      ),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The workflow type of this execution.')),
      ]),
      tagList: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of tags associated with this workflow execution. An execution can have up to 5 tags.',
            ),
          ),
        ]),
      ),
      continuedExecutionRunId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this workflow execution was started due to a <code>ContinueAsNewWorkflowExecution</code> decision, then it contains the <code>runId</code> of the previous workflow execution that was closed and continued as this execution.',
            ),
          ),
        ]),
      ),
      parentWorkflowExecution: v.optional(
        v.intersect([
          WorkflowExecutionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The source workflow execution that started this workflow execution. The member isn't set if the workflow execution was not started by a workflow.",
            ),
          ),
        ]),
      ),
      parentInitiatedEventId: v.optional(
        v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this workflow execution. The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
            ),
          ),
        ]),
      ),
      lambdaRole: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The IAM role attached to the workflow execution.')),
        ]),
      ),
    }),
    v.description('Provides details of <code>WorkflowExecutionStarted</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionStartedEventAttributes' }),
)

export type WorkflowExecutionStartedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      result: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The result produced by the workflow execution upon successful completion.',
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionCompleted</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionCompletedEventAttributes' }),
)

export type WorkflowExecutionCompletedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const CompleteWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist(['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED']),
  v.metadata({ ref: 'CompleteWorkflowExecutionFailedCause' }),
)

export type CompleteWorkflowExecutionFailedCause = v.InferOutput<
  typeof CompleteWorkflowExecutionFailedCauseSchema
>

export const CompleteWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      cause: v.intersect([
        CompleteWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>CompleteWorkflowExecutionFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'CompleteWorkflowExecutionFailedEventAttributes' }),
)

export type CompleteWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof CompleteWorkflowExecutionFailedEventAttributesSchema
>

export const FailureReasonSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'FailureReason' }),
)

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const WorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.optional(
        v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('The descriptive reason provided for the failure.')),
        ]),
      ),
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description('The details of the failure.'))]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionFailed</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionFailedEventAttributes' }),
)

export type WorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const FailWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist(['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED']),
  v.metadata({ ref: 'FailWorkflowExecutionFailedCause' }),
)

export type FailWorkflowExecutionFailedCause = v.InferOutput<
  typeof FailWorkflowExecutionFailedCauseSchema
>

export const FailWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      cause: v.intersect([
        FailWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>FailWorkflowExecutionFailed</code> event.'),
  ),
  v.metadata({ ref: 'FailWorkflowExecutionFailedEventAttributes' }),
)

export type FailWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof FailWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimeoutTypeSchema = v.pipe(
  v.literal('START_TO_CLOSE'),
  v.metadata({ ref: 'WorkflowExecutionTimeoutType' }),
)

export type WorkflowExecutionTimeoutType = v.InferOutput<typeof WorkflowExecutionTimeoutTypeSchema>

export const WorkflowExecutionTimedOutEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timeoutType: v.intersect([
        WorkflowExecutionTimeoutTypeSchema,
        v.pipe(v.any(), v.description('The type of timeout that caused this event.')),
      ]),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionTimedOut</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionTimedOutEventAttributes' }),
)

export type WorkflowExecutionTimedOutEventAttributes = v.InferOutput<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      details: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The details of the cancellation.')),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionCanceled</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionCanceledEventAttributes' }),
)

export type WorkflowExecutionCanceledEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const CancelWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist(['UNHANDLED_DECISION', 'OPERATION_NOT_PERMITTED']),
  v.metadata({ ref: 'CancelWorkflowExecutionFailedCause' }),
)

export type CancelWorkflowExecutionFailedCause = v.InferOutput<
  typeof CancelWorkflowExecutionFailedCauseSchema
>

export const CancelWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      cause: v.intersect([
        CancelWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>CancelWorkflowExecutionFailed</code> event.'),
  ),
  v.metadata({ ref: 'CancelWorkflowExecutionFailedEventAttributes' }),
)

export type CancelWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof CancelWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the new workflow execution.')),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      newExecutionRunId: v.intersect([
        WorkflowRunIdSchema,
        v.pipe(v.any(), v.description('The <code>runId</code> of the new workflow execution.')),
      ]),
      executionStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The total duration allowed for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The task list to use for the decisions of the new (continued) workflow execution.',
          ),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The priority of the task to use for the decisions of the new (continued) workflow execution.',
            ),
          ),
        ]),
      ),
      taskStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum duration of decision tasks for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
      tagList: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of tags associated with the new workflow execution.'),
          ),
        ]),
      ),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The workflow type of this execution.')),
      ]),
      lambdaRole: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The IAM role to attach to the new (continued) workflow execution.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>WorkflowExecutionContinuedAsNew</code> event.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionContinuedAsNewEventAttributes' }),
)

export type WorkflowExecutionContinuedAsNewEventAttributes = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const ContinueAsNewWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist([
    'UNHANDLED_DECISION',
    'WORKFLOW_TYPE_DEPRECATED',
    'WORKFLOW_TYPE_DOES_NOT_EXIST',
    'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED',
    'DEFAULT_TASK_LIST_UNDEFINED',
    'DEFAULT_CHILD_POLICY_UNDEFINED',
    'CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ]),
  v.metadata({ ref: 'ContinueAsNewWorkflowExecutionFailedCause' }),
)

export type ContinueAsNewWorkflowExecutionFailedCause = v.InferOutput<
  typeof ContinueAsNewWorkflowExecutionFailedCauseSchema
>

export const ContinueAsNewWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      cause: v.intersect([
        ContinueAsNewWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>ContinueAsNewWorkflowExecutionFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'ContinueAsNewWorkflowExecutionFailedEventAttributes' }),
)

export type ContinueAsNewWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof ContinueAsNewWorkflowExecutionFailedEventAttributesSchema
>

export const TerminateReasonSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TerminateReason' }),
)

export type TerminateReason = v.InferOutput<typeof TerminateReasonSchema>

export const WorkflowExecutionTerminatedCauseSchema = v.pipe(
  v.picklist(['CHILD_POLICY_APPLIED', 'EVENT_LIMIT_EXCEEDED', 'OPERATOR_INITIATED']),
  v.metadata({ ref: 'WorkflowExecutionTerminatedCause' }),
)

export type WorkflowExecutionTerminatedCause = v.InferOutput<
  typeof WorkflowExecutionTerminatedCauseSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.optional(
        v.intersect([
          TerminateReasonSchema,
          v.pipe(v.any(), v.description('The reason provided for the termination.')),
        ]),
      ),
      details: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The details provided for the termination.')),
        ]),
      ),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
      cause: v.optional(
        v.intersect([
          WorkflowExecutionTerminatedCauseSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set, indicates that the workflow execution was automatically terminated, and specifies the cause. This happens if the parent workflow execution times out or is terminated and the child policy is set to terminate child executions.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionTerminated</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionTerminatedEventAttributes' }),
)

export type WorkflowExecutionTerminatedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedCauseSchema = v.pipe(
  v.literal('CHILD_POLICY_APPLIED'),
  v.metadata({ ref: 'WorkflowExecutionCancelRequestedCause' }),
)

export type WorkflowExecutionCancelRequestedCause = v.InferOutput<
  typeof WorkflowExecutionCancelRequestedCauseSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        externalWorkflowExecution: v.intersect([
          WorkflowExecutionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The external workflow execution for which the cancellation was requested.',
            ),
          ),
        ]),
        externalInitiatedEventId: v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
            ),
          ),
        ]),
        cause: v.intersect([
          WorkflowExecutionCancelRequestedCauseSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set, indicates that the request to cancel the workflow execution was automatically generated, and specifies the cause. This happens if the parent workflow execution times out or is terminated, and the child policy is set to cancel child executions.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the details of the <code>WorkflowExecutionCancelRequested</code> event.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionCancelRequestedEventAttributes' }),
)

export type WorkflowExecutionCancelRequestedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const DecisionTaskScheduledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description('The name of the task list in which the decision task was scheduled.'),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> A task priority that, if set, specifies the priority for this decision task. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      startToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The maximum duration for this decision task. The task is considered timed out if it doesn't completed within this duration.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides details about the <code>DecisionTaskScheduled</code> event.'),
  ),
  v.metadata({ ref: 'DecisionTaskScheduledEventAttributes' }),
)

export type DecisionTaskScheduledEventAttributes = v.InferOutput<
  typeof DecisionTaskScheduledEventAttributesSchema
>

export const IdentitySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const DecisionTaskStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      identity: v.optional(
        v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description(
              'Identity of the decider making the request. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
            ),
          ),
        ]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>DecisionTaskStarted</code> event.'),
  ),
  v.metadata({ ref: 'DecisionTaskStartedEventAttributes' }),
)

export type DecisionTaskStartedEventAttributes = v.InferOutput<
  typeof DecisionTaskStartedEventAttributesSchema
>

export const DecisionTaskCompletedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      executionContext: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('User defined context for the workflow execution.')),
        ]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>DecisionTaskCompleted</code> event.'),
  ),
  v.metadata({ ref: 'DecisionTaskCompletedEventAttributes' }),
)

export type DecisionTaskCompletedEventAttributes = v.InferOutput<
  typeof DecisionTaskCompletedEventAttributesSchema
>

export const DecisionTaskTimeoutTypeSchema = v.pipe(
  v.literal('START_TO_CLOSE'),
  v.metadata({ ref: 'DecisionTaskTimeoutType' }),
)

export type DecisionTaskTimeoutType = v.InferOutput<typeof DecisionTaskTimeoutTypeSchema>

export const DecisionTaskTimedOutEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timeoutType: v.intersect([
        DecisionTaskTimeoutTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of timeout that expired before the decision task could be completed.',
          ),
        ),
      ]),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>DecisionTaskTimedOut</code> event.'),
  ),
  v.metadata({ ref: 'DecisionTaskTimedOutEventAttributes' }),
)

export type DecisionTaskTimedOutEventAttributes = v.InferOutput<
  typeof DecisionTaskTimedOutEventAttributesSchema
>

export const ActivityIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ActivityId' }),
)

export type ActivityId = v.InferOutput<typeof ActivityIdSchema>

export const ActivityTaskScheduledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      activityType: v.intersect([
        ActivityTypeSchema,
        v.pipe(v.any(), v.description('The type of the activity task.')),
      ]),
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the activity task.')),
      ]),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the activity task.')),
        ]),
      ),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
            ),
          ),
        ]),
      ),
      scheduleToStartTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum amount of time the activity task can wait to be assigned to a worker.',
            ),
          ),
        ]),
      ),
      scheduleToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(v.any(), v.description('The maximum amount of time for this activity task.')),
        ]),
      ),
      startToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum amount of time a worker may take to process the activity task.',
            ),
          ),
        ]),
      ),
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description('The task list in which the activity task has been scheduled.'),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The priority to assign to the scheduled activity task. If set, this overrides any default priority value that was assigned when the activity type was registered.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      heartbeatTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum time before which the worker processing this task must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or return a result, it is ignored.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of the <code>ActivityTaskScheduled</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskScheduledEventAttributes' }),
)

export type ActivityTaskScheduledEventAttributes = v.InferOutput<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      identity: v.optional(
        v.intersect([
          IdentitySchema,
          v.pipe(
            v.any(),
            v.description(
              'Identity of the worker that was assigned this task. This aids diagnostics when problems arise. The form of this identity is user defined.',
            ),
          ),
        ]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ActivityTaskStarted</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskStartedEventAttributes' }),
)

export type ActivityTaskStartedEventAttributes = v.InferOutput<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      result: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The results of the activity task.')),
        ]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ActivityTaskCompleted</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskCompletedEventAttributes' }),
)

export type ActivityTaskCompletedEventAttributes = v.InferOutput<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.optional(
        v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('The reason provided for the failure.')),
        ]),
      ),
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description('The details of the failure.'))]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ActivityTaskFailed</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskFailedEventAttributes' }),
)

export type ActivityTaskFailedEventAttributes = v.InferOutput<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskTimeoutTypeSchema = v.pipe(
  v.picklist(['START_TO_CLOSE', 'SCHEDULE_TO_START', 'SCHEDULE_TO_CLOSE', 'HEARTBEAT']),
  v.metadata({ ref: 'ActivityTaskTimeoutType' }),
)

export type ActivityTaskTimeoutType = v.InferOutput<typeof ActivityTaskTimeoutTypeSchema>

export const LimitedDataSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'LimitedData' }),
)

export type LimitedData = v.InferOutput<typeof LimitedDataSchema>

export const ActivityTaskTimedOutEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timeoutType: v.intersect([
        ActivityTaskTimeoutTypeSchema,
        v.pipe(v.any(), v.description('The type of the timeout that caused this event.')),
      ]),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      details: v.optional(
        v.intersect([
          LimitedDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the content of the <code>details</code> parameter for the last call made by the activity to <code>RecordActivityTaskHeartbeat</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of the <code>ActivityTaskTimedOut</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskTimedOutEventAttributes' }),
)

export type ActivityTaskTimedOutEventAttributes = v.InferOutput<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const ActivityTaskCanceledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description('Details of the cancellation.'))]),
      ),
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      latestCancelRequestedEventId: v.optional(
        v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set, contains the ID of the last <code>ActivityTaskCancelRequested</code> event recorded for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of the <code>ActivityTaskCanceled</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskCanceledEventAttributes' }),
)

export type ActivityTaskCanceledEventAttributes = v.InferOutput<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the task.')),
      ]),
    }),
    v.description('Provides the details of the <code>ActivityTaskCancelRequested</code> event.'),
  ),
  v.metadata({ ref: 'ActivityTaskCancelRequestedEventAttributes' }),
)

export type ActivityTaskCancelRequestedEventAttributes = v.InferOutput<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const SignalNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SignalName' }),
)

export type SignalName = v.InferOutput<typeof SignalNameSchema>

export const WorkflowExecutionSignaledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      signalName: v.intersect([
        SignalNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the signal received. The decider can use the signal name and inputs to determine how to the process the signal.',
          ),
        ),
      ]),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The inputs provided with the signal. The decider can use the signal name and inputs to determine how to process the signal.',
            ),
          ),
        ]),
      ),
      externalWorkflowExecution: v.optional(
        v.intersect([
          WorkflowExecutionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The workflow execution that sent the signal. This is set only of the signal was sent by another workflow execution.',
            ),
          ),
        ]),
      ),
      externalInitiatedEventId: v.optional(
        v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflow</code> decision to signal this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event. This field is set only if the signal was initiated by another workflow execution.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the details of the <code>WorkflowExecutionSignaled</code> event.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionSignaledEventAttributes' }),
)

export type WorkflowExecutionSignaledEventAttributes = v.InferOutput<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const MarkerNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MarkerName' }),
)

export type MarkerName = v.InferOutput<typeof MarkerNameSchema>

export const MarkerRecordedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      markerName: v.intersect([
        MarkerNameSchema,
        v.pipe(v.any(), v.description('The name of the marker.')),
      ]),
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description('The details of the marker.'))]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarker</code> decision that requested this marker. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>MarkerRecorded</code> event.'),
  ),
  v.metadata({ ref: 'MarkerRecordedEventAttributes' }),
)

export type MarkerRecordedEventAttributes = v.InferOutput<
  typeof MarkerRecordedEventAttributesSchema
>

export const RecordMarkerFailedCauseSchema = v.pipe(
  v.literal('OPERATION_NOT_PERMITTED'),
  v.metadata({ ref: 'RecordMarkerFailedCause' }),
)

export type RecordMarkerFailedCause = v.InferOutput<typeof RecordMarkerFailedCauseSchema>

export const RecordMarkerFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      markerName: v.intersect([
        MarkerNameSchema,
        v.pipe(v.any(), v.description("The marker's name.")),
      ]),
      cause: v.intersect([
        RecordMarkerFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarkerFailed</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>RecordMarkerFailed</code> event.'),
  ),
  v.metadata({ ref: 'RecordMarkerFailedEventAttributes' }),
)

export type RecordMarkerFailedEventAttributes = v.InferOutput<
  typeof RecordMarkerFailedEventAttributesSchema
>

export const TimerIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TimerId' }),
)

export type TimerId = v.InferOutput<typeof TimerIdSchema>

export const TimerStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the timer that was started.')),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
            ),
          ),
        ]),
      ),
      startToFireTimeout: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The duration of time after which the timer fires.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>TimerStarted</code> event.'),
  ),
  v.metadata({ ref: 'TimerStartedEventAttributes' }),
)

export type TimerStartedEventAttributes = v.InferOutput<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the timer that fired.')),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>TimerFired</code> event.'),
  ),
  v.metadata({ ref: 'TimerFiredEventAttributes' }),
)

export type TimerFiredEventAttributes = v.InferOutput<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the timer that was canceled.')),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(' Provides the details of the <code>TimerCanceled</code> event. '),
  ),
  v.metadata({ ref: 'TimerCanceledEventAttributes' }),
)

export type TimerCanceledEventAttributes = v.InferOutput<typeof TimerCanceledEventAttributesSchema>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description('The <code>workflowId</code> of the child workflow execution.'),
        ),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "Data attached to the event that can be used by the decider in subsequent decision tasks. This data isn't sent to the activity.",
            ),
          ),
        ]),
      ),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The inputs provided to the child workflow execution.')),
        ]),
      ),
      executionStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The maximum duration for the child workflow execution. If the workflow execution isn't closed within this duration, it is timed out and force-terminated.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
            ),
          ),
        ]),
      ),
      taskList: v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the task list used for the decision tasks of the child workflow execution.',
          ),
        ),
      ]),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The priority assigned for the decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the cause of events.',
          ),
        ),
      ]),
      childPolicy: v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy to use for the child workflow executions if this execution gets terminated by explicitly calling the <a>TerminateWorkflowExecution</a> action or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
      taskStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum duration allowed for the decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
      tagList: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The list of tags to associated with the child workflow execution.'),
          ),
        ]),
      ),
      lambdaRole: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The IAM role to attach to the child workflow execution.')),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>StartChildWorkflowExecutionInitiated</code> event.',
    ),
  ),
  v.metadata({ ref: 'StartChildWorkflowExecutionInitiatedEventAttributes' }),
)

export type StartChildWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that was started.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ChildWorkflowExecutionStarted</code> event.'),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionStartedEventAttributes' }),
)

export type ChildWorkflowExecutionStartedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that was completed.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      result: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The result of the child workflow execution.')),
        ]),
      ),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>ChildWorkflowExecutionCompleted</code> event.',
    ),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionCompletedEventAttributes' }),
)

export type ChildWorkflowExecutionCompletedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that failed.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      reason: v.optional(
        v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('The reason for the failure (if provided).')),
        ]),
      ),
      details: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The details of the failure (if provided).')),
        ]),
      ),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ChildWorkflowExecutionFailed</code> event.'),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionFailedEventAttributes' }),
)

export type ChildWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that timed out.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      timeoutType: v.intersect([
        WorkflowExecutionTimeoutTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the timeout that caused the child workflow execution to time out.',
          ),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ChildWorkflowExecutionTimedOut</code> event.'),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionTimedOutEventAttributes' }),
)

export type ChildWorkflowExecutionTimedOutEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that was canceled.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      details: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('Details of the cancellation (if provided).')),
        ]),
      ),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provide details of the <code>ChildWorkflowExecutionCanceled</code> event.'),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionCanceledEventAttributes' }),
)

export type ChildWorkflowExecutionCanceledEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The child workflow execution that was terminated.')),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description('The type of the child workflow execution.')),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>ChildWorkflowExecutionTerminated</code> event.',
    ),
  ),
  v.metadata({ ref: 'ChildWorkflowExecutionTerminatedEventAttributes' }),
)

export type ChildWorkflowExecutionTerminatedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description('The <code>workflowId</code> of the external workflow execution.'),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>runId</code> of the external workflow execution to send the signal to.',
            ),
          ),
        ]),
      ),
      signalName: v.intersect([
        SignalNameSchema,
        v.pipe(v.any(), v.description('The name of the signal.')),
      ]),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the signal.')),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Data attached to the event that can be used by the decider in subsequent decision tasks.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>SignalExternalWorkflowExecutionInitiated</code> event.',
    ),
  ),
  v.metadata({ ref: 'SignalExternalWorkflowExecutionInitiatedEventAttributes' }),
)

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(
          v.any(),
          v.description('The external workflow execution that the signal was delivered to.'),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>ExternalWorkflowExecutionSignaled</code> event.',
    ),
  ),
  v.metadata({ ref: 'ExternalWorkflowExecutionSignaledEventAttributes' }),
)

export type ExternalWorkflowExecutionSignaledEventAttributes = v.InferOutput<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist([
    'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
    'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ]),
  v.metadata({ ref: 'SignalExternalWorkflowExecutionFailedCause' }),
)

export type SignalExternalWorkflowExecutionFailedCause = v.InferOutput<
  typeof SignalExternalWorkflowExecutionFailedCauseSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>workflowId</code> of the external workflow execution that the signal was being delivered to.',
          ),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>runId</code> of the external workflow execution that the signal was being delivered to.',
            ),
          ),
        ]),
      ),
      cause: v.intersect([
        SignalExternalWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>SignalExternalWorkflowExecutionFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'SignalExternalWorkflowExecutionFailedEventAttributes' }),
)

export type SignalExternalWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external workflow execution to which the cancellation request was delivered.',
          ),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>ExternalWorkflowExecutionCancelRequested</code> event.',
    ),
  ),
  v.metadata({ ref: 'ExternalWorkflowExecutionCancelRequestedEventAttributes' }),
)

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = v.InferOutput<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>workflowId</code> of the external workflow execution to be canceled.',
          ),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>runId</code> of the external workflow execution to be canceled.',
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event.',
    ),
  ),
  v.metadata({ ref: 'RequestCancelExternalWorkflowExecutionInitiatedEventAttributes' }),
)

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist([
    'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION',
    'REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ]),
  v.metadata({ ref: 'RequestCancelExternalWorkflowExecutionFailedCause' }),
)

export type RequestCancelExternalWorkflowExecutionFailedCause = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionFailedCauseSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>workflowId</code> of the external workflow to which the cancel request was to be delivered.',
          ),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The <code>runId</code> of the external workflow execution.'),
          ),
        ]),
      ),
      cause: v.intersect([
        RequestCancelExternalWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'RequestCancelExternalWorkflowExecutionFailedEventAttributes' }),
)

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ScheduleActivityTaskFailedCauseSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ScheduleActivityTaskFailedCause' }),
)

export type ScheduleActivityTaskFailedCause = v.InferOutput<
  typeof ScheduleActivityTaskFailedCauseSchema
>

export const ScheduleActivityTaskFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      activityType: v.intersect([
        ActivityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activity type provided in the <code>ScheduleActivityTask</code> decision that failed.',
          ),
        ),
      ]),
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activityId provided in the <code>ScheduleActivityTask</code> decision that failed.',
          ),
        ),
      ]),
      cause: v.intersect([
        ScheduleActivityTaskFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>ScheduleActivityTaskFailed</code> event.'),
  ),
  v.metadata({ ref: 'ScheduleActivityTaskFailedEventAttributes' }),
)

export type ScheduleActivityTaskFailedEventAttributes = v.InferOutput<
  typeof ScheduleActivityTaskFailedEventAttributesSchema
>

export const RequestCancelActivityTaskFailedCauseSchema = v.pipe(
  v.picklist(['ACTIVITY_ID_UNKNOWN', 'OPERATION_NOT_PERMITTED']),
  v.metadata({ ref: 'RequestCancelActivityTaskFailedCause' }),
)

export type RequestCancelActivityTaskFailedCause = v.InferOutput<
  typeof RequestCancelActivityTaskFailedCauseSchema
>

export const RequestCancelActivityTaskFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activityId provided in the <code>RequestCancelActivityTask</code> decision that failed.',
          ),
        ),
      ]),
      cause: v.intersect([
        RequestCancelActivityTaskFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides the details of the <code>RequestCancelActivityTaskFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'RequestCancelActivityTaskFailedEventAttributes' }),
)

export type RequestCancelActivityTaskFailedEventAttributes = v.InferOutput<
  typeof RequestCancelActivityTaskFailedEventAttributesSchema
>

export const StartTimerFailedCauseSchema = v.pipe(
  v.picklist([
    'TIMER_ID_ALREADY_IN_USE',
    'OPEN_TIMERS_LIMIT_EXCEEDED',
    'TIMER_CREATION_RATE_EXCEEDED',
    'OPERATION_NOT_PERMITTED',
  ]),
  v.metadata({ ref: 'StartTimerFailedCause' }),
)

export type StartTimerFailedCause = v.InferOutput<typeof StartTimerFailedCauseSchema>

export const StartTimerFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timerId provided in the <code>StartTimer</code> decision that failed.',
          ),
        ),
      ]),
      cause: v.intersect([
        StartTimerFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>StartTimerFailed</code> event.'),
  ),
  v.metadata({ ref: 'StartTimerFailedEventAttributes' }),
)

export type StartTimerFailedEventAttributes = v.InferOutput<
  typeof StartTimerFailedEventAttributesSchema
>

export const CancelTimerFailedCauseSchema = v.pipe(
  v.picklist(['TIMER_ID_UNKNOWN', 'OPERATION_NOT_PERMITTED']),
  v.metadata({ ref: 'CancelTimerFailedCause' }),
)

export type CancelTimerFailedCause = v.InferOutput<typeof CancelTimerFailedCauseSchema>

export const CancelTimerFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timerId provided in the <code>CancelTimer</code> decision that failed.',
          ),
        ),
      ]),
      cause: v.intersect([
        CancelTimerFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description('Provides the details of the <code>CancelTimerFailed</code> event.'),
  ),
  v.metadata({ ref: 'CancelTimerFailedEventAttributes' }),
)

export type CancelTimerFailedEventAttributes = v.InferOutput<
  typeof CancelTimerFailedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedCauseSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'StartChildWorkflowExecutionFailedCause' }),
)

export type StartChildWorkflowExecutionFailedCause = v.InferOutput<
  typeof StartChildWorkflowExecutionFailedCauseSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The workflow type provided in the <code>StartChildWorkflowExecution</code> <a>Decision</a> that failed.',
          ),
        ),
      ]),
      cause: v.intersect([
        StartChildWorkflowExecutionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>When <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision fails because it lacks sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html"> Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description('The <code>workflowId</code> of the child workflow execution.'),
        ),
      ]),
      initiatedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When the <code>cause</code> is <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is the ID of the <code>StartChildWorkflowExecutionInitiated</code> event that corresponds to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start the workflow execution. You can use this information to diagnose problems by tracing back the chain of events leading up to this event.</p> <p>When the <code>cause</code> isn't <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is set to <code>0</code> because the <code>StartChildWorkflowExecutionInitiated</code> event doesn't exist.</p>",
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events.',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides the details of the <code>StartChildWorkflowExecutionFailed</code> event.',
    ),
  ),
  v.metadata({ ref: 'StartChildWorkflowExecutionFailedEventAttributes' }),
)

export type StartChildWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const FunctionIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'FunctionId' }),
)

export type FunctionId = v.InferOutput<typeof FunctionIdSchema>

export const FunctionNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'FunctionName' }),
)

export type FunctionName = v.InferOutput<typeof FunctionNameSchema>

export const FunctionInputSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32768)),
  v.metadata({ ref: 'FunctionInput' }),
)

export type FunctionInput = v.InferOutput<typeof FunctionInputSchema>

export const LambdaFunctionScheduledEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        FunctionIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the Lambda task.')),
      ]),
      name: v.intersect([
        FunctionNameSchema,
        v.pipe(v.any(), v.description('The name of the Lambda function.')),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "Data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
            ),
          ),
        ]),
      ),
      input: v.optional(
        v.intersect([
          FunctionInputSchema,
          v.pipe(v.any(), v.description('The input provided to the Lambda task.')),
        ]),
      ),
      startToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum amount of time a worker can take to process the Lambda task.',
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this activity task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionScheduledEventAttributes' }),
)

export type LambdaFunctionScheduledEventAttributes = v.InferOutput<
  typeof LambdaFunctionScheduledEventAttributesSchema
>

export const LambdaFunctionStartedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionStartedEventAttributes' }),
)

export type LambdaFunctionStartedEventAttributes = v.InferOutput<
  typeof LambdaFunctionStartedEventAttributesSchema
>

export const LambdaFunctionCompletedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this Lambda task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      result: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The results of the Lambda task.')),
        ]),
      ),
    }),
    v.description(
      "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionCompletedEventAttributes' }),
)

export type LambdaFunctionCompletedEventAttributes = v.InferOutput<
  typeof LambdaFunctionCompletedEventAttributesSchema
>

export const LambdaFunctionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      reason: v.optional(
        v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('The reason provided for the failure.')),
        ]),
      ),
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description('The details of the failure.'))]),
      ),
    }),
    v.description(
      "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionFailedEventAttributes' }),
)

export type LambdaFunctionFailedEventAttributes = v.InferOutput<
  typeof LambdaFunctionFailedEventAttributesSchema
>

export const LambdaFunctionTimeoutTypeSchema = v.pipe(
  v.literal('START_TO_CLOSE'),
  v.metadata({ ref: 'LambdaFunctionTimeoutType' }),
)

export type LambdaFunctionTimeoutType = v.InferOutput<typeof LambdaFunctionTimeoutTypeSchema>

export const LambdaFunctionTimedOutEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      scheduledEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event that was recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
      timeoutType: v.optional(
        v.intersect([
          LambdaFunctionTimeoutTypeSchema,
          v.pipe(v.any(), v.description('The type of the timeout that caused this event.')),
        ]),
      ),
    }),
    v.description('Provides details of the <code>LambdaFunctionTimedOut</code> event.'),
  ),
  v.metadata({ ref: 'LambdaFunctionTimedOutEventAttributes' }),
)

export type LambdaFunctionTimedOutEventAttributes = v.InferOutput<
  typeof LambdaFunctionTimedOutEventAttributesSchema
>

export const ScheduleLambdaFunctionFailedCauseSchema = v.pipe(
  v.picklist([
    'ID_ALREADY_IN_USE',
    'OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED',
    'LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED',
    'LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION',
  ]),
  v.metadata({ ref: 'ScheduleLambdaFunctionFailedCause' }),
)

export type ScheduleLambdaFunctionFailedCause = v.InferOutput<
  typeof ScheduleLambdaFunctionFailedCauseSchema
>

export const ScheduleLambdaFunctionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        FunctionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID provided in the <code>ScheduleLambdaFunction</code> decision that failed. ',
          ),
        ),
      ]),
      name: v.intersect([
        FunctionNameSchema,
        v.pipe(v.any(), v.description('The name of the Lambda function.')),
      ]),
      cause: v.intersect([
        ScheduleLambdaFunctionFailedCauseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      decisionTaskCompletedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this Lambda task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
          ),
        ),
      ]),
    }),
    v.description(
      "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'ScheduleLambdaFunctionFailedEventAttributes' }),
)

export type ScheduleLambdaFunctionFailedEventAttributes = v.InferOutput<
  typeof ScheduleLambdaFunctionFailedEventAttributesSchema
>

export const StartLambdaFunctionFailedCauseSchema = v.pipe(
  v.literal('ASSUME_ROLE_FAILED'),
  v.metadata({ ref: 'StartLambdaFunctionFailedCause' }),
)

export type StartLambdaFunctionFailedCause = v.InferOutput<
  typeof StartLambdaFunctionFailedCauseSchema
>

export const CauseMessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1728)),
  v.metadata({ ref: 'CauseMessage' }),
)

export type CauseMessage = v.InferOutput<typeof CauseMessageSchema>

export const StartLambdaFunctionFailedEventAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scheduledEventId: v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
            ),
          ),
        ]),
        cause: v.intersect([
          StartLambdaFunctionFailedCauseSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because the IAM role attached to the execution lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">Lambda Tasks</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
            ),
          ),
        ]),
        message: v.intersect([
          CauseMessageSchema,
          v.pipe(
            v.any(),
            v.description('A description that can help diagnose the cause of the fault.'),
          ),
        ]),
      }),
    ),
    v.description(
      "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
  v.metadata({ ref: 'StartLambdaFunctionFailedEventAttributes' }),
)

export type StartLambdaFunctionFailedEventAttributes = v.InferOutput<
  typeof StartLambdaFunctionFailedEventAttributesSchema
>

export const HistoryEventSchema = v.pipe(
  v.pipe(
    v.object({
      eventTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the event occurred.')),
      ]),
      eventType: v.intersect([
        EventTypeSchema,
        v.pipe(v.any(), v.description('The type of the history event.')),
      ]),
      eventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system generated ID of the event. This ID uniquely identifies the event with in the workflow execution history.',
          ),
        ),
      ]),
      workflowExecutionStartedEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionCompletedEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionCompletedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      completeWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          CompleteWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>CompleteWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      failWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          FailWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>FailWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionTimedOutEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionTimedOutEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionCanceledEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionCanceledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      cancelWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          CancelWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>CancelWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionContinuedAsNewEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionContinuedAsNewEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionContinuedAsNew</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      continueAsNewWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          ContinueAsNewWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ContinueAsNewWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionTerminatedEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionTerminatedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionCancelRequestedEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionCancelRequestedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      decisionTaskScheduledEventAttributes: v.optional(
        v.intersect([
          DecisionTaskScheduledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>DecisionTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      decisionTaskStartedEventAttributes: v.optional(
        v.intersect([
          DecisionTaskStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>DecisionTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      decisionTaskCompletedEventAttributes: v.optional(
        v.intersect([
          DecisionTaskCompletedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>DecisionTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      decisionTaskTimedOutEventAttributes: v.optional(
        v.intersect([
          DecisionTaskTimedOutEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>DecisionTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskScheduledEventAttributes: v.optional(
        v.intersect([
          ActivityTaskScheduledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskStartedEventAttributes: v.optional(
        v.intersect([
          ActivityTaskStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskCompletedEventAttributes: v.optional(
        v.intersect([
          ActivityTaskCompletedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskFailedEventAttributes: v.optional(
        v.intersect([
          ActivityTaskFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskTimedOutEventAttributes: v.optional(
        v.intersect([
          ActivityTaskTimedOutEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskCanceledEventAttributes: v.optional(
        v.intersect([
          ActivityTaskCanceledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      activityTaskCancelRequestedEventAttributes: v.optional(
        v.intersect([
          ActivityTaskCancelRequestedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ActivityTaskcancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      workflowExecutionSignaledEventAttributes: v.optional(
        v.intersect([
          WorkflowExecutionSignaledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>WorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      markerRecordedEventAttributes: v.optional(
        v.intersect([
          MarkerRecordedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>MarkerRecorded</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      recordMarkerFailedEventAttributes: v.optional(
        v.intersect([
          RecordMarkerFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>DecisionTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      timerStartedEventAttributes: v.optional(
        v.intersect([
          TimerStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>TimerStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      timerFiredEventAttributes: v.optional(
        v.intersect([
          TimerFiredEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>TimerFired</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      timerCanceledEventAttributes: v.optional(
        v.intersect([
          TimerCanceledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>TimerCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      startChildWorkflowExecutionInitiatedEventAttributes: v.optional(
        v.intersect([
          StartChildWorkflowExecutionInitiatedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>StartChildWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionStartedEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionCompletedEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionCompletedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionTimedOutEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionTimedOutEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionCanceledEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionCanceledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      childWorkflowExecutionTerminatedEventAttributes: v.optional(
        v.intersect([
          ChildWorkflowExecutionTerminatedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ChildWorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      signalExternalWorkflowExecutionInitiatedEventAttributes: v.optional(
        v.intersect([
          SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>SignalExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      externalWorkflowExecutionSignaledEventAttributes: v.optional(
        v.intersect([
          ExternalWorkflowExecutionSignaledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ExternalWorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      signalExternalWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          SignalExternalWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>SignalExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      externalWorkflowExecutionCancelRequestedEventAttributes: v.optional(
        v.intersect([
          ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ExternalWorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types. ",
            ),
          ),
        ]),
      ),
      requestCancelExternalWorkflowExecutionInitiatedEventAttributes: v.optional(
        v.intersect([
          RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>RequestCancelExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      requestCancelExternalWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>RequestCancelExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      scheduleActivityTaskFailedEventAttributes: v.optional(
        v.intersect([
          ScheduleActivityTaskFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>ScheduleActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      requestCancelActivityTaskFailedEventAttributes: v.optional(
        v.intersect([
          RequestCancelActivityTaskFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>RequestCancelActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      startTimerFailedEventAttributes: v.optional(
        v.intersect([
          StartTimerFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>StartTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      cancelTimerFailedEventAttributes: v.optional(
        v.intersect([
          CancelTimerFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>CancelTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      startChildWorkflowExecutionFailedEventAttributes: v.optional(
        v.intersect([
          StartChildWorkflowExecutionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the event is of type <code>StartChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      lambdaFunctionScheduledEventAttributes: v.optional(
        v.intersect([
          LambdaFunctionScheduledEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      lambdaFunctionStartedEventAttributes: v.optional(
        v.intersect([
          LambdaFunctionStartedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      lambdaFunctionCompletedEventAttributes: v.optional(
        v.intersect([
          LambdaFunctionCompletedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      lambdaFunctionFailedEventAttributes: v.optional(
        v.intersect([
          LambdaFunctionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      lambdaFunctionTimedOutEventAttributes: v.optional(
        v.intersect([
          LambdaFunctionTimedOutEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>LambdaFunctionTimedOut</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      scheduleLambdaFunctionFailedEventAttributes: v.optional(
        v.intersect([
          ScheduleLambdaFunctionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
      startLambdaFunctionFailedEventAttributes: v.optional(
        v.intersect([
          StartLambdaFunctionFailedEventAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Event within a workflow execution. A history event can be one of these types:</p> <ul> <li> <p> <code>ActivityTaskCancelRequested</code> – A <code>RequestCancelActivityTask</code> decision was received by the system.</p> </li> <li> <p> <code>ActivityTaskCanceled</code> – The activity task was successfully canceled.</p> </li> <li> <p> <code>ActivityTaskCompleted</code> – An activity worker successfully completed an activity task by calling <a>RespondActivityTaskCompleted</a>.</p> </li> <li> <p> <code>ActivityTaskFailed</code> – An activity worker failed an activity task by calling <a>RespondActivityTaskFailed</a>.</p> </li> <li> <p> <code>ActivityTaskScheduled</code> – An activity task was scheduled for execution.</p> </li> <li> <p> <code>ActivityTaskStarted</code> – The scheduled activity task was dispatched to a worker.</p> </li> <li> <p> <code>ActivityTaskTimedOut</code> – The activity task timed out.</p> </li> <li> <p> <code>CancelTimerFailed</code> – Failed to process CancelTimer decision. This happens when the decision isn't configured properly, for example no timer exists with the specified timer Id.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A request to cancel a workflow execution failed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCanceled</code> – A child workflow execution, started by this workflow execution, was canceled and closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCompleted</code> – A child workflow execution, started by this workflow execution, completed successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionFailed</code> – A child workflow execution, started by this workflow execution, failed to complete successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionStarted</code> – A child workflow execution was successfully started.</p> </li> <li> <p> <code>ChildWorkflowExecutionTerminated</code> – A child workflow execution, started by this workflow execution, was terminated.</p> </li> <li> <p> <code>ChildWorkflowExecutionTimedOut</code> – A child workflow execution, started by this workflow execution, timed out and was closed.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – The workflow execution failed to complete.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – The workflow execution failed to complete after being continued as a new workflow execution.</p> </li> <li> <p> <code>DecisionTaskCompleted</code> – The decider successfully completed a decision task by calling <a>RespondDecisionTaskCompleted</a>.</p> </li> <li> <p> <code>DecisionTaskScheduled</code> – A decision task was scheduled for the workflow execution.</p> </li> <li> <p> <code>DecisionTaskStarted</code> – The decision task was dispatched to a decider.</p> </li> <li> <p> <code>DecisionTaskTimedOut</code> – The decision task timed out.</p> </li> <li> <p> <code>ExternalWorkflowExecutionCancelRequested</code> – Request to cancel an external workflow execution was successfully delivered to the target execution.</p> </li> <li> <p> <code>ExternalWorkflowExecutionSignaled</code> – A signal, requested by this workflow execution, was successfully delivered to the target external workflow execution.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A request to mark a workflow execution as failed, itself failed.</p> </li> <li> <p> <code>MarkerRecorded</code> – A marker was recorded in the workflow history as the result of a <code>RecordMarker</code> decision.</p> </li> <li> <p> <code>RecordMarkerFailed</code> – A <code>RecordMarker</code> decision was returned as failed.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – Failed to process RequestCancelActivityTask decision. This happens when the decision isn't configured properly.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – Request to cancel an external workflow execution failed.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionInitiated</code> – A request was made to request the cancellation of an external workflow execution.</p> </li> <li> <p> <code>ScheduleActivityTaskFailed</code> – Failed to process ScheduleActivityTask decision. This happens when the decision isn't configured properly, for example the activity type specified isn't registered.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – The request to signal an external workflow execution failed.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionInitiated</code> – A request to signal an external workflow was made.</p> </li> <li> <p> <code>StartActivityTaskFailed</code> – A scheduled activity task failed to start.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – Failed to process StartChildWorkflowExecution decision. This happens when the decision isn't configured properly, for example the workflow type specified isn't registered.</p> </li> <li> <p> <code>StartChildWorkflowExecutionInitiated</code> – A request was made to start a child workflow execution.</p> </li> <li> <p> <code>StartTimerFailed</code> – Failed to process StartTimer decision. This happens when the decision isn't configured properly, for example a timer already exists with the specified timer Id.</p> </li> <li> <p> <code>TimerCanceled</code> – A timer, previously started for this workflow execution, was successfully canceled.</p> </li> <li> <p> <code>TimerFired</code> – A timer, previously started for this workflow execution, fired.</p> </li> <li> <p> <code>TimerStarted</code> – A timer was started for the workflow execution due to a <code>StartTimer</code> decision.</p> </li> <li> <p> <code>WorkflowExecutionCancelRequested</code> – A request to cancel this workflow execution was made.</p> </li> <li> <p> <code>WorkflowExecutionCanceled</code> – The workflow execution was successfully canceled and closed.</p> </li> <li> <p> <code>WorkflowExecutionCompleted</code> – The workflow execution was closed due to successful completion.</p> </li> <li> <p> <code>WorkflowExecutionContinuedAsNew</code> – The workflow execution was closed and a new execution of the same type was created with the same workflowId.</p> </li> <li> <p> <code>WorkflowExecutionFailed</code> – The workflow execution closed due to a failure.</p> </li> <li> <p> <code>WorkflowExecutionSignaled</code> – An external signal was received for the workflow execution.</p> </li> <li> <p> <code>WorkflowExecutionStarted</code> – The workflow execution was started.</p> </li> <li> <p> <code>WorkflowExecutionTerminated</code> – The workflow execution was terminated.</p> </li> <li> <p> <code>WorkflowExecutionTimedOut</code> – The workflow execution was closed because a time out was exceeded.</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'HistoryEvent' }),
)

export type HistoryEvent = v.InferOutput<typeof HistoryEventSchema>

export const HistoryEventListSchema = v.pipe(
  v.array(HistoryEventSchema),
  v.metadata({ ref: 'HistoryEventList' }),
)

export type HistoryEventList = v.InferOutput<typeof HistoryEventListSchema>

export const PageTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PageToken' }),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const HistorySchema = v.pipe(
  v.pipe(
    v.object({
      events: v.intersect([
        HistoryEventListSchema,
        v.pipe(v.any(), v.description('The list of history events.')),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Paginated representation of a workflow history for a workflow execution. This is the up to date, complete and authoritative record of the events related to all tasks and events in the life of the workflow execution.',
    ),
  ),
  v.metadata({ ref: 'History' }),
)

export type History = v.InferOutput<typeof HistorySchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const ReverseOrderSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ReverseOrder' }))

export type ReverseOrder = v.InferOutput<typeof ReverseOrderSchema>

export const GetWorkflowExecutionHistoryInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain containing the workflow execution.')),
    ]),
    execution: v.intersect([
      WorkflowExecutionSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the workflow execution for which to return the history.'),
      ),
    ]),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetWorkflowExecutionHistoryInput' }),
)

export type GetWorkflowExecutionHistoryInput = v.InferOutput<
  typeof GetWorkflowExecutionHistoryInputSchema
>

export const ActivityTypeInfoListSchema = v.pipe(
  v.array(ActivityTypeInfoSchema),
  v.metadata({ ref: 'ActivityTypeInfoList' }),
)

export type ActivityTypeInfoList = v.InferOutput<typeof ActivityTypeInfoListSchema>

export const ActivityTypeInfosSchema = v.pipe(
  v.pipe(
    v.object({
      typeInfos: v.intersect([
        ActivityTypeInfoListSchema,
        v.pipe(v.any(), v.description('List of activity type information.')),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains a paginated list of activity type information structures.'),
  ),
  v.metadata({ ref: 'ActivityTypeInfos' }),
)

export type ActivityTypeInfos = v.InferOutput<typeof ActivityTypeInfosSchema>

export const ListActivityTypesInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the activity types have been registered.'),
      ),
    ]),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('If specified, only lists the activity types that have this name.'),
        ),
      ]),
    ),
    registrationStatus: v.intersect([
      RegistrationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the registration status of the activity types to list.'),
      ),
    ]),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListActivityTypesInput' }),
)

export type ListActivityTypesInput = v.InferOutput<typeof ListActivityTypesInputSchema>

export const WorkflowExecutionInfoListSchema = v.pipe(
  v.array(WorkflowExecutionInfoSchema),
  v.metadata({ ref: 'WorkflowExecutionInfoList' }),
)

export type WorkflowExecutionInfoList = v.InferOutput<typeof WorkflowExecutionInfoListSchema>

export const WorkflowExecutionInfosSchema = v.pipe(
  v.pipe(
    v.object({
      executionInfos: v.intersect([
        WorkflowExecutionInfoListSchema,
        v.pipe(v.any(), v.description('The list of workflow information structures.')),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains a paginated list of information about workflow executions.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionInfos' }),
)

export type WorkflowExecutionInfos = v.InferOutput<typeof WorkflowExecutionInfosSchema>

export const ListClosedWorkflowExecutionsInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that contains the workflow executions to list.'),
      ),
    ]),
    startTimeFilter: v.optional(
      v.intersect([
        ExecutionTimeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, the workflow executions are included in the returned results based on whether their start times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their start times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
          ),
        ),
      ]),
    ),
    closeTimeFilter: v.optional(
      v.intersect([
        ExecutionTimeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, the workflow executions are included in the returned results based on whether their close times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their close times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
          ),
        ),
      ]),
    ),
    executionFilter: v.optional(
      v.intersect([
        WorkflowExecutionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    closeStatusFilter: v.optional(
      v.intersect([
        CloseStatusFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions that match this <i>close status</i> are listed. For example, if TERMINATED is specified, then only TERMINATED workflow executions are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    typeFilter: v.optional(
      v.intersect([
        WorkflowTypeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    tagFilter: v.optional(
      v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start or the close time of the executions.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListClosedWorkflowExecutionsInput' }),
)

export type ListClosedWorkflowExecutionsInput = v.InferOutput<
  typeof ListClosedWorkflowExecutionsInputSchema
>

export const DomainInfoListSchema = v.pipe(
  v.array(DomainInfoSchema),
  v.metadata({ ref: 'DomainInfoList' }),
)

export type DomainInfoList = v.InferOutput<typeof DomainInfoListSchema>

export const DomainInfosSchema = v.pipe(
  v.pipe(
    v.object({
      domainInfos: v.intersect([
        DomainInfoListSchema,
        v.pipe(v.any(), v.description('A list of DomainInfo structures.')),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains a paginated collection of DomainInfo structures.'),
  ),
  v.metadata({ ref: 'DomainInfos' }),
)

export type DomainInfos = v.InferOutput<typeof DomainInfosSchema>

export const ListDomainsInputSchema = v.pipe(
  v.object({
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    registrationStatus: v.intersect([
      RegistrationStatusSchema,
      v.pipe(v.any(), v.description('Specifies the registration status of the domains to list.')),
    ]),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDomainsInput' }),
)

export type ListDomainsInput = v.InferOutput<typeof ListDomainsInputSchema>

export const ListOpenWorkflowExecutionsInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that contains the workflow executions to list.'),
      ),
    ]),
    startTimeFilter: v.intersect([
      ExecutionTimeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
        ),
      ),
    ]),
    typeFilter: v.optional(
      v.intersect([
        WorkflowTypeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    tagFilter: v.optional(
      v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
          ),
        ),
      ]),
    ),
    executionFilter: v.optional(
      v.intersect([
        WorkflowExecutionFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListOpenWorkflowExecutionsInput' }),
)

export type ListOpenWorkflowExecutionsInput = v.InferOutput<
  typeof ListOpenWorkflowExecutionsInputSchema
>

export const ResourceTagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ResourceTagKey' }),
)

export type ResourceTagKey = v.InferOutput<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ResourceTagValue' }),
)

export type ResourceTagValue = v.InferOutput<typeof ResourceTagValueSchema>

export const ResourceTagSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.intersect([ResourceTagKeySchema, v.pipe(v.any(), v.description('The key of a tag.'))]),
      value: v.optional(
        v.intersect([
          ResourceTagValueSchema,
          v.pipe(v.any(), v.description('The value of a tag.')),
        ]),
      ),
    }),
    v.description(
      '<p>Tags are key-value pairs that can be associated with Amazon SWF state machines and activities.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'ResourceTag' }),
)

export type ResourceTag = v.InferOutput<typeof ResourceTagSchema>

export const ResourceTagListSchema = v.pipe(
  v.array(ResourceTagSchema),
  v.metadata({ ref: 'ResourceTagList' }),
)

export type ResourceTagList = v.InferOutput<typeof ResourceTagListSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        ResourceTagListSchema,
        v.pipe(v.any(), v.description('An array of tags associated with the domain.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the Amazon SWF domain.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const LimitExceededFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'LimitExceededFault' }))

export type LimitExceededFault = v.InferOutput<typeof LimitExceededFaultSchema>

export const WorkflowTypeInfoListSchema = v.pipe(
  v.array(WorkflowTypeInfoSchema),
  v.metadata({ ref: 'WorkflowTypeInfoList' }),
)

export type WorkflowTypeInfoList = v.InferOutput<typeof WorkflowTypeInfoListSchema>

export const WorkflowTypeInfosSchema = v.pipe(
  v.pipe(
    v.object({
      typeInfos: v.intersect([
        WorkflowTypeInfoListSchema,
        v.pipe(v.any(), v.description('The list of workflow type information.')),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains a paginated list of information structures about workflow types.'),
  ),
  v.metadata({ ref: 'WorkflowTypeInfos' }),
)

export type WorkflowTypeInfos = v.InferOutput<typeof WorkflowTypeInfosSchema>

export const ListWorkflowTypesInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the workflow types have been registered.'),
      ),
    ]),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('If specified, lists the workflow type with this name.')),
      ]),
    ),
    registrationStatus: v.intersect([
      RegistrationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the registration status of the workflow types to list.'),
      ),
    ]),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListWorkflowTypesInput' }),
)

export type ListWorkflowTypesInput = v.InferOutput<typeof ListWorkflowTypesInputSchema>

export const TaskTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'TaskToken' }),
)

export type TaskToken = v.InferOutput<typeof TaskTokenSchema>

export const ActivityTaskSchema = v.pipe(
  v.pipe(
    v.object({
      taskToken: v.intersect([
        TaskTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
          ),
        ),
      ]),
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the task.')),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>ActivityTaskStarted</code> event recorded in the history.',
          ),
        ),
      ]),
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(v.any(), v.description('The workflow execution that started this activity task.')),
      ]),
      activityType: v.intersect([
        ActivityTypeSchema,
        v.pipe(v.any(), v.description('The type of this activity task.')),
      ]),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The inputs provided when the activity task was scheduled. The form of the input is user defined and should be meaningful to the activity implementation.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Unit of work sent to an activity worker.'),
  ),
  v.metadata({ ref: 'ActivityTask' }),
)

export type ActivityTask = v.InferOutput<typeof ActivityTaskSchema>

export const PollForActivityTaskInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that contains the task lists being polled.'),
      ),
    ]),
    taskList: v.intersect([
      TaskListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the task list to poll for activity tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    identity: v.optional(
      v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Identity of the worker making the request, recorded in the <code>ActivityTaskStarted</code> event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PollForActivityTaskInput' }),
)

export type PollForActivityTaskInput = v.InferOutput<typeof PollForActivityTaskInputSchema>

export const DecisionTaskSchema = v.pipe(
  v.pipe(
    v.object({
      taskToken: v.intersect([
        TaskTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
          ),
        ),
      ]),
      startedEventId: v.intersect([
        EventIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>DecisionTaskStarted</code> event recorded in the history.',
          ),
        ),
      ]),
      workflowExecution: v.intersect([
        WorkflowExecutionSchema,
        v.pipe(
          v.any(),
          v.description('The workflow execution for which this decision task was created.'),
        ),
      ]),
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the workflow execution for which this decision task was created.',
          ),
        ),
      ]),
      events: v.intersect([
        HistoryEventListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A paginated list of history events of the workflow execution. The decider uses this during the processing of the decision task.',
          ),
        ),
      ]),
      nextPageToken: v.optional(
        v.intersect([
          PageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
            ),
          ),
        ]),
      ),
      previousStartedEventId: v.optional(
        v.intersect([
          EventIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the DecisionTaskStarted event of the previous decision task of this workflow execution that was processed by the decider. This can be used to determine the events in the history new since the last decision task received by the decider.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A structure that represents a decision task. Decision tasks are sent to deciders in order for them to make decisions.',
    ),
  ),
  v.metadata({ ref: 'DecisionTask' }),
)

export type DecisionTask = v.InferOutput<typeof DecisionTaskSchema>

export const PollForDecisionTaskInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain containing the task lists to poll.')),
    ]),
    taskList: v.intersect([
      TaskListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the task list to poll for decision tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    identity: v.optional(
      v.intersect([
        IdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Identity of the decider making the request, which is recorded in the DecisionTaskStarted event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
          ),
        ),
      ]),
    ),
    nextPageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p> <note> <p>The <code>nextPageToken</code> returned by this action cannot be used with <a>GetWorkflowExecutionHistory</a> to get the next page. You must call <a>PollForDecisionTask</a> again (with the <code>nextPageToken</code>) to retrieve the next page of history records. Calling <a>PollForDecisionTask</a> with a <code>nextPageToken</code> doesn\'t return a new decision task.</p> </note>',
          ),
        ),
      ]),
    ),
    maximumPageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. </p> <p>This is an upper limit only; the actual number of results returned per call may be fewer than the specified maximum.</p>',
          ),
        ),
      ]),
    ),
    reverseOrder: v.optional(
      v.intersect([
        ReverseOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimestamp</code> of the events.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PollForDecisionTaskInput' }),
)

export type PollForDecisionTaskInput = v.InferOutput<typeof PollForDecisionTaskInputSchema>

export const ActivityTaskStatusSchema = v.pipe(
  v.pipe(
    v.object({
      cancelRequested: v.intersect([
        CanceledSchema,
        v.pipe(
          v.any(),
          v.description('Set to <code>true</code> if cancellation of the task is requested.'),
        ),
      ]),
    }),
    v.description('Status information about an activity task.'),
  ),
  v.metadata({ ref: 'ActivityTaskStatus' }),
)

export type ActivityTaskStatus = v.InferOutput<typeof ActivityTaskStatusSchema>

export const RecordActivityTaskHeartbeatInputSchema = v.pipe(
  v.object({
    taskToken: v.intersect([
      TaskTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results. </p> </important>',
        ),
      ),
    ]),
    details: v.optional(
      v.intersect([
        LimitedDataSchema,
        v.pipe(
          v.any(),
          v.description('If specified, contains details about the progress of the task.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RecordActivityTaskHeartbeatInput' }),
)

export type RecordActivityTaskHeartbeatInput = v.InferOutput<
  typeof RecordActivityTaskHeartbeatInputSchema
>

export const RegisterActivityTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which this activity is to be registered.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the activity type within the domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version of the activity type.</p> <note> <p>The activity type consists of the name and version, the combination of which must be unique within the domain.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A textual description of the activity type.')),
      ]),
    ),
    defaultTaskStartToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum duration that a worker can take to process tasks of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
    ),
    defaultTaskHeartbeatTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
    ),
    defaultTaskList: v.optional(
      v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            "If set, specifies the default task list to use for scheduling tasks of this activity type. This default task list is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
          ),
        ),
      ]),
    ),
    defaultTaskPriority: v.optional(
      v.intersect([
        TaskPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default task priority to assign to the activity type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>in the <i>Amazon SWF Developer Guide</i>.</i>.</p>',
          ),
        ),
      ]),
    ),
    defaultTaskScheduleToStartTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum duration that a task of this activity type can wait before being assigned to a worker. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
    ),
    defaultTaskScheduleToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum duration for a task of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterActivityTypeInput' }),
)

export type RegisterActivityTypeInput = v.InferOutput<typeof RegisterActivityTypeInputSchema>

export const TypeAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TypeAlreadyExistsFault' }),
)

export type TypeAlreadyExistsFault = v.InferOutput<typeof TypeAlreadyExistsFaultSchema>

export const RegisterDomainInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Name of the domain to register. The name must be unique in the region that the domain is registered in.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A text description of the domain.')),
      ]),
    ),
    workflowExecutionRetentionPeriodInDays: v.intersect([
      DurationInDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The duration (in days) that records and histories of workflow executions on the domain should be kept by the service. After the retention period, the workflow execution isn\'t available in the results of visibility calls.</p> <p>If you pass the value <code>NONE</code> or <code>0</code> (zero), then the workflow execution history isn\'t retained. As soon as the workflow execution completes, the execution record and its history are deleted.</p> <p>The maximum workflow execution retention period is 90 days. For more information about Amazon SWF service limits, see: <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dg-limits.html">Amazon SWF Service Limits</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        ResourceTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to be added when registering a domain.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterDomainInput' }),
)

export type RegisterDomainInput = v.InferOutput<typeof RegisterDomainInputSchema>

export const DomainAlreadyExistsFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DomainAlreadyExistsFault' }),
)

export type DomainAlreadyExistsFault = v.InferOutput<typeof DomainAlreadyExistsFaultSchema>

export const TooManyTagsFaultSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyTagsFault' }))

export type TooManyTagsFault = v.InferOutput<typeof TooManyTagsFaultSchema>

export const RegisterWorkflowTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which to register the workflow type.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the workflow type.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version of the workflow type.</p> <note> <p>The workflow type consists of the name and version, the combination of which must be unique within the domain. To get a list of all currently registered workflow types, use the <a>ListWorkflowTypes</a> action.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Textual description of the workflow type.')),
      ]),
    ),
    defaultTaskStartToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum duration of decision tasks for this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
          ),
        ),
      ]),
    ),
    defaultExecutionStartToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default maximum duration for executions of this workflow type. You can override this default when starting an execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds; an integer greater than or equal to 0. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for <code>defaultExecutionStartToCloseTimeout</code>; there is a one-year max limit on the time that a workflow execution can run. Exceeding this limit always causes the workflow execution to time out.</p>',
          ),
        ),
      ]),
    ),
    defaultTaskList: v.optional(
      v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            "If set, specifies the default task list to use for scheduling decision tasks for executions of this workflow type. This default is used only if a task list isn't provided when starting the execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.",
          ),
        ),
      ]),
    ),
    defaultTaskPriority: v.optional(
      v.intersect([
        TaskPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default task priority to assign to the workflow type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    defaultChildPolicy: v.optional(
      v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    defaultLambdaRole: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when you start this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterWorkflowTypeInput' }),
)

export type RegisterWorkflowTypeInput = v.InferOutput<typeof RegisterWorkflowTypeInputSchema>

export const RequestCancelWorkflowExecutionInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain containing the workflow execution to cancel.'),
      ),
    ]),
    workflowId: v.intersect([
      WorkflowIdSchema,
      v.pipe(v.any(), v.description('The workflowId of the workflow execution to cancel.')),
    ]),
    runId: v.optional(
      v.intersect([
        WorkflowRunIdOptionalSchema,
        v.pipe(v.any(), v.description('The runId of the workflow execution to cancel.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RequestCancelWorkflowExecutionInput' }),
)

export type RequestCancelWorkflowExecutionInput = v.InferOutput<
  typeof RequestCancelWorkflowExecutionInputSchema
>

export const RespondActivityTaskCanceledInputSchema = v.pipe(
  v.object({
    taskToken: v.intersect([
      TaskTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
        ),
      ),
    ]),
    details: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(v.any(), v.description(' Information about the cancellation.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RespondActivityTaskCanceledInput' }),
)

export type RespondActivityTaskCanceledInput = v.InferOutput<
  typeof RespondActivityTaskCanceledInputSchema
>

export const RespondActivityTaskCompletedInputSchema = v.pipe(
  v.object({
    taskToken: v.intersect([
      TaskTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
        ),
      ),
    ]),
    result: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result of the activity task. It is a free form string that is implementation specific.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RespondActivityTaskCompletedInput' }),
)

export type RespondActivityTaskCompletedInput = v.InferOutput<
  typeof RespondActivityTaskCompletedInputSchema
>

export const RespondActivityTaskFailedInputSchema = v.pipe(
  v.object({
    taskToken: v.intersect([
      TaskTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
        ),
      ),
    ]),
    reason: v.optional(
      v.intersect([
        FailureReasonSchema,
        v.pipe(v.any(), v.description('Description of the error that may assist in diagnostics.')),
      ]),
    ),
    details: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(v.any(), v.description(' Detailed information about the failure.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'RespondActivityTaskFailedInput' }),
)

export type RespondActivityTaskFailedInput = v.InferOutput<
  typeof RespondActivityTaskFailedInputSchema
>

export const DecisionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DecisionType' }),
)

export type DecisionType = v.InferOutput<typeof DecisionTypeSchema>

export const ScheduleActivityTaskDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      activityType: v.intersect([
        ActivityTypeSchema,
        v.pipe(v.any(), v.description(' The type of the activity task to schedule.')),
      ]),
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The <code>activityId</code> of the activity task.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
            ),
          ),
        ]),
      ),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the activity task.')),
        ]),
      ),
      scheduleToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum duration for this activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      taskList: v.optional(
        v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If set, specifies the name of the task list in which to schedule the activity task. If not specified, the <code>defaultTaskList</code> registered with the activity type is used.</p> <note> <p>A task list for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
            ),
          ),
        ]),
      ),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If set, specifies the priority with which the activity task is to be assigned to a worker. This overrides the defaultTaskPriority specified when registering the activity type using <a>RegisterActivityType</a>. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      scheduleToStartTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If set, specifies the maximum duration the activity task can wait to be assigned to a worker. This overrides the default schedule-to-start timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-start timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-start timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      startToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If set, specifies the maximum duration a worker may take to process this activity task. This overrides the default start-to-close timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A start-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      heartbeatTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If set, specifies the maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or returns a result, it is ignored. This overrides the default heartbeat timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Provides the details of the <code>ScheduleActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>activityType.name</code> – String constraint. The key is <code>swf:activityType.name</code>.</p> </li> <li> <p> <code>activityType.version</code> – String constraint. The key is <code>swf:activityType.version</code>.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'ScheduleActivityTaskDecisionAttributes' }),
)

export type ScheduleActivityTaskDecisionAttributes = v.InferOutput<
  typeof ScheduleActivityTaskDecisionAttributesSchema
>

export const RequestCancelActivityTaskDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      activityId: v.intersect([
        ActivityIdSchema,
        v.pipe(
          v.any(),
          v.description('The <code>activityId</code> of the activity task to be canceled.'),
        ),
      ]),
    }),
    v.description(
      "<p>Provides the details of the <code>RequestCancelActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'RequestCancelActivityTaskDecisionAttributes' }),
)

export type RequestCancelActivityTaskDecisionAttributes = v.InferOutput<
  typeof RequestCancelActivityTaskDecisionAttributesSchema
>

export const CompleteWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The result of the workflow execution. The form of the result is implementation defined.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Provides the details of the <code>CompleteWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'CompleteWorkflowExecutionDecisionAttributes' }),
)

export type CompleteWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof CompleteWorkflowExecutionDecisionAttributesSchema
>

export const FailWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('A descriptive reason for the failure that may help in diagnostics.'),
          ),
        ]),
        details: v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description(' Details of the failure.')),
        ]),
      }),
    ),
    v.description(
      "<p>Provides the details of the <code>FailWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'FailWorkflowExecutionDecisionAttributes' }),
)

export type FailWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof FailWorkflowExecutionDecisionAttributesSchema
>

export const CancelWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description(' Details of the cancellation.')),
        ]),
      }),
    ),
    v.description(
      "<p>Provides the details of the <code>CancelWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'CancelWorkflowExecutionDecisionAttributes' }),
)

export type CancelWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof CancelWorkflowExecutionDecisionAttributesSchema
>

export const ContinueAsNewWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        input: v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input provided to the new workflow execution.')),
        ]),
        executionStartToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If set, specifies the total duration for this workflow execution. This overrides the <code>defaultExecutionStartToCloseTimeout</code> specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this field. If neither this field is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
        taskList: v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The task list to use for the decisions of the new (continued) workflow execution.',
            ),
          ),
        ]),
        taskPriority: v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The task priority that, if set, specifies the priority for the decision tasks for this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
        taskStartToCloseTimeout: v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the maximum duration of decision tasks for the new workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for the new workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
        childPolicy: v.intersect([
          ChildPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If set, specifies the policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
        tagList: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of tags to associate with the new workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
            ),
          ),
        ]),
        workflowTypeVersion: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The version of the workflow to start.')),
        ]),
        lambdaRole: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The IAM role to attach to the new (continued) execution.'),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tag</code> – A tag used to identify the workflow execution</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'ContinueAsNewWorkflowExecutionDecisionAttributes' }),
)

export type ContinueAsNewWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof ContinueAsNewWorkflowExecutionDecisionAttributesSchema
>

export const RecordMarkerDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      markerName: v.intersect([
        MarkerNameSchema,
        v.pipe(v.any(), v.description(' The name of the marker.')),
      ]),
      details: v.optional(
        v.intersect([DataSchema, v.pipe(v.any(), v.description(' The details of the marker.'))]),
      ),
    }),
    v.description(
      "<p>Provides the details of the <code>RecordMarker</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'RecordMarkerDecisionAttributes' }),
)

export type RecordMarkerDecisionAttributes = v.InferOutput<
  typeof RecordMarkerDecisionAttributesSchema
>

export const StartTimerDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The unique ID of the timer.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
            ),
          ),
        ]),
      ),
      startToFireTimeout: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The duration to wait before firing the timer.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      "<p>Provides the details of the <code>StartTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'StartTimerDecisionAttributes' }),
)

export type StartTimerDecisionAttributes = v.InferOutput<typeof StartTimerDecisionAttributesSchema>

export const CancelTimerDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      timerId: v.intersect([
        TimerIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of the timer to cancel.')),
      ]),
    }),
    v.description(
      "<p>Provides the details of the <code>CancelTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'CancelTimerDecisionAttributes' }),
)

export type CancelTimerDecisionAttributes = v.InferOutput<
  typeof CancelTimerDecisionAttributesSchema
>

export const SignalExternalWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(' The <code>workflowId</code> of the workflow execution to be signaled.'),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The <code>runId</code> of the workflow execution to be signaled.'),
          ),
        ]),
      ),
      signalName: v.intersect([
        SignalNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the signal.The target workflow execution uses the signal name and input to process the signal.',
          ),
        ),
      ]),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The input data to be provided with the signal. The target workflow execution uses the signal name and input data to process the signal.',
            ),
          ),
        ]),
      ),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data attached to the event that can be used by the decider in subsequent decision tasks.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Provides the details of the <code>SignalExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'SignalExternalWorkflowExecutionDecisionAttributes' }),
)

export type SignalExternalWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof SignalExternalWorkflowExecutionDecisionAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The <code>workflowId</code> of the external workflow execution to cancel.',
          ),
        ),
      ]),
      runId: v.optional(
        v.intersect([
          WorkflowRunIdOptionalSchema,
          v.pipe(
            v.any(),
            v.description('The <code>runId</code> of the external workflow execution to cancel.'),
          ),
        ]),
      ),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    ),
  ),
  v.metadata({ ref: 'RequestCancelExternalWorkflowExecutionDecisionAttributes' }),
)

export type RequestCancelExternalWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionDecisionAttributesSchema
>

export const StartChildWorkflowExecutionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      workflowType: v.intersect([
        WorkflowTypeSchema,
        v.pipe(v.any(), v.description(' The type of the workflow execution to be started.')),
      ]),
      workflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The <code>workflowId</code> of the workflow execution.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
          ),
        ),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "The data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
            ),
          ),
        ]),
      ),
      input: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('The input to be provided to the workflow execution.')),
        ]),
      ),
      executionStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      taskList: v.optional(
        v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the task list to be used for decision tasks of the child workflow execution.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
            ),
          ),
        ]),
      ),
      taskPriority: v.optional(
        v.intersect([
          TaskPrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> A task priority that, if set, specifies the priority for a decision task of this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      taskStartToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      childPolicy: v.optional(
        v.intersect([
          ChildPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> If set, specifies the policy to use for the child workflow executions if the workflow execution being started is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
            ),
          ),
        ]),
      ),
      tagList: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of tags to associate with the child workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
            ),
          ),
        ]),
      ),
      lambdaRole: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The IAM role attached to the child workflow execution.')),
        ]),
      ),
    }),
    v.description(
      '<p>Provides the details of the <code>StartChildWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision\'s access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.N</code> – The key is "swf:tagList.N" where N is the tag number from 0 to 4, inclusive.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code> – String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn\'t have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute\'s <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'StartChildWorkflowExecutionDecisionAttributes' }),
)

export type StartChildWorkflowExecutionDecisionAttributes = v.InferOutput<
  typeof StartChildWorkflowExecutionDecisionAttributesSchema
>

export const ScheduleLambdaFunctionDecisionAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        FunctionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the Lambda function execution in the event history.',
          ),
        ),
      ]),
      name: v.intersect([
        FunctionNameSchema,
        v.pipe(v.any(), v.description('The name, or ARN, of the Lambda function to schedule.')),
      ]),
      control: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(
            v.any(),
            v.description(
              "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
            ),
          ),
        ]),
      ),
      input: v.optional(
        v.intersect([
          FunctionInputSchema,
          v.pipe(
            v.any(),
            v.description('The optional input data to be supplied to the Lambda function.'),
          ),
        ]),
      ),
      startToCloseTimeout: v.optional(
        v.intersect([
          DurationInSecondsOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timeout value, in seconds, after which the Lambda function is considered to be failed once it has started. This can be any integer from 1-300 (1s-5m). If no value is supplied, than a default value of 300s is assumed.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Decision attributes specified in <code>scheduleLambdaFunctionDecisionAttributes</code> within the list of decisions <code>decisions</code> passed to <a>RespondDecisionTaskCompleted</a>.',
    ),
  ),
  v.metadata({ ref: 'ScheduleLambdaFunctionDecisionAttributes' }),
)

export type ScheduleLambdaFunctionDecisionAttributes = v.InferOutput<
  typeof ScheduleLambdaFunctionDecisionAttributesSchema
>

export const DecisionSchema = v.pipe(
  v.pipe(
    v.object({
      decisionType: v.intersect([
        DecisionTypeSchema,
        v.pipe(v.any(), v.description('Specifies the type of the decision.')),
      ]),
      scheduleActivityTaskDecisionAttributes: v.optional(
        v.intersect([
          ScheduleActivityTaskDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>ScheduleActivityTask</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      requestCancelActivityTaskDecisionAttributes: v.optional(
        v.intersect([
          RequestCancelActivityTaskDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>RequestCancelActivityTask</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      completeWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          CompleteWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>CompleteWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      failWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          FailWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>FailWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      cancelWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          CancelWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>CancelWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      continueAsNewWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          ContinueAsNewWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      recordMarkerDecisionAttributes: v.optional(
        v.intersect([
          RecordMarkerDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>RecordMarker</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      startTimerDecisionAttributes: v.optional(
        v.intersect([
          StartTimerDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>StartTimer</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      cancelTimerDecisionAttributes: v.optional(
        v.intersect([
          CancelTimerDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>CancelTimer</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      signalExternalWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          SignalExternalWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>SignalExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      requestCancelExternalWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          RequestCancelExternalWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      startChildWorkflowExecutionDecisionAttributes: v.optional(
        v.intersect([
          StartChildWorkflowExecutionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>StartChildWorkflowExecution</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
      scheduleLambdaFunctionDecisionAttributes: v.optional(
        v.intersect([
          ScheduleLambdaFunctionDecisionAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides the details of the <code>ScheduleLambdaFunction</code> decision. It isn't set for other decision types.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Specifies a decision made by the decider. A decision can be one of these types:</p> <ul> <li> <p> <code>CancelTimer</code> – Cancels a previously started timer and records a <code>TimerCanceled</code> event in the history.</p> </li> <li> <p> <code>CancelWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCanceled</code> event in the history.</p> </li> <li> <p> <code>CompleteWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCompleted</code> event in the history .</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecution</code> – Closes the workflow execution and starts a new workflow execution of the same type using the same workflow ID and a unique run Id. A <code>WorkflowExecutionContinuedAsNew</code> event is recorded in the history.</p> </li> <li> <p> <code>FailWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionFailed</code> event in the history.</p> </li> <li> <p> <code>RecordMarker</code> – Records a <code>MarkerRecorded</code> event in the history. Markers can be used for adding custom information in the history for instance to let deciders know that they don't need to look at the history beyond the marker event.</p> </li> <li> <p> <code>RequestCancelActivityTask</code> – Attempts to cancel a previously scheduled activity task. If the activity task was scheduled but has not been assigned to a worker, then it is canceled. If the activity task was already assigned to a worker, then the worker is informed that cancellation has been requested in the response to <a>RecordActivityTaskHeartbeat</a>.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecution</code> – Requests that a request be made to cancel the specified external workflow execution and records a <code>RequestCancelExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>ScheduleActivityTask</code> – Schedules an activity task.</p> </li> <li> <p> <code>SignalExternalWorkflowExecution</code> – Requests a signal to be delivered to the specified external workflow execution and records a <code>SignalExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>StartChildWorkflowExecution</code> – Requests that a child workflow execution be started and records a <code>StartChildWorkflowExecutionInitiated</code> event in the history. The child workflow execution is a separate workflow execution with its own history.</p> </li> <li> <p> <code>StartTimer</code> – Starts a timer for this workflow execution and records a <code>TimerStarted</code> event in the history. This timer fires after the specified delay and record a <code>TimerFired</code> event.</p> </li> </ul> <p> <b>Access Control</b> </p> <p>If you grant permission to use <code>RespondDecisionTaskCompleted</code>, you can use IAM policies to express permissions for the list of decisions returned by this action as if they were members of the API. Treating decisions as a pseudo API maintains a uniform conceptual model and helps keep policies readable. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <p> <b>Decision Failure</b> </p> <p>Decisions can fail for several reasons</p> <ul> <li> <p>The ordering of decisions should follow a logical flow. Some decisions might not make sense in the current context of the workflow execution and therefore fails.</p> </li> <li> <p>A limit on your account was reached.</p> </li> <li> <p>The decision lacks sufficient permissions.</p> </li> </ul> <p>One of the following events might be added to the history to indicate an error. The event attribute's <code>cause</code> parameter indicates the cause. If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <ul> <li> <p> <code>ScheduleActivityTaskFailed</code> – A <code>ScheduleActivityTask</code> decision failed. This could happen if the activity type specified in the decision isn't registered, is in a deprecated state, or the decision isn't properly configured.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – A <code>RequestCancelActivityTask</code> decision failed. This could happen if there is no open activity task with the specified activityId.</p> </li> <li> <p> <code>StartTimerFailed</code> – A <code>StartTimer</code> decision failed. This could happen if there is another open timer with the same timerId.</p> </li> <li> <p> <code>CancelTimerFailed</code> – A <code>CancelTimer</code> decision failed. This could happen if there is no open timer with the specified timerId.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – A <code>StartChildWorkflowExecution</code> decision failed. This could happen if the workflow type specified isn't registered, is deprecated, or the decision isn't properly configured.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – A <code>SignalExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – A <code>RequestCancelExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A <code>CancelWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – A <code>CompleteWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – A <code>ContinueAsNewWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution or the ContinueAsNewWorkflowExecution decision was not configured correctly.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A <code>FailWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> </ul> <p>The preceding error events might occur due to an error in the decider logic, which might put the workflow execution in an unstable state The cause field in the event structure for the error event indicates the cause of the error.</p> <note> <p>A workflow execution may be closed by the decider by returning one of the following decisions when completing a decision task: <code>CompleteWorkflowExecution</code>, <code>FailWorkflowExecution</code>, <code>CancelWorkflowExecution</code> and <code>ContinueAsNewWorkflowExecution</code>. An <code>UnhandledDecision</code> fault is returned if a workflow closing decision is specified and a signal or activity event had been added to the history while the decision task was being performed by the decider. Unlike the above situations which are logic issues, this fault is always possible because of race conditions in a distributed system. The right action here is to call <a>RespondDecisionTaskCompleted</a> without any decisions. This would result in another decision task with these new events included in the history. The decider should handle the new events and may decide to close the workflow execution.</p> </note> <p> <b>How to Code a Decision</b> </p> <p>You code a decision by first setting the decision type field to one of the above decision values, and then set the corresponding attributes field shown below:</p> <ul> <li> <p> <code> <a>ScheduleActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CompleteWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>FailWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>ContinueAsNewWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RecordMarkerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>SignalExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartChildWorkflowExecutionDecisionAttributes</a> </code> </p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'Decision' }),
)

export type Decision = v.InferOutput<typeof DecisionSchema>

export const DecisionListSchema = v.pipe(
  v.array(DecisionSchema),
  v.metadata({ ref: 'DecisionList' }),
)

export type DecisionList = v.InferOutput<typeof DecisionListSchema>

export const RespondDecisionTaskCompletedInputSchema = v.pipe(
  v.pipe(
    v.object({
      taskToken: v.intersect([
        TaskTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>taskToken</code> from the <a>DecisionTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
          ),
        ),
      ]),
      decisions: v.optional(
        v.intersect([
          DecisionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of decisions (possibly empty) made by the decider while processing this decision task. See the docs for the <a>Decision</a> structure for details.',
            ),
          ),
        ]),
      ),
      executionContext: v.optional(
        v.intersect([
          DataSchema,
          v.pipe(v.any(), v.description('User defined context to add to workflow execution.')),
        ]),
      ),
    }),
    v.description('Input data for a TaskCompleted response to a decision task.'),
  ),
  v.metadata({ ref: 'RespondDecisionTaskCompletedInput' }),
)

export type RespondDecisionTaskCompletedInput = v.InferOutput<
  typeof RespondDecisionTaskCompletedInputSchema
>

export const SignalWorkflowExecutionInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain containing the workflow execution to signal.'),
      ),
    ]),
    workflowId: v.intersect([
      WorkflowIdSchema,
      v.pipe(v.any(), v.description('The workflowId of the workflow execution to signal.')),
    ]),
    runId: v.optional(
      v.intersect([
        WorkflowRunIdOptionalSchema,
        v.pipe(v.any(), v.description('The runId of the workflow execution to signal.')),
      ]),
    ),
    signalName: v.intersect([
      SignalNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the signal. This name must be meaningful to the target workflow.',
        ),
      ),
    ]),
    input: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(
          v.any(),
          v.description(
            "Data to attach to the <code>WorkflowExecutionSignaled</code> event in the target workflow execution's history.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SignalWorkflowExecutionInput' }),
)

export type SignalWorkflowExecutionInput = v.InferOutput<typeof SignalWorkflowExecutionInputSchema>

export const RunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        runId: v.intersect([
          WorkflowRunIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>runId</code> of a workflow execution. This ID is generated by the service and can be used to uniquely identify the workflow execution within a domain.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the <code>runId</code> of a workflow execution.'),
  ),
  v.metadata({ ref: 'Run' }),
)

export type Run = v.InferOutput<typeof RunSchema>

export const StartWorkflowExecutionInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain in which the workflow execution is created.'),
      ),
    ]),
    workflowId: v.intersect([
      WorkflowIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user defined identifier associated with the workflow execution. You can use this to associate a custom identifier with the workflow execution. You may specify the same identifier if a workflow execution is logically a <i>restart</i> of a previous execution. You cannot have two open workflow executions with the same <code>workflowId</code> at the same time within the same domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        ),
      ),
    ]),
    workflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(v.any(), v.description('The type of the workflow to start.')),
    ]),
    taskList: v.optional(
      v.intersect([
        TaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The task list to use for the decision tasks generated for this workflow execution. This overrides the <code>defaultTaskList</code> specified when registering the workflow type.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
          ),
        ),
      ]),
    ),
    taskPriority: v.optional(
      v.intersect([
        TaskPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The task priority to use for this workflow execution. This overrides any default priority that was assigned when the workflow type was registered. If not set, then the default task priority for the workflow type is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    input: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input for the workflow execution. This is a free form string which should be meaningful to the workflow you are starting. This <code>input</code> is made available to the new workflow execution in the <code>WorkflowExecutionStarted</code> history event.',
          ),
        ),
      ]),
    ),
    executionStartToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds; an integer greater than or equal to <code>0</code>. Exceeding this limit causes the workflow execution to time out. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for this timeout; there is a one-year max limit on the time that a workflow execution can run.</p> <note> <p>An execution start-to-close timeout must be specified either through this parameter or as a default when the workflow type is registered. If neither this parameter nor a default execution start-to-close timeout is specified, a fault is returned.</p> </note>',
          ),
        ),
      ]),
    ),
    tagList: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of tags to associate with the workflow execution. You can specify a maximum of 5 tags. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
          ),
        ),
      ]),
    ),
    taskStartToCloseTimeout: v.optional(
      v.intersect([
        DurationInSecondsOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
          ),
        ),
      ]),
    ),
    childPolicy: v.optional(
      v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the policy to use for the child workflow executions of this workflow execution if it is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
          ),
        ),
      ]),
    ),
    lambdaRole: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IAM role to attach to this workflow execution.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t attach an IAM role, any attempt to schedule a Lambda task fails. This results in a <code>ScheduleLambdaFunctionFailed</code> history event. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartWorkflowExecutionInput' }),
)

export type StartWorkflowExecutionInput = v.InferOutput<typeof StartWorkflowExecutionInputSchema>

export const WorkflowExecutionAlreadyStartedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WorkflowExecutionAlreadyStartedFault' }),
)

export type WorkflowExecutionAlreadyStartedFault = v.InferOutput<
  typeof WorkflowExecutionAlreadyStartedFaultSchema
>

export const DefaultUndefinedFaultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DefaultUndefinedFault' }),
)

export type DefaultUndefinedFault = v.InferOutput<typeof DefaultUndefinedFaultSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the Amazon SWF domain.')),
    ]),
    tags: v.intersect([
      ResourceTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of tags to add to a domain. </p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const TerminateWorkflowExecutionInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The domain of the workflow execution to terminate.')),
    ]),
    workflowId: v.intersect([
      WorkflowIdSchema,
      v.pipe(v.any(), v.description('The workflowId of the workflow execution to terminate.')),
    ]),
    runId: v.optional(
      v.intersect([
        WorkflowRunIdOptionalSchema,
        v.pipe(v.any(), v.description('The runId of the workflow execution to terminate.')),
      ]),
    ),
    reason: v.optional(
      v.intersect([
        TerminateReasonSchema,
        v.pipe(
          v.any(),
          v.description(' A descriptive reason for terminating the workflow execution.'),
        ),
      ]),
    ),
    details: v.optional(
      v.intersect([
        DataSchema,
        v.pipe(v.any(), v.description(' Details for terminating the workflow execution.')),
      ]),
    ),
    childPolicy: v.optional(
      v.intersect([
        ChildPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set, specifies the policy to use for the child workflow executions of the workflow execution being terminated. This policy overrides the child policy specified for the workflow execution at registration time or when starting the execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'TerminateWorkflowExecutionInput' }),
)

export type TerminateWorkflowExecutionInput = v.InferOutput<
  typeof TerminateWorkflowExecutionInputSchema
>

export const UndeprecateActivityTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain of the deprecated activity type.')),
    ]),
    activityType: v.intersect([
      ActivityTypeSchema,
      v.pipe(v.any(), v.description('The activity type to undeprecate.')),
    ]),
  }),
  v.metadata({ ref: 'UndeprecateActivityTypeInput' }),
)

export type UndeprecateActivityTypeInput = v.InferOutput<typeof UndeprecateActivityTypeInputSchema>

export const UndeprecateDomainInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain of the deprecated workflow type.')),
    ]),
  }),
  v.metadata({ ref: 'UndeprecateDomainInput' }),
)

export type UndeprecateDomainInput = v.InferOutput<typeof UndeprecateDomainInputSchema>

export const UndeprecateWorkflowTypeInputSchema = v.pipe(
  v.object({
    domain: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain of the deprecated workflow type.')),
    ]),
    workflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(v.any(), v.description('The name of the domain of the deprecated workflow type.')),
    ]),
  }),
  v.metadata({ ref: 'UndeprecateWorkflowTypeInput' }),
)

export type UndeprecateWorkflowTypeInput = v.InferOutput<typeof UndeprecateWorkflowTypeInputSchema>

export const ResourceTagKeyListSchema = v.pipe(
  v.array(ResourceTagKeySchema),
  v.metadata({ ref: 'ResourceTagKeyList' }),
)

export type ResourceTagKeyList = v.InferOutput<typeof ResourceTagKeyListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the Amazon SWF domain.')),
    ]),
    tagKeys: v.intersect([
      ResourceTagKeyListSchema,
      v.pipe(v.any(), v.description('The list of tags to remove from the Amazon SWF domain.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
