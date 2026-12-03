import * as z from 'zod'

export const MemberSchema = z
  .strictObject({
    id: z.string().meta({ description: 'the id of the CTS instance', examples: ['cts-01'] }),
    service_name: z
      .string()
      .meta({
        description: 'the service name of the CTS instance',
        examples: ['consul-terraform-sync'],
      }),
    healthy: z
      .boolean()
      .meta({ description: 'the health status of the cts instance', examples: [true] }),
    leader: z
      .boolean()
      .meta({
        description: 'boolean true if CTS instance is a cluster leader, false otherwise',
        examples: [true],
      }),
    address: z
      .string()
      .meta({
        description: 'the address if this instance is the CTS leader, empty otherwise',
        examples: ['cts-01.example.com'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const RequestIDSchema = z
  .uuid()
  .meta({ examples: ['bb63cd70-8f45-4f42-b27b-bc2a6f4931e6'] })
  .meta({ ref: 'RequestID' })

export type RequestID = z.infer<typeof RequestIDSchema>

export const ClusterStatusResponseSchema = z
  .strictObject({
    cluster_name: z
      .string()
      .meta({ description: 'the name of the CTS cluster', examples: ['cluster-a'] }),
    members: z.array(MemberSchema).meta({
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
  })
  .meta({ ref: 'ClusterStatusResponse' })

export type ClusterStatusResponse = z.infer<typeof ClusterStatusResponseSchema>

export const VariableMapSchema = z
  .record(z.string(), z.string())
  .meta({ description: "The map of variables that are provided to the task's module." })
  .meta({ ref: 'VariableMap' })

export type VariableMap = z.infer<typeof VariableMapSchema>

export const BufferPeriodSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
        examples: [true],
      })
      .exactOptional(),
    max: z
      .string()
      .meta({
        description:
          'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        examples: ['5s'],
      })
      .exactOptional(),
    min: z
      .string()
      .meta({
        description:
          'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        examples: ['20s'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The buffer period for triggering task execution.' })
  .meta({ ref: 'BufferPeriod' })

export type BufferPeriod = z.infer<typeof BufferPeriodSchema>

export const CatalogServicesConditionSchema = z
  .strictObject({
    datacenter: z
      .string()
      .meta({ examples: ['dc1'] })
      .exactOptional(),
    regexp: z.string().meta({ examples: ['web.*'] }),
    namespace: z
      .string()
      .meta({ examples: ['default'] })
      .exactOptional(),
    node_meta: z
      .record(z.string(), z.string())
      .meta({ examples: [{ key: 'value' }] })
      .exactOptional(),
    use_as_module_input: z
      .boolean()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'CatalogServicesCondition' })

export type CatalogServicesCondition = z.infer<typeof CatalogServicesConditionSchema>

export const ServicesConditionSchema = z
  .strictObject({
    regexp: z
      .string()
      .meta({ examples: ['web.*'] })
      .exactOptional(),
    names: z
      .array(z.string())
      .meta({ examples: [['web', 'api']] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['\\"test\\" in Service.Tags'] })
      .exactOptional(),
    datacenter: z
      .string()
      .meta({ examples: ['dc1'] })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ examples: ['default'] })
      .exactOptional(),
    cts_user_defined_meta: z.record(z.string(), z.string().nullable()).exactOptional(),
    use_as_module_input: z
      .boolean()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'ServicesCondition' })

export type ServicesCondition = z.infer<typeof ServicesConditionSchema>

export const ConsulKVConditionSchema = z
  .strictObject({
    path: z.string().meta({ examples: ['my-key'] }),
    recurse: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    datacenter: z
      .string()
      .meta({ examples: ['dc1'] })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ examples: ['default'] })
      .exactOptional(),
    use_as_module_input: z
      .boolean()
      .default(true)
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'ConsulKVCondition' })

export type ConsulKVCondition = z.infer<typeof ConsulKVConditionSchema>

export const ScheduleConditionSchema = z
  .strictObject({ cron: z.string().meta({ examples: ['* * * * Mon'] }) })
  .meta({ ref: 'ScheduleCondition' })

export type ScheduleCondition = z.infer<typeof ScheduleConditionSchema>

export const ConditionSchema = z
  .strictObject({
    catalog_services: CatalogServicesConditionSchema.exactOptional(),
    services: ServicesConditionSchema.exactOptional(),
    consul_kv: ConsulKVConditionSchema.exactOptional(),
    schedule: ScheduleConditionSchema.exactOptional(),
  })
  .meta({
    description:
      'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
  })
  .meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const ServicesModuleInputSchema = z
  .strictObject({
    regexp: z
      .string()
      .meta({ examples: ['web.*'] })
      .exactOptional(),
    names: z
      .array(z.string())
      .meta({ examples: [['web', 'api']] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['\\"test\\" in Service.Tags'] })
      .exactOptional(),
    datacenter: z
      .string()
      .meta({ examples: ['dc1'] })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ examples: ['default'] })
      .exactOptional(),
    cts_user_defined_meta: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'ServicesModuleInput' })

export type ServicesModuleInput = z.infer<typeof ServicesModuleInputSchema>

export const ConsulKVModuleInputSchema = z
  .strictObject({
    path: z.string().meta({ examples: ['my-key'] }),
    recurse: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    datacenter: z
      .string()
      .meta({ examples: ['dc1'] })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ examples: ['default'] })
      .exactOptional(),
  })
  .meta({ ref: 'ConsulKVModuleInput' })

export type ConsulKVModuleInput = z.infer<typeof ConsulKVModuleInputSchema>

export const ModuleInputSchema = z
  .strictObject({
    services: ServicesModuleInputSchema.exactOptional(),
    consul_kv: ConsulKVModuleInputSchema.exactOptional(),
  })
  .meta({
    description:
      'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
  })
  .meta({ ref: 'ModuleInput' })

export type ModuleInput = z.infer<typeof ModuleInputSchema>

export const TerraformCloudWorkspaceSchema = z
  .strictObject({
    execution_mode: z
      .string()
      .meta({
        description:
          'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
        examples: ['agent'],
      })
      .exactOptional(),
    agent_pool_id: z
      .string()
      .meta({
        description:
          'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        examples: ['apool-123'],
      })
      .exactOptional(),
    agent_pool_name: z
      .string()
      .meta({
        description:
          'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        examples: ['test_agent_pool'],
      })
      .exactOptional(),
    terraform_version: z
      .string()
      .meta({
        description:
          'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        examples: ['1.0.0'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
  })
  .meta({ ref: 'TerraformCloudWorkspace' })

export type TerraformCloudWorkspace = z.infer<typeof TerraformCloudWorkspaceSchema>

export const TaskSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'The human readable text to describe the task.',
        examples: ['an example task'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({
        description: 'Whether the task is enabled or disabled from executing.',
        examples: [true],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The unique name of the task.', examples: ['taskA'] }),
    providers: z
      .array(z.string())
      .meta({
        description: "The list of provider names that the task's module uses.",
        examples: [[]],
      })
      .exactOptional(),
    module: z
      .string()
      .meta({
        description: 'The location of the Terraform module.',
        examples: ['org/example/module'],
      }),
    variables: VariableMapSchema.exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version of the configured module that the task uses. Defaults to the latest version if not set.',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    buffer_period: BufferPeriodSchema.exactOptional(),
    condition: ConditionSchema,
    module_input: ModuleInputSchema.exactOptional(),
    terraform_version: z
      .string()
      .meta({
        description:
          'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    terraform_cloud_workspace: TerraformCloudWorkspaceSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const TaskRequestSchema = z.strictObject({ task: TaskSchema }).meta({ ref: 'TaskRequest' })

export type TaskRequest = z.infer<typeof TaskRequestSchema>

export const TasksResponseSchema = z
  .strictObject({ tasks: z.array(TaskSchema).exactOptional(), request_id: RequestIDSchema })
  .meta({ ref: 'TasksResponse' })

export type TasksResponse = z.infer<typeof TasksResponseSchema>

export const RunSchema = z
  .strictObject({
    plan: z
      .string()
      .meta({
        examples: [
          'module.test-task.local_file.greeting_services: Refreshing state... [id=2d5049b47d16d9c4d15cc59950fdd3de24b79716]\nmodule.test-task.local_file.greeting: Refreshing state... [id=69342c5c39e5ae5f0077aecc32c0f81811fb8193]\n\nTerraform used the selected providers to generate the following execution\nplan. Resource actions are indicated with the following symbols:\n-/+ destroy and then create replacement\n\nTerraform will perform the following actions:\n\n  # module.test-task.local_file.greeting_services must be replaced\n-/+ resource "local_file" "greeting_services" {\n      ~ content              = <<-EOT # forces replacement\n          - Hello, api!\n            Hello, web!\n            Hello, web!\n        EOT\n      ~ id                   = "2d5049b47d16d9c4d15cc59950fdd3de24b79716" -> (known after apply)\n        # (3 unchanged attributes hidden)\n    }\n\nPlan: 1 to add, 0 to change, 1 to destroy.\n',
        ],
      })
      .exactOptional(),
    changes_present: z
      .boolean()
      .meta({
        description: 'Whether or not infrastructure changes were detected during task inspection.',
      })
      .exactOptional(),
    tfc_run_url: z
      .string()
      .meta({
        description:
          'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
        examples: [
          'https://app.terraform.io/app/my-org/workspaces/my-ws/runs/run-abcDeFgHijk12345',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Run' })

export type Run = z.infer<typeof RunSchema>

export const ErrorSchema = z
  .strictObject({ message: z.string().meta({ examples: ['this is an error message'] }) })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const TaskResponseSchema = z
  .strictObject({
    task: TaskSchema.exactOptional(),
    request_id: RequestIDSchema,
    run: RunSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .meta({ ref: 'TaskResponse' })

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TaskDeleteResponseSchema = z
  .strictObject({ request_id: RequestIDSchema, error: ErrorSchema.exactOptional() })
  .meta({ ref: 'TaskDeleteResponse' })

export type TaskDeleteResponse = z.infer<typeof TaskDeleteResponseSchema>

export const ErrorResponseSchema = z
  .object({ error: ErrorSchema, request_id: RequestIDSchema })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = z
  .strictObject({ error: ErrorSchema.exactOptional() })
  .refine((val) => ['request_id'].every((key) => key in val))
  .meta({ ref: 'HealthCheckResponse' })

export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>
