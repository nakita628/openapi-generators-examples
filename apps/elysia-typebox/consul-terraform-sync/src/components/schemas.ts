import { t } from 'elysia'

export const MemberSchema = t.Object(
  {
    id: t.String({ example: 'cts-01', description: 'the id of the CTS instance' }),
    service_name: t.String({
      example: 'consul-terraform-sync',
      description: 'the service name of the CTS instance',
    }),
    healthy: t.Boolean({ example: true, description: 'the health status of the cts instance' }),
    leader: t.Boolean({
      example: true,
      description: 'boolean true if CTS instance is a cluster leader, false otherwise',
    }),
    address: t.Optional(
      t.String({
        example: 'cts-01.example.com',
        description: 'the address if this instance is the CTS leader, empty otherwise',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestIDSchema = t.String({
  format: 'uuid',
  example: 'bb63cd70-8f45-4f42-b27b-bc2a6f4931e6',
})

export const ClusterStatusResponseSchema = t.Object(
  {
    cluster_name: t.String({ example: 'cluster-a', description: 'the name of the CTS cluster' }),
    members: t.Array(MemberSchema, {
      example: [
        {
          id: 'cts-01',
          service_name: 'consul-terraform-sync',
          healthy: true,
          leader: true,
          address: 'cts-01.example.com',
        },
        { id: 'cts-02', service_name: 'consul-terraform-sync', healthy: false, leader: false },
      ],
      description: 'the list of CTS instances which are part of this cluster',
    }),
    request_id: RequestIDSchema,
  },
  { additionalProperties: false },
)

export const VariableMapSchema = t.Record(t.String(), t.String(), {
  description: "The map of variables that are provided to the task's module.",
})

export const BufferPeriodSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
      }),
    ),
    max: t.Optional(
      t.String({
        example: '5s',
        description:
          'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
      }),
    ),
    min: t.Optional(
      t.String({
        example: '20s',
        description:
          'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The buffer period for triggering task execution.' },
)

export const CatalogServicesConditionSchema = t.Object(
  {
    datacenter: t.Optional(t.String({ example: 'dc1' })),
    regexp: t.String({ example: 'web.*' }),
    namespace: t.Optional(t.String({ example: 'default' })),
    node_meta: t.Optional(t.Record(t.String(), t.String(), { example: { key: 'value' } })),
    use_as_module_input: t.Optional(t.Boolean({ example: false, default: true })),
  },
  { additionalProperties: false },
)

export const ServicesConditionSchema = t.Object(
  {
    regexp: t.Optional(t.String({ example: 'web.*' })),
    names: t.Optional(t.Array(t.String(), { example: ['web', 'api'] })),
    filter: t.Optional(t.String({ example: '\\"test\\" in Service.Tags' })),
    datacenter: t.Optional(t.String({ example: 'dc1' })),
    namespace: t.Optional(t.String({ example: 'default' })),
    cts_user_defined_meta: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
    use_as_module_input: t.Optional(t.Boolean({ example: false, default: true })),
  },
  { additionalProperties: false },
)

export const ConsulKVConditionSchema = t.Object(
  {
    path: t.String({ example: 'my-key' }),
    recurse: t.Optional(t.Boolean({ example: false, default: false })),
    datacenter: t.Optional(t.String({ example: 'dc1' })),
    namespace: t.Optional(t.String({ example: 'default' })),
    use_as_module_input: t.Optional(t.Boolean({ example: false, default: true })),
  },
  { additionalProperties: false },
)

export const ScheduleConditionSchema = t.Object(
  { cron: t.String({ example: '* * * * Mon' }) },
  { additionalProperties: false },
)

export const ConditionSchema = t.Object(
  {
    catalog_services: t.Optional(CatalogServicesConditionSchema),
    services: t.Optional(ServicesConditionSchema),
    consul_kv: t.Optional(ConsulKVConditionSchema),
    schedule: t.Optional(ScheduleConditionSchema),
  },
  {
    additionalProperties: false,
    description:
      'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
  },
)

export const ServicesModuleInputSchema = t.Object(
  {
    regexp: t.Optional(t.String({ example: 'web.*' })),
    names: t.Optional(t.Array(t.String(), { example: ['web', 'api'] })),
    filter: t.Optional(t.String({ example: '\\"test\\" in Service.Tags' })),
    datacenter: t.Optional(t.String({ example: 'dc1' })),
    namespace: t.Optional(t.String({ example: 'default' })),
    cts_user_defined_meta: t.Optional(t.Record(t.String(), t.String())),
  },
  { additionalProperties: false },
)

export const ConsulKVModuleInputSchema = t.Object(
  {
    path: t.String({ example: 'my-key' }),
    recurse: t.Optional(t.Boolean({ example: false, default: false })),
    datacenter: t.Optional(t.String({ example: 'dc1' })),
    namespace: t.Optional(t.String({ example: 'default' })),
  },
  { additionalProperties: false },
)

export const ModuleInputSchema = t.Object(
  {
    services: t.Optional(ServicesModuleInputSchema),
    consul_kv: t.Optional(ConsulKVModuleInputSchema),
  },
  {
    additionalProperties: false,
    description:
      'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
  },
)

export const TerraformCloudWorkspaceSchema = t.Object(
  {
    execution_mode: t.Optional(
      t.String({
        example: 'agent',
        description:
          'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
      }),
    ),
    agent_pool_id: t.Optional(
      t.String({
        example: 'apool-123',
        description:
          'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
      }),
    ),
    agent_pool_name: t.Optional(
      t.String({
        example: 'test_agent_pool',
        description:
          'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
      }),
    ),
    terraform_version: t.Optional(
      t.String({
        example: '1.0.0',
        description:
          'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
  },
)

export const TaskSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'an example task',
        description: 'The human readable text to describe the task.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the task is enabled or disabled from executing.',
        default: true,
      }),
    ),
    name: t.String({ example: 'taskA', description: 'The unique name of the task.' }),
    providers: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: "The list of provider names that the task's module uses.",
      }),
    ),
    module: t.String({
      example: 'org/example/module',
      description: 'The location of the Terraform module.',
    }),
    variables: t.Optional(VariableMapSchema),
    version: t.Optional(
      t.String({
        example: '1.0.0',
        description:
          'The version of the configured module that the task uses. Defaults to the latest version if not set.',
      }),
    ),
    buffer_period: t.Optional(BufferPeriodSchema),
    condition: ConditionSchema,
    module_input: t.Optional(ModuleInputSchema),
    terraform_version: t.Optional(
      t.String({
        example: '1.0.0',
        description:
          'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
      }),
    ),
    terraform_cloud_workspace: t.Optional(TerraformCloudWorkspaceSchema),
  },
  {
    additionalProperties: false,
    example: {
      condition: { services: { names: ['web', 'api'] } },
      description: 'A basic task',
      enabled: true,
      name: 'taskC',
      providers: [],
      module: 'org/example/module',
      variables: { var1: 'example.field' },
      version: '1.0.0',
    },
  },
)

export const TaskRequestSchema = t.Object({ task: TaskSchema }, { additionalProperties: false })

export const TasksResponseSchema = t.Object(
  { tasks: t.Optional(t.Array(TaskSchema)), request_id: RequestIDSchema },
  { additionalProperties: false },
)

export const RunSchema = t.Object(
  {
    plan: t.Optional(
      t.String({
        example:
          'module.test-task.local_file.greeting_services: Refreshing state... [id=2d5049b47d16d9c4d15cc59950fdd3de24b79716]\nmodule.test-task.local_file.greeting: Refreshing state... [id=69342c5c39e5ae5f0077aecc32c0f81811fb8193]\n\nTerraform used the selected providers to generate the following execution\nplan. Resource actions are indicated with the following symbols:\n-/+ destroy and then create replacement\n\nTerraform will perform the following actions:\n\n  # module.test-task.local_file.greeting_services must be replaced\n-/+ resource "local_file" "greeting_services" {\n      ~ content              = <<-EOT # forces replacement\n          - Hello, api!\n            Hello, web!\n            Hello, web!\n        EOT\n      ~ id                   = "2d5049b47d16d9c4d15cc59950fdd3de24b79716" -> (known after apply)\n        # (3 unchanged attributes hidden)\n    }\n\nPlan: 1 to add, 0 to change, 1 to destroy.\n',
      }),
    ),
    changes_present: t.Optional(
      t.Boolean({
        description: 'Whether or not infrastructure changes were detected during task inspection.',
      }),
    ),
    tfc_run_url: t.Optional(
      t.String({
        example: 'https://app.terraform.io/app/my-org/workspaces/my-ws/runs/run-abcDeFgHijk12345',
        description:
          'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorSchema = t.Object(
  { message: t.String({ example: 'this is an error message' }) },
  { additionalProperties: false },
)

export const TaskResponseSchema = t.Object(
  {
    task: t.Optional(TaskSchema),
    request_id: RequestIDSchema,
    run: t.Optional(RunSchema),
    error: t.Optional(ErrorSchema),
  },
  { additionalProperties: false },
)

export const TaskDeleteResponseSchema = t.Object(
  { request_id: RequestIDSchema, error: t.Optional(ErrorSchema) },
  { additionalProperties: false },
)

export const ErrorResponseSchema = t.Object({ error: ErrorSchema, request_id: RequestIDSchema })

export const HealthCheckResponseSchema = t.Object(
  { error: t.Optional(ErrorSchema) },
  { additionalProperties: false },
)
