import { Effect, Schema } from 'effect'

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'the id of the CTS instance',
      jsonSchemaExamples: ['cts-01'],
    }),
    service_name: Schema.String.annotate({
      description: 'the service name of the CTS instance',
      jsonSchemaExamples: ['consul-terraform-sync'],
    }),
    healthy: Schema.Boolean.annotate({
      description: 'the health status of the cts instance',
      jsonSchemaExamples: [true],
    }),
    leader: Schema.Boolean.annotate({
      description: 'boolean true if CTS instance is a cluster leader, false otherwise',
      jsonSchemaExamples: [true],
    }),
    address: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the address if this instance is the CTS leader, empty otherwise',
        jsonSchemaExamples: ['cts-01.example.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'service_name', 'healthy', 'leader', 'address'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const RequestIDSchema = Schema.String.check(Schema.isUUID())
  .annotate({ jsonSchemaExamples: ['bb63cd70-8f45-4f42-b27b-bc2a6f4931e6'] })
  .annotate({ identifier: 'RequestID' })

export type RequestID = Schema.Schema.Type<typeof RequestIDSchema>

export const ClusterStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    cluster_name: Schema.String.annotate({
      description: 'the name of the CTS cluster',
      jsonSchemaExamples: ['cluster-a'],
    }),
    members: Schema.Array(MemberSchema).annotate({
      description: 'the list of CTS instances which are part of this cluster',
      jsonSchemaExamples: [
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cluster_name', 'members', 'request_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ClusterStatusResponse' })

export type ClusterStatusResponse = Schema.Schema.Type<typeof ClusterStatusResponseSchema>

export const VariableMapSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({ description: "The map of variables that are provided to the task's module." })
  .annotate({ identifier: 'VariableMap' })

export type VariableMap = Schema.Schema.Type<typeof VariableMapSchema>

export const BufferPeriodSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the buffer period is enabled or disabled. Defaults to the global buffer period configured for CTS.',
        jsonSchemaExamples: [true],
      }),
    ),
    max: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The maximum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        jsonSchemaExamples: ['5s'],
      }),
    ),
    min: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The minimum period of time to wait after changes are detected before triggering the task. Defaults to the global buffer period configured for CTS.',
        jsonSchemaExamples: ['20s'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'max', 'min'].includes(key)),
    ),
  )
  .annotate({ description: 'The buffer period for triggering task execution.' })
  .annotate({ identifier: 'BufferPeriod' })

export type BufferPeriod = Schema.Schema.Type<typeof BufferPeriodSchema>

export const CatalogServicesConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    datacenter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dc1'] })),
    regexp: Schema.String.annotate({ jsonSchemaExamples: ['web.*'] }),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
    node_meta: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        jsonSchemaExamples: [{ key: 'value' }],
      }),
    ),
    use_as_module_input: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({ jsonSchemaExamples: [false] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['datacenter', 'regexp', 'namespace', 'node_meta', 'use_as_module_input'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CatalogServicesCondition' })

export type CatalogServicesCondition = Schema.Schema.Type<typeof CatalogServicesConditionSchema>

export const ServicesConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    regexp: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['web.*'] })),
    names: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['web', 'api']] }),
    ),
    filter: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['\\"test\\" in Service.Tags'] }),
    ),
    datacenter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dc1'] })),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
    cts_user_defined_meta: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
    ),
    use_as_module_input: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({ jsonSchemaExamples: [false] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'regexp',
          'names',
          'filter',
          'datacenter',
          'namespace',
          'cts_user_defined_meta',
          'use_as_module_input',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServicesCondition' })

export type ServicesCondition = Schema.Schema.Type<typeof ServicesConditionSchema>

export const ConsulKVConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    path: Schema.String.annotate({ jsonSchemaExamples: ['my-key'] }),
    recurse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      jsonSchemaExamples: [false],
    }),
    datacenter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dc1'] })),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
    use_as_module_input: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({ jsonSchemaExamples: [false] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['path', 'recurse', 'datacenter', 'namespace', 'use_as_module_input'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ConsulKVCondition' })

export type ConsulKVCondition = Schema.Schema.Type<typeof ConsulKVConditionSchema>

export const ScheduleConditionSchema = Schema.StructWithRest(
  Schema.Struct({ cron: Schema.String.annotate({ jsonSchemaExamples: ['* * * * Mon'] }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['cron'].includes(key))))
  .annotate({ identifier: 'ScheduleCondition' })

export type ScheduleCondition = Schema.Schema.Type<typeof ScheduleConditionSchema>

export const ConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    catalog_services: Schema.optionalKey(CatalogServicesConditionSchema),
    services: Schema.optionalKey(ServicesConditionSchema),
    consul_kv: Schema.optionalKey(ConsulKVConditionSchema),
    schedule: Schema.optionalKey(ScheduleConditionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['catalog_services', 'services', 'consul_kv', 'schedule'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The condition on which to trigger the task to execute. If the task has the deprecated services field configured as a module input, it is represented here as condition.services.',
  })
  .annotate({ identifier: 'Condition' })

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const ServicesModuleInputSchema = Schema.StructWithRest(
  Schema.Struct({
    regexp: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['web.*'] })),
    names: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['web', 'api']] }),
    ),
    filter: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['\\"test\\" in Service.Tags'] }),
    ),
    datacenter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dc1'] })),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
    cts_user_defined_meta: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['regexp', 'names', 'filter', 'datacenter', 'namespace', 'cts_user_defined_meta'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServicesModuleInput' })

export type ServicesModuleInput = Schema.Schema.Type<typeof ServicesModuleInputSchema>

export const ConsulKVModuleInputSchema = Schema.StructWithRest(
  Schema.Struct({
    path: Schema.String.annotate({ jsonSchemaExamples: ['my-key'] }),
    recurse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      jsonSchemaExamples: [false],
    }),
    datacenter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dc1'] })),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['path', 'recurse', 'datacenter', 'namespace'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ConsulKVModuleInput' })

export type ConsulKVModuleInput = Schema.Schema.Type<typeof ConsulKVModuleInputSchema>

export const ModuleInputSchema = Schema.StructWithRest(
  Schema.Struct({
    services: Schema.optionalKey(ServicesModuleInputSchema),
    consul_kv: Schema.optionalKey(ConsulKVModuleInputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['services', 'consul_kv'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The additional module input(s) that the tasks provides to the Terraform module on execution. If the task has the deprecated services field configured as a module input, it is represented here as module_input.services.',
  })
  .annotate({ identifier: 'ModuleInput' })

export type ModuleInput = Schema.Schema.Type<typeof ModuleInputSchema>

export const TerraformCloudWorkspaceSchema = Schema.StructWithRest(
  Schema.Struct({
    execution_mode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Enterprise only. Execution mode to set for the Terraform Cloud workspace associated with the task. Can only be "remote" or "agent". Defaults to "remote".',
        jsonSchemaExamples: ['agent'],
      }),
    ),
    agent_pool_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Enterprise only. Agent pool ID to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        jsonSchemaExamples: ['apool-123'],
      }),
    ),
    agent_pool_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Enterprise only. Name of agent pool to set for the Terraform Cloud workspace associated with the task when the execution mode is "agent". Either agent_pool_id or agent_pool_name is required if execution mode is "agent". If both are set, then agent_pool_id takes precedence.',
        jsonSchemaExamples: ['test_agent_pool'],
      }),
    ),
    terraform_version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        jsonSchemaExamples: ['1.0.0'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['execution_mode', 'agent_pool_id', 'agent_pool_name', 'terraform_version'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Enterprise only. Configuration values to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver.',
  })
  .annotate({ identifier: 'TerraformCloudWorkspace' })

export type TerraformCloudWorkspace = Schema.Schema.Type<typeof TerraformCloudWorkspaceSchema>

export const TaskSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The human readable text to describe the task.',
        jsonSchemaExamples: ['an example task'],
      }),
    ),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether the task is enabled or disabled from executing.',
      jsonSchemaExamples: [true],
    }),
    name: Schema.String.annotate({
      description: 'The unique name of the task.',
      jsonSchemaExamples: ['taskA'],
    }),
    providers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "The list of provider names that the task's module uses.",
        jsonSchemaExamples: [[]],
      }),
    ),
    module: Schema.String.annotate({
      description: 'The location of the Terraform module.',
      jsonSchemaExamples: ['org/example/module'],
    }),
    variables: Schema.optionalKey(VariableMapSchema),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The version of the configured module that the task uses. Defaults to the latest version if not set.',
        jsonSchemaExamples: ['1.0.0'],
      }),
    ),
    buffer_period: Schema.optionalKey(BufferPeriodSchema),
    condition: ConditionSchema,
    module_input: Schema.optionalKey(ModuleInputSchema),
    terraform_version: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated, use task.terraform_cloud_workspace.terraform_version instead. Enterprise only. The version of Terraform to use for the Terraform Cloud workspace associated with the task. This is only available when used with the Terraform Cloud driver. Defaults to the latest compatible version if not set.',
        jsonSchemaExamples: ['1.0.0'],
      }),
    ),
    terraform_cloud_workspace: Schema.optionalKey(TerraformCloudWorkspaceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'enabled',
          'name',
          'providers',
          'module',
          'variables',
          'version',
          'buffer_period',
          'condition',
          'module_input',
          'terraform_version',
          'terraform_cloud_workspace',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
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
  .annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TaskRequestSchema = Schema.StructWithRest(Schema.Struct({ task: TaskSchema }), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['task'].includes(key))))
  .annotate({ identifier: 'TaskRequest' })

export type TaskRequest = Schema.Schema.Type<typeof TaskRequestSchema>

export const TasksResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
    request_id: RequestIDSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['tasks', 'request_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TasksResponse' })

export type TasksResponse = Schema.Schema.Type<typeof TasksResponseSchema>

export const RunSchema = Schema.StructWithRest(
  Schema.Struct({
    plan: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: [
          'module.test-task.local_file.greeting_services: Refreshing state... [id=2d5049b47d16d9c4d15cc59950fdd3de24b79716]\nmodule.test-task.local_file.greeting: Refreshing state... [id=69342c5c39e5ae5f0077aecc32c0f81811fb8193]\n\nTerraform used the selected providers to generate the following execution\nplan. Resource actions are indicated with the following symbols:\n-/+ destroy and then create replacement\n\nTerraform will perform the following actions:\n\n  # module.test-task.local_file.greeting_services must be replaced\n-/+ resource "local_file" "greeting_services" {\n      ~ content              = <<-EOT # forces replacement\n          - Hello, api!\n            Hello, web!\n            Hello, web!\n        EOT\n      ~ id                   = "2d5049b47d16d9c4d15cc59950fdd3de24b79716" -> (known after apply)\n        # (3 unchanged attributes hidden)\n    }\n\nPlan: 1 to add, 0 to change, 1 to destroy.\n',
        ],
      }),
    ),
    changes_present: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not infrastructure changes were detected during task inspection.',
      }),
    ),
    tfc_run_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Enterprise only. URL of Terraform Cloud run that corresponds to the task run.',
        jsonSchemaExamples: [
          'https://app.terraform.io/app/my-org/workspaces/my-ws/runs/run-abcDeFgHijk12345',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['plan', 'changes_present', 'tfc_run_url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Run' })

export type Run = Schema.Schema.Type<typeof RunSchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({ jsonSchemaExamples: ['this is an error message'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const TaskResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    task: Schema.optionalKey(TaskSchema),
    request_id: RequestIDSchema,
    run: Schema.optionalKey(RunSchema),
    error: Schema.optionalKey(ErrorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['task', 'request_id', 'run', 'error'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TaskResponse' })

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TaskDeleteResponseSchema = Schema.StructWithRest(
  Schema.Struct({ request_id: RequestIDSchema, error: Schema.optionalKey(ErrorSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['request_id', 'error'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TaskDeleteResponse' })

export type TaskDeleteResponse = Schema.Schema.Type<typeof TaskDeleteResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: ErrorSchema,
  request_id: RequestIDSchema,
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = Schema.StructWithRest(
  Schema.Struct({ error: Schema.optionalKey(ErrorSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => ['request_id'].every((key) => key in input)),
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))),
  )
  .annotate({ identifier: 'HealthCheckResponse' })

export type HealthCheckResponse = Schema.Schema.Type<typeof HealthCheckResponseSchema>
