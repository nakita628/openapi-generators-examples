import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MemberSchema = type({
  id: type('string').describe('the id of the CTS instance'),
  service_name: type('string').describe('the service name of the CTS instance'),
  healthy: type('boolean').describe('the health status of the cts instance'),
  leader: type('boolean').describe(
    'boolean true if CTS instance is a cluster leader, false otherwise',
  ),
  'address?': type('string').describe(
    'the address if this instance is the CTS leader, empty otherwise',
  ),
  '+': 'reject',
})

export type Member = typeof MemberSchema.infer

export const RequestIDSchema = type('string.uuid')

export type RequestID = typeof RequestIDSchema.infer

export const ClusterStatusResponseSchema = type({
  cluster_name: type('string').describe('the name of the CTS cluster'),
  members: type(MemberSchema)
    .array()
    .describe('the list of CTS instances which are part of this cluster'),
  request_id: RequestIDSchema,
  '+': 'reject',
})

export type ClusterStatusResponse = typeof ClusterStatusResponseSchema.infer

export const VariableMapSchema = type({ '[string]': 'string' }).describe(
  "The map of variables that are provided to the task's module.",
)

export type VariableMap = typeof VariableMapSchema.infer

export const BufferPeriodSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
  ),
  'max?': type('string').describe(
    'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
  ),
  'min?': type('string').describe(
    'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
  ),
  '+': 'reject',
}).describe('The buffer period for triggering task execution.')

export type BufferPeriod = typeof BufferPeriodSchema.infer

export const CatalogServicesConditionSchema = type({
  'datacenter?': 'string',
  regexp: 'string',
  'namespace?': 'string',
  'node_meta?': type({ '[string]': 'string' }),
  'use_as_module_input?': 'boolean',
  '+': 'reject',
})

export type CatalogServicesCondition = typeof CatalogServicesConditionSchema.infer

export const ServicesConditionSchema = type({
  'regexp?': 'string',
  'names?': 'string[]',
  'filter?': 'string',
  'datacenter?': 'string',
  'namespace?': 'string',
  'cts_user_defined_meta?': type({ '[string]': 'string | null' }),
  'use_as_module_input?': 'boolean',
  '+': 'reject',
})

export type ServicesCondition = typeof ServicesConditionSchema.infer

export const ConsulKVConditionSchema = type({
  path: 'string',
  'recurse?': 'boolean',
  'datacenter?': 'string',
  'namespace?': 'string',
  'use_as_module_input?': 'boolean',
  '+': 'reject',
})

export type ConsulKVCondition = typeof ConsulKVConditionSchema.infer

export const ScheduleConditionSchema = type({ cron: 'string', '+': 'reject' })

export type ScheduleCondition = typeof ScheduleConditionSchema.infer

export const ConditionSchema = type({
  'catalog_services?': CatalogServicesConditionSchema,
  'services?': ServicesConditionSchema,
  'consul_kv?': ConsulKVConditionSchema,
  'schedule?': ScheduleConditionSchema,
  '+': 'reject',
}).describe(
  'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
)

export type Condition = typeof ConditionSchema.infer

export const ServicesModuleInputSchema = type({
  'regexp?': 'string',
  'names?': 'string[]',
  'filter?': 'string',
  'datacenter?': 'string',
  'namespace?': 'string',
  'cts_user_defined_meta?': type({ '[string]': 'string' }),
  '+': 'reject',
})

export type ServicesModuleInput = typeof ServicesModuleInputSchema.infer

export const ConsulKVModuleInputSchema = type({
  path: 'string',
  'recurse?': 'boolean',
  'datacenter?': 'string',
  'namespace?': 'string',
  '+': 'reject',
})

export type ConsulKVModuleInput = typeof ConsulKVModuleInputSchema.infer

export const ModuleInputSchema = type({
  'services?': ServicesModuleInputSchema,
  'consul_kv?': ConsulKVModuleInputSchema,
  '+': 'reject',
}).describe(
  'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
)

export type ModuleInput = typeof ModuleInputSchema.infer

export const TerraformCloudWorkspaceSchema = type({
  'execution_mode?': type('string').describe(
    'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
  ),
  'agent_pool_id?': type('string').describe(
    'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
  ),
  'agent_pool_name?': type('string').describe(
    'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
  ),
  'terraform_version?': type('string').describe(
    'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
  ),
  '+': 'reject',
}).describe(
  'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
)

export type TerraformCloudWorkspace = typeof TerraformCloudWorkspaceSchema.infer

export const TaskSchema = type({
  'description?': type('string').describe('The human readable text to describe the task.'),
  'enabled?': type('boolean').describe('Whether the task is enabled or disabled from executing.'),
  name: type('string').describe('The unique name of the task.'),
  'providers?': type('string[]').describe(
    "The list of provider names that the task's module uses.",
  ),
  module: type('string').describe('The location of the Terraform module.'),
  'variables?': VariableMapSchema,
  'version?': type('string').describe(
    'The version of the configured module that the task uses. Defaults to the latest version if not set.',
  ),
  'buffer_period?': BufferPeriodSchema,
  condition: ConditionSchema,
  'module_input?': ModuleInputSchema,
  'terraform_version?': type('string').describe(
    'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
  ),
  'terraform_cloud_workspace?': TerraformCloudWorkspaceSchema,
  '+': 'reject',
})

export type Task = typeof TaskSchema.infer

export const TaskRequestSchema = type({ task: TaskSchema, '+': 'reject' })

export type TaskRequest = typeof TaskRequestSchema.infer

export const TasksResponseSchema = type({
  'tasks?': type(TaskSchema).array(),
  request_id: RequestIDSchema,
  '+': 'reject',
})

export type TasksResponse = typeof TasksResponseSchema.infer

export const RunSchema = type({
  'plan?': 'string',
  'changes_present?': type('boolean').describe(
    'Whether or not infrastructure changes were detected during task inspection.',
  ),
  'tfc_run_url?': type('string').describe(
    'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
  ),
  '+': 'reject',
})

export type Run = typeof RunSchema.infer

export const ErrorSchema = type({ message: 'string', '+': 'reject' })

export type Error = typeof ErrorSchema.infer

export const TaskResponseSchema = type({
  'task?': TaskSchema,
  request_id: RequestIDSchema,
  'run?': RunSchema,
  'error?': ErrorSchema,
  '+': 'reject',
})

export type TaskResponse = typeof TaskResponseSchema.infer

export const TaskDeleteResponseSchema = type({
  request_id: RequestIDSchema,
  'error?': ErrorSchema,
  '+': 'reject',
})

export type TaskDeleteResponse = typeof TaskDeleteResponseSchema.infer

export const ErrorResponseSchema = type({ error: ErrorSchema, request_id: RequestIDSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const HealthCheckResponseSchema = type({
  'error?': ErrorSchema,
  request_id: 'unknown',
  '+': 'reject',
})

export type HealthCheckResponse = typeof HealthCheckResponseSchema.infer

export const getV1StatusClusterHandler = defineHandler({
  response: { '~standard': ClusterStatusResponseSchema['~standard'] },
})

export const getV1HealthHandler = defineHandler({
  response: { '~standard': HealthCheckResponseSchema['~standard'] },
})

export const getV1TasksHandler = defineHandler({
  response: { '~standard': TasksResponseSchema['~standard'] },
})

export const postV1TasksHandler = defineHandler({
  query: { '~standard': type({ 'run?': "'now' | 'inspect'" })['~standard'] },
  json: { '~standard': TaskRequestSchema['~standard'] },
  response: { '~standard': TaskResponseSchema['~standard'] },
})

export const getV1TasksNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': TaskResponseSchema['~standard'] },
})

export const deleteV1TasksNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': TaskDeleteResponseSchema['~standard'] },
})
