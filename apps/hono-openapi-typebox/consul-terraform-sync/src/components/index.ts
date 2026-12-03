import { Type, type Static } from 'typebox'

export const MemberSchema = Type.Object(
  {
    id: Type.String({ description: 'the id of the CTS instance', examples: ['cts-01'] }),
    service_name: Type.String({
      description: 'the service name of the CTS instance',
      examples: ['consul-terraform-sync'],
    }),
    healthy: Type.Boolean({
      description: 'the health status of the cts instance',
      examples: [true],
    }),
    leader: Type.Boolean({
      description: 'boolean true if CTS instance is a cluster leader, false otherwise',
      examples: [true],
    }),
    address: Type.Optional(
      Type.String({
        description: 'the address if this instance is the CTS leader, empty otherwise',
        examples: ['cts-01.example.com'],
      }),
    ),
  },
  { ref: 'Member', additionalProperties: false },
)

export type Member = Static<typeof MemberSchema>

export const RequestIDSchema = Type.String({
  ref: 'RequestID',
  format: 'uuid',
  examples: ['bb63cd70-8f45-4f42-b27b-bc2a6f4931e6'],
})

export type RequestID = Static<typeof RequestIDSchema>

export const ClusterStatusResponseSchema = Type.Object(
  {
    cluster_name: Type.String({
      description: 'the name of the CTS cluster',
      examples: ['cluster-a'],
    }),
    members: Type.Array(MemberSchema, {
      description: 'the list of CTS instances which are part of this cluster',
      examples: [
        [
          {
            id: 'cts-01',
            service_name: 'consul-terraform-sync',
            healthy: true,
            leader: true,
            address: 'cts-01.example.com',
          },
          { id: 'cts-02', service_name: 'consul-terraform-sync', healthy: false, leader: false },
        ],
      ],
    }),
    request_id: RequestIDSchema,
  },
  { ref: 'ClusterStatusResponse', additionalProperties: false },
)

export type ClusterStatusResponse = Static<typeof ClusterStatusResponseSchema>

export const VariableMapSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'VariableMap',
  description: "The map of variables that are provided to the task's module.",
})

export type VariableMap = Static<typeof VariableMapSchema>

export const BufferPeriodSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
        examples: [true],
      }),
    ),
    max: Type.Optional(
      Type.String({
        description:
          'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        examples: ['5s'],
      }),
    ),
    min: Type.Optional(
      Type.String({
        description:
          'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        examples: ['20s'],
      }),
    ),
  },
  {
    ref: 'BufferPeriod',
    additionalProperties: false,
    description: 'The buffer period for triggering task execution.',
  },
)

export type BufferPeriod = Static<typeof BufferPeriodSchema>

export const CatalogServicesConditionSchema = Type.Object(
  {
    datacenter: Type.Optional(Type.String({ examples: ['dc1'] })),
    regexp: Type.String({ examples: ['web.*'] }),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
    node_meta: Type.Optional(
      Type.Record(Type.String(), Type.String(), { examples: [{ key: 'value' }] }),
    ),
    use_as_module_input: Type.Optional(Type.Boolean({ examples: [false], default: true })),
  },
  { ref: 'CatalogServicesCondition', additionalProperties: false },
)

export type CatalogServicesCondition = Static<typeof CatalogServicesConditionSchema>

export const ServicesConditionSchema = Type.Object(
  {
    regexp: Type.Optional(Type.String({ examples: ['web.*'] })),
    names: Type.Optional(Type.Array(Type.String(), { examples: [['web', 'api']] })),
    filter: Type.Optional(Type.String({ examples: ['\\"test\\" in Service.Tags'] })),
    datacenter: Type.Optional(Type.String({ examples: ['dc1'] })),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
    cts_user_defined_meta: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
    ),
    use_as_module_input: Type.Optional(Type.Boolean({ examples: [false], default: true })),
  },
  { ref: 'ServicesCondition', additionalProperties: false },
)

export type ServicesCondition = Static<typeof ServicesConditionSchema>

export const ConsulKVConditionSchema = Type.Object(
  {
    path: Type.String({ examples: ['my-key'] }),
    recurse: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    datacenter: Type.Optional(Type.String({ examples: ['dc1'] })),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
    use_as_module_input: Type.Optional(Type.Boolean({ examples: [false], default: true })),
  },
  { ref: 'ConsulKVCondition', additionalProperties: false },
)

export type ConsulKVCondition = Static<typeof ConsulKVConditionSchema>

export const ScheduleConditionSchema = Type.Object(
  { cron: Type.String({ examples: ['* * * * Mon'] }) },
  { ref: 'ScheduleCondition', additionalProperties: false },
)

export type ScheduleCondition = Static<typeof ScheduleConditionSchema>

export const ConditionSchema = Type.Object(
  {
    catalog_services: Type.Optional(CatalogServicesConditionSchema),
    services: Type.Optional(ServicesConditionSchema),
    consul_kv: Type.Optional(ConsulKVConditionSchema),
    schedule: Type.Optional(ScheduleConditionSchema),
  },
  {
    ref: 'Condition',
    additionalProperties: false,
    description:
      'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const ServicesModuleInputSchema = Type.Object(
  {
    regexp: Type.Optional(Type.String({ examples: ['web.*'] })),
    names: Type.Optional(Type.Array(Type.String(), { examples: [['web', 'api']] })),
    filter: Type.Optional(Type.String({ examples: ['\\"test\\" in Service.Tags'] })),
    datacenter: Type.Optional(Type.String({ examples: ['dc1'] })),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
    cts_user_defined_meta: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ServicesModuleInput', additionalProperties: false },
)

export type ServicesModuleInput = Static<typeof ServicesModuleInputSchema>

export const ConsulKVModuleInputSchema = Type.Object(
  {
    path: Type.String({ examples: ['my-key'] }),
    recurse: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    datacenter: Type.Optional(Type.String({ examples: ['dc1'] })),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
  },
  { ref: 'ConsulKVModuleInput', additionalProperties: false },
)

export type ConsulKVModuleInput = Static<typeof ConsulKVModuleInputSchema>

export const ModuleInputSchema = Type.Object(
  {
    services: Type.Optional(ServicesModuleInputSchema),
    consul_kv: Type.Optional(ConsulKVModuleInputSchema),
  },
  {
    ref: 'ModuleInput',
    additionalProperties: false,
    description:
      'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
  },
)

export type ModuleInput = Static<typeof ModuleInputSchema>

export const TerraformCloudWorkspaceSchema = Type.Object(
  {
    execution_mode: Type.Optional(
      Type.String({
        description:
          'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
        examples: ['agent'],
      }),
    ),
    agent_pool_id: Type.Optional(
      Type.String({
        description:
          'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        examples: ['apool-123'],
      }),
    ),
    agent_pool_name: Type.Optional(
      Type.String({
        description:
          'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        examples: ['test_agent_pool'],
      }),
    ),
    terraform_version: Type.Optional(
      Type.String({
        description:
          'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        examples: ['1.0.0'],
      }),
    ),
  },
  {
    ref: 'TerraformCloudWorkspace',
    additionalProperties: false,
    description:
      'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
  },
)

export type TerraformCloudWorkspace = Static<typeof TerraformCloudWorkspaceSchema>

export const TaskSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The human readable text to describe the task.',
        examples: ['an example task'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the task is enabled or disabled from executing.',
        examples: [true],
        default: true,
      }),
    ),
    name: Type.String({ description: 'The unique name of the task.', examples: ['taskA'] }),
    providers: Type.Optional(
      Type.Array(Type.String(), {
        description: "The list of provider names that the task's module uses.",
        examples: [[]],
      }),
    ),
    module: Type.String({
      description: 'The location of the Terraform module.',
      examples: ['org/example/module'],
    }),
    variables: Type.Optional(VariableMapSchema),
    version: Type.Optional(
      Type.String({
        description:
          'The version of the configured module that the task uses. Defaults to the latest version if not set.',
        examples: ['1.0.0'],
      }),
    ),
    buffer_period: Type.Optional(BufferPeriodSchema),
    condition: ConditionSchema,
    module_input: Type.Optional(ModuleInputSchema),
    terraform_version: Type.Optional(
      Type.String({
        description:
          'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        examples: ['1.0.0'],
      }),
    ),
    terraform_cloud_workspace: Type.Optional(TerraformCloudWorkspaceSchema),
  },
  {
    ref: 'Task',
    additionalProperties: false,
    examples: [
      {
        condition: { services: { names: ['web', 'api'] } },
        description: 'A basic task',
        enabled: true,
        name: 'taskC',
        providers: [],
        module: 'org/example/module',
        variables: { var1: 'example.field' },
        version: '1.0.0',
      },
    ],
  },
)

export type Task = Static<typeof TaskSchema>

export const TaskRequestSchema = Type.Object(
  { task: TaskSchema },
  { ref: 'TaskRequest', additionalProperties: false },
)

export type TaskRequest = Static<typeof TaskRequestSchema>

export const TasksResponseSchema = Type.Object(
  { tasks: Type.Optional(Type.Array(TaskSchema)), request_id: RequestIDSchema },
  { ref: 'TasksResponse', additionalProperties: false },
)

export type TasksResponse = Static<typeof TasksResponseSchema>

export const RunSchema = Type.Object(
  {
    plan: Type.Optional(
      Type.String({
        examples: [
          'module.test-task.local_file.greeting_services: Refreshing state... [id=2d5049b47d16d9c4d15cc59950fdd3de24b79716]\nmodule.test-task.local_file.greeting: Refreshing state... [id=69342c5c39e5ae5f0077aecc32c0f81811fb8193]\n\nTerraform used the selected providers to generate the following execution\nplan. Resource actions are indicated with the following symbols:\n-/+ destroy and then create replacement\n\nTerraform will perform the following actions:\n\n  # module.test-task.local_file.greeting_services must be replaced\n-/+ resource "local_file" "greeting_services" {\n      ~ content              = <<-EOT # forces replacement\n          - Hello, api!\n            Hello, web!\n            Hello, web!\n        EOT\n      ~ id                   = "2d5049b47d16d9c4d15cc59950fdd3de24b79716" -> (known after apply)\n        # (3 unchanged attributes hidden)\n    }\n\nPlan: 1 to add, 0 to change, 1 to destroy.\n',
        ],
      }),
    ),
    changes_present: Type.Optional(
      Type.Boolean({
        description: 'Whether or not infrastructure changes were detected during task inspection.',
      }),
    ),
    tfc_run_url: Type.Optional(
      Type.String({
        description:
          'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
        examples: [
          'https://app.terraform.io/app/my-org/workspaces/my-ws/runs/run-abcDeFgHijk12345',
        ],
      }),
    ),
  },
  { ref: 'Run', additionalProperties: false },
)

export type Run = Static<typeof RunSchema>

export const ErrorSchema = Type.Object(
  { message: Type.String({ examples: ['this is an error message'] }) },
  { ref: 'Error', additionalProperties: false },
)

export type Error = Static<typeof ErrorSchema>

export const TaskResponseSchema = Type.Object(
  {
    task: Type.Optional(TaskSchema),
    request_id: RequestIDSchema,
    run: Type.Optional(RunSchema),
    error: Type.Optional(ErrorSchema),
  },
  { ref: 'TaskResponse', additionalProperties: false },
)

export type TaskResponse = Static<typeof TaskResponseSchema>

export const TaskDeleteResponseSchema = Type.Object(
  { request_id: RequestIDSchema, error: Type.Optional(ErrorSchema) },
  { ref: 'TaskDeleteResponse', additionalProperties: false },
)

export type TaskDeleteResponse = Static<typeof TaskDeleteResponseSchema>

export const ErrorResponseSchema = Type.Object(
  { error: ErrorSchema, request_id: RequestIDSchema },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = Type.Object(
  { error: Type.Optional(ErrorSchema), request_id: Type.Unknown() },
  { ref: 'HealthCheckResponse', additionalProperties: false },
)

export type HealthCheckResponse = Static<typeof HealthCheckResponseSchema>
