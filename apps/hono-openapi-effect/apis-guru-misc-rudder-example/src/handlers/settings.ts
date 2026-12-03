import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      description: 'Get the current value of all the settings',
      operationId: 'getAllSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getAllSettings').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      settings: Schema.Struct({
                        allowed_networks: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              allowed_networks: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.annotate({
                                    description:
                                      'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                                    jsonSchemaExamples: ['192.168.40.0/24'],
                                  }),
                                ).annotate({ description: 'List of allowed networks' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Rudder id of the policy server',
                                  jsonSchemaExamples: ['root'],
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'List of allowed networks for each policy server (root and relays)',
                          }),
                        ),
                        change_message_prompt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Explanation to display',
                            jsonSchemaExamples: ['Please provide a reason for this change'],
                          }),
                        ),
                        display_recent_changes_graphs: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Display changes graphs',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        enable_change_message: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Enable change audit logs',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        enable_change_request: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Enable Change Requests',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        enable_javascript_directives: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Enable script evaluation in Directives',
                            jsonSchemaExamples: ['enabled'],
                          }),
                        ),
                        enable_self_deployment: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow self deployment',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        enable_self_validation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow self validation',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        first_run_hour: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'First agent run time - hour',
                            jsonSchemaExamples: [0],
                          }),
                        ),
                        first_run_minute: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'First agent run time - minute',
                            jsonSchemaExamples: [0],
                          }),
                        ),
                        global_policy_mode: Schema.optionalKey(
                          Schema.Literals(['enforce', 'audit']).annotate({
                            description: 'Define the default setting for global policy mode',
                            jsonSchemaExamples: ['enforce'],
                          }),
                        ),
                        global_policy_mode_overridable: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow overrides on this default setting',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        heartbeat_frequency: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                            jsonSchemaExamples: [10],
                          }),
                        ),
                        mandatory_change_message: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Make message mandatory',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        modified_file_ttl: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of days to retain modified files',
                            jsonSchemaExamples: [7],
                          }),
                        ),
                        node_accept_duplicated_hostname: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                          jsonSchemaExamples: [false],
                        }),
                        node_onaccept_default_policyMode: Schema.optionalKey(
                          Schema.Literals(['default', 'enforce', 'audit']).annotate({
                            description: 'Default policy mode for accepted node',
                            jsonSchemaExamples: ['default'],
                          }),
                        ),
                        node_onaccept_default_state: Schema.optionalKey(
                          Schema.Literals([
                            'enabled',
                            'ignored',
                            'empty-policies',
                            'initializing',
                            'preparing-eol',
                          ]).annotate({
                            description:
                              'Set default state for node when they are accepted within Rudder',
                            jsonSchemaExamples: ['enabled'],
                          }),
                        ),
                        output_file_ttl: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of days to retain agent output files',
                            jsonSchemaExamples: [7],
                          }),
                        ),
                        relay_server_synchronization_method: Schema.optionalKey(
                          Schema.Literals(['classic', 'rsync', 'disabled']).annotate({
                            description:
                              'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                            jsonSchemaExamples: ['classic'],
                          }),
                        ),
                        relay_server_synchronize_policies: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        relay_server_synchronize_shared_files: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                          }),
                        ),
                        reporting_mode: Schema.optionalKey(
                          Schema.Literals([
                            'full-compliance',
                            'changes-only',
                            'reports-disabled',
                          ]).annotate({
                            description: 'Compliance reporting mode',
                            jsonSchemaExamples: ['full-compliance'],
                          }),
                        ),
                        require_time_synchronization: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require time synchronization between nodes and policy server',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        rudder_compute_changes: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({
                          description: 'Compute list of changes (repaired reports) per rule',
                        }),
                        rudder_compute_dyngroups_max_parallelism: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('1')),
                        ).annotate({
                          description:
                            'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                        }),
                        rudder_generation_compute_dyngroups: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({
                          description:
                            'Recompute all dynamic groups at the start of policy generation',
                        }),
                        rudder_generation_continue_on_error: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Policy generation continues on error during NodeConfiguration evaluation',
                        }),
                        rudder_generation_delay: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('0 seconds')),
                        ).annotate({
                          description:
                            'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                        }),
                        rudder_generation_js_timeout: Schema.Number.check(Schema.isInt())
                          .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                          .annotate({
                            description:
                              'Policy generation JS evaluation of directive parameter timeout in seconds',
                          }),
                        rudder_generation_max_parallelism: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('x0.5')),
                        ).annotate({
                          description:
                            'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                        }),
                        rudder_generation_policy: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('all')),
                        ).annotate({
                          description:
                            "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                        }),
                        rudder_report_protocol_default: Schema.optionalKey(
                          Schema.Literals(['HTTPS', 'SYSLOG']).annotate({
                            description: 'Default reporting protocol used',
                            jsonSchemaExamples: ['HTTPS'],
                          }),
                        ),
                        rudder_save_db_compliance_details: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({ description: 'Store all compliance details in database' }),
                        rudder_save_db_compliance_levels: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({ description: 'Store all compliance levels in database' }),
                        rudder_verify_certificates: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description: 'Enforce certificate validation in all HTTPS calls',
                        }),
                        run_frequency: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Agent run schedule - time between agent runs (in minutes)',
                            jsonSchemaExamples: [5],
                          }),
                        ),
                        send_metrics: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Send anonymous usage statistics',
                            jsonSchemaExamples: ['not defined'],
                          }),
                        ),
                        splay_time: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum delay after scheduled run time (random interval)',
                            jsonSchemaExamples: [5],
                          }),
                        ),
                        unexpected_unbound_var_values: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(true)),
                        ).annotate({
                          description:
                            'Allows multiple reports for configuration based on a multivalued variable',
                        }),
                      }),
                    }).annotate({ description: 'Information about the setting' }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'List all settings',
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/allowed_networks/:nodeId',
    describeRoute({
      description: 'Get the list of allowed networks for a policy server',
      operationId: 'getAllowedNetworks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getAllowedNetworks').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      settings: Schema.Struct({
                        allowed_networks: Schema.Array(Schema.Unknown).annotate({
                          description: 'Array of allowed networks',
                          jsonSchemaExamples: [['162.168.1.0/24', '192.168.2.0/24']],
                        }),
                      }),
                    }).annotate({ description: 'Information about the allowed_networks settings' }),
                    id: Schema.String.annotate({
                      description: 'Target policy server ID',
                      jsonSchemaExamples: ['root'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Allowed Networks',
        },
      },
      summary: 'Get allowed networks for a policy server',
      tags: ['Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    describeRoute({
      description: 'Set the list of allowed networks for a policy server',
      operationId: 'setAllowedNetworks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('modifyAllowedNetworks').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        allowed_networks: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'Array of allowed networks',
                            jsonSchemaExamples: [['162.168.1.0/24', '192.168.2.0/24']],
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) => ['settings'].every((key) => key in input)),
                      )
                      .annotate({ description: 'Information about the allowed_networks settings' }),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The id of the modified node' }),
                    ),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Allowed Networks',
        },
      },
      summary: 'Set allowed networks for a policy server',
      tags: ['Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'New value of the allowed networks',
              jsonSchemaExamples: ['enforce'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    describeRoute({
      description: 'Add or delete allowed networks for a policy server',
      operationId: 'modifyAllowedNetworks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('modifySetting').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        allowed_networks: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'Array of allowed networks',
                            jsonSchemaExamples: [['192.168.2.0/24', '192.168.0.0/16']],
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) => ['settings'].every((key) => key in input)),
                      )
                      .annotate({ description: 'Information about the allowed_networks settings' }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Allowed Networks',
        },
      },
      summary: 'Modify allowed networks for a policy server',
      tags: ['Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowed_networks: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'List of networks to add to existing allowed networks for that server',
                  jsonSchemaExamples: [['192.168.2.0/24', '192.168.0.0/16']],
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'List of networks to remove from existing allowed networks for that server',
                  jsonSchemaExamples: [['162.168.1.0/24']],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/:settingId',
    describeRoute({
      description: 'Get the current value of a specific setting',
      operationId: 'getSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getSetting').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        settingId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Id and value of the property',
                            jsonSchemaExamples: ['value'],
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) => ['settings'].every((key) => key in input)),
                      )
                      .annotate({ description: 'Information about the setting' }),
                    id: Schema.String.annotate({
                      description: 'Id of the setting',
                      jsonSchemaExamples: ['global_policy_mode'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Get the value of a setting',
      tags: ['Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/:settingId',
    describeRoute({
      description: 'Set the current value of a specific setting',
      operationId: 'modifySetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('modifySetting').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        settingId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Id and value of the property',
                            jsonSchemaExamples: ['value'],
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) => ['settings'].every((key) => key in input)),
                      )
                      .annotate({ description: 'Information about the setting' }),
                    id: Schema.String.annotate({
                      description: 'Id of the setting',
                      jsonSchemaExamples: ['global_policy_mode'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Settings',
        },
      },
      summary: 'Set the value of a setting',
      tags: ['Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'New value of the setting',
              jsonSchemaExamples: ['enforce'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
