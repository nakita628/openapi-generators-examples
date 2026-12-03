import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MemberSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('the id of the CTS instance'),
    v.metadata({ examples: ['cts-01'] }),
  ),
  service_name: v.pipe(
    v.string(),
    v.description('the service name of the CTS instance'),
    v.metadata({ examples: ['consul-terraform-sync'] }),
  ),
  healthy: v.pipe(
    v.boolean(),
    v.description('the health status of the cts instance'),
    v.metadata({ examples: [true] }),
  ),
  leader: v.pipe(
    v.boolean(),
    v.description('boolean true if CTS instance is a cluster leader, false otherwise'),
    v.metadata({ examples: [true] }),
  ),
  address: v.optional(
    v.pipe(
      v.string(),
      v.description('the address if this instance is the CTS leader, empty otherwise'),
      v.metadata({ examples: ['cts-01.example.com'] }),
    ),
  ),
})

export type Member = v.InferOutput<typeof MemberSchema>

export const RequestIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['bb63cd70-8f45-4f42-b27b-bc2a6f4931e6'] }),
)

export type RequestID = v.InferOutput<typeof RequestIDSchema>

export const ClusterStatusResponseSchema = v.strictObject({
  cluster_name: v.pipe(
    v.string(),
    v.description('the name of the CTS cluster'),
    v.metadata({ examples: ['cluster-a'] }),
  ),
  members: v.pipe(
    v.array(MemberSchema),
    v.description('the list of CTS instances which are part of this cluster'),
    v.metadata({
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
  ),
  request_id: RequestIDSchema,
})

export type ClusterStatusResponse = v.InferOutput<typeof ClusterStatusResponseSchema>

export const VariableMapSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description("The map of variables that are provided to the task's module."),
)

export type VariableMap = v.InferOutput<typeof VariableMapSchema>

export const BufferPeriodSchema = v.pipe(
  v.partial(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
        ),
        v.metadata({ examples: [true] }),
      ),
      max: v.pipe(
        v.string(),
        v.description(
          'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        ),
        v.metadata({ examples: ['5s'] }),
      ),
      min: v.pipe(
        v.string(),
        v.description(
          'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        ),
        v.metadata({ examples: ['20s'] }),
      ),
    }),
  ),
  v.description('The buffer period for triggering task execution.'),
)

export type BufferPeriod = v.InferOutput<typeof BufferPeriodSchema>

export const CatalogServicesConditionSchema = v.strictObject({
  datacenter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['dc1'] }))),
  regexp: v.pipe(v.string(), v.metadata({ examples: ['web.*'] })),
  namespace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
  node_meta: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ key: 'value' }] })),
  ),
  use_as_module_input: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
})

export type CatalogServicesCondition = v.InferOutput<typeof CatalogServicesConditionSchema>

export const ServicesConditionSchema = v.strictObject({
  regexp: v.optional(v.pipe(v.string(), v.metadata({ examples: ['web.*'] }))),
  names: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['web', 'api']] }))),
  filter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['\\"test\\" in Service.Tags'] }))),
  datacenter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['dc1'] }))),
  namespace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
  cts_user_defined_meta: v.optional(v.record(v.string(), v.nullable(v.string()))),
  use_as_module_input: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
})

export type ServicesCondition = v.InferOutput<typeof ServicesConditionSchema>

export const ConsulKVConditionSchema = v.strictObject({
  path: v.pipe(v.string(), v.metadata({ examples: ['my-key'] })),
  recurse: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  datacenter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['dc1'] }))),
  namespace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
  use_as_module_input: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
})

export type ConsulKVCondition = v.InferOutput<typeof ConsulKVConditionSchema>

export const ScheduleConditionSchema = v.strictObject({
  cron: v.pipe(v.string(), v.metadata({ examples: ['* * * * Mon'] })),
})

export type ScheduleCondition = v.InferOutput<typeof ScheduleConditionSchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.strictObject({
      catalog_services: CatalogServicesConditionSchema,
      services: ServicesConditionSchema,
      consul_kv: ConsulKVConditionSchema,
      schedule: ScheduleConditionSchema,
    }),
  ),
  v.description(
    'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
  ),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ServicesModuleInputSchema = v.partial(
  v.strictObject({
    regexp: v.pipe(v.string(), v.metadata({ examples: ['web.*'] })),
    names: v.pipe(v.array(v.string()), v.metadata({ examples: [['web', 'api']] })),
    filter: v.pipe(v.string(), v.metadata({ examples: ['\\"test\\" in Service.Tags'] })),
    datacenter: v.pipe(v.string(), v.metadata({ examples: ['dc1'] })),
    namespace: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
    cts_user_defined_meta: v.record(v.string(), v.string()),
  }),
)

export type ServicesModuleInput = v.InferOutput<typeof ServicesModuleInputSchema>

export const ConsulKVModuleInputSchema = v.strictObject({
  path: v.pipe(v.string(), v.metadata({ examples: ['my-key'] })),
  recurse: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  datacenter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['dc1'] }))),
  namespace: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
})

export type ConsulKVModuleInput = v.InferOutput<typeof ConsulKVModuleInputSchema>

export const ModuleInputSchema = v.pipe(
  v.partial(
    v.strictObject({ services: ServicesModuleInputSchema, consul_kv: ConsulKVModuleInputSchema }),
  ),
  v.description(
    'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
  ),
)

export type ModuleInput = v.InferOutput<typeof ModuleInputSchema>

export const TerraformCloudWorkspaceSchema = v.pipe(
  v.partial(
    v.strictObject({
      execution_mode: v.pipe(
        v.string(),
        v.description(
          'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
        ),
        v.metadata({ examples: ['agent'] }),
      ),
      agent_pool_id: v.pipe(
        v.string(),
        v.description(
          'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        ),
        v.metadata({ examples: ['apool-123'] }),
      ),
      agent_pool_name: v.pipe(
        v.string(),
        v.description(
          'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        ),
        v.metadata({ examples: ['test_agent_pool'] }),
      ),
      terraform_version: v.pipe(
        v.string(),
        v.description(
          'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        ),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    }),
  ),
  v.description(
    'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
  ),
)

export type TerraformCloudWorkspace = v.InferOutput<typeof TerraformCloudWorkspaceSchema>

export const TaskSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The human readable text to describe the task.'),
        v.metadata({ examples: ['an example task'] }),
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the task is enabled or disabled from executing.'),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The unique name of the task.'),
      v.metadata({ examples: ['taskA'] }),
    ),
    providers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("The list of provider names that the task's module uses."),
        v.metadata({ examples: [[]] }),
      ),
    ),
    module: v.pipe(
      v.string(),
      v.description('The location of the Terraform module.'),
      v.metadata({ examples: ['org/example/module'] }),
    ),
    variables: v.optional(VariableMapSchema),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The version of the configured module that the task uses. Defaults to the latest version if not set.',
        ),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    ),
    buffer_period: v.optional(BufferPeriodSchema),
    condition: ConditionSchema,
    module_input: v.optional(ModuleInputSchema),
    terraform_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        ),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    ),
    terraform_cloud_workspace: v.optional(TerraformCloudWorkspaceSchema),
  }),
  v.metadata({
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
  }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TaskRequestSchema = v.strictObject({ task: TaskSchema })

export type TaskRequest = v.InferOutput<typeof TaskRequestSchema>

export const TasksResponseSchema = v.strictObject({
  tasks: v.optional(v.array(TaskSchema)),
  request_id: RequestIDSchema,
})

export type TasksResponse = v.InferOutput<typeof TasksResponseSchema>

export const RunSchema = v.partial(
  v.strictObject({
    plan: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'module.test-task.local_file.greeting_services: Refreshing state... [id=2d5049b47d16d9c4d15cc59950fdd3de24b79716]\nmodule.test-task.local_file.greeting: Refreshing state... [id=69342c5c39e5ae5f0077aecc32c0f81811fb8193]\n\nTerraform used the selected providers to generate the following execution\nplan. Resource actions are indicated with the following symbols:\n-/+ destroy and then create replacement\n\nTerraform will perform the following actions:\n\n  # module.test-task.local_file.greeting_services must be replaced\n-/+ resource "local_file" "greeting_services" {\n      ~ content              = <<-EOT # forces replacement\n          - Hello, api!\n            Hello, web!\n            Hello, web!\n        EOT\n      ~ id                   = "2d5049b47d16d9c4d15cc59950fdd3de24b79716" -> (known after apply)\n        # (3 unchanged attributes hidden)\n    }\n\nPlan: 1 to add, 0 to change, 1 to destroy.\n',
        ],
      }),
    ),
    changes_present: v.pipe(
      v.boolean(),
      v.description('Whether or not infrastructure changes were detected during task inspection.'),
    ),
    tfc_run_url: v.pipe(
      v.string(),
      v.description(
        'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
      ),
      v.metadata({
        examples: [
          'https://app.terraform.io/app/my-org/workspaces/my-ws/runs/run-abcDeFgHijk12345',
        ],
      }),
    ),
  }),
)

export type Run = v.InferOutput<typeof RunSchema>

export const ErrorSchema = v.strictObject({
  message: v.pipe(v.string(), v.metadata({ examples: ['this is an error message'] })),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const TaskResponseSchema = v.strictObject({
  task: v.optional(TaskSchema),
  request_id: RequestIDSchema,
  run: v.optional(RunSchema),
  error: v.optional(ErrorSchema),
})

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TaskDeleteResponseSchema = v.strictObject({
  request_id: RequestIDSchema,
  error: v.optional(ErrorSchema),
})

export type TaskDeleteResponse = v.InferOutput<typeof TaskDeleteResponseSchema>

export const ErrorResponseSchema = v.object({ error: ErrorSchema, request_id: RequestIDSchema })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = v.pipe(
  v.strictObject({ error: v.optional(ErrorSchema) }),
  v.check((input) => ['request_id'].every((key) => key in input)),
)

export type HealthCheckResponse = v.InferOutput<typeof HealthCheckResponseSchema>

export const getV1StatusClusterHandler = defineHandler({ response: ClusterStatusResponseSchema })

export const getV1HealthHandler = defineHandler({ response: HealthCheckResponseSchema })

export const getV1TasksHandler = defineHandler({ response: TasksResponseSchema })

export const postV1TasksHandler = defineHandler({
  query: v.partial(v.object({ run: v.picklist(['now', 'inspect']) })),
  json: TaskRequestSchema,
  response: TaskResponseSchema,
})

export const getV1TasksNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }),
  response: TaskResponseSchema,
})

export const deleteV1TasksNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }),
  response: TaskDeleteResponseSchema,
})
