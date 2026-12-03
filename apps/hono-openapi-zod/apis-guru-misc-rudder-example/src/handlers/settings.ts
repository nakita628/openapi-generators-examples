import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  action: z.literal('getAllSettings').meta({ description: 'The id of the action' }),
                  data: z
                    .object({
                      settings: z.object({
                        allowed_networks: z
                          .array(
                            z.object({
                              allowed_networks: z
                                .array(
                                  z
                                    .string()
                                    .meta({
                                      description:
                                        'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                                      examples: ['192.168.40.0/24'],
                                    }),
                                )
                                .meta({ description: 'List of allowed networks' })
                                .exactOptional(),
                              id: z
                                .string()
                                .meta({
                                  description: 'Rudder id of the policy server',
                                  examples: ['root'],
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'List of allowed networks for each policy server (root and relays)',
                          })
                          .exactOptional(),
                        change_message_prompt: z
                          .string()
                          .meta({
                            description: 'Explanation to display',
                            examples: ['Please provide a reason for this change'],
                          })
                          .exactOptional(),
                        display_recent_changes_graphs: z
                          .boolean()
                          .meta({ description: 'Display changes graphs', examples: [true] })
                          .exactOptional(),
                        enable_change_message: z
                          .boolean()
                          .meta({ description: 'Enable change audit logs', examples: [true] })
                          .exactOptional(),
                        enable_change_request: z
                          .boolean()
                          .meta({ description: 'Enable Change Requests', examples: [false] })
                          .exactOptional(),
                        enable_javascript_directives: z
                          .string()
                          .meta({
                            description: 'Enable script evaluation in Directives',
                            examples: ['enabled'],
                          })
                          .exactOptional(),
                        enable_self_deployment: z
                          .boolean()
                          .meta({ description: 'Allow self deployment', examples: [true] })
                          .exactOptional(),
                        enable_self_validation: z
                          .boolean()
                          .meta({ description: 'Allow self validation', examples: [true] })
                          .exactOptional(),
                        first_run_hour: z
                          .int()
                          .meta({ description: 'First agent run time - hour', examples: [0] })
                          .exactOptional(),
                        first_run_minute: z
                          .int()
                          .meta({ description: 'First agent run time - minute', examples: [0] })
                          .exactOptional(),
                        global_policy_mode: z
                          .enum(['enforce', 'audit'])
                          .meta({
                            description: 'Define the default setting for global policy mode',
                            examples: ['enforce'],
                          })
                          .exactOptional(),
                        global_policy_mode_overridable: z
                          .boolean()
                          .meta({
                            description: 'Allow overrides on this default setting',
                            examples: [true],
                          })
                          .exactOptional(),
                        heartbeat_frequency: z
                          .int()
                          .meta({
                            description:
                              'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                            examples: [10],
                          })
                          .exactOptional(),
                        mandatory_change_message: z
                          .boolean()
                          .meta({ description: 'Make message mandatory', examples: [false] })
                          .exactOptional(),
                        modified_file_ttl: z
                          .int()
                          .meta({
                            description: 'Number of days to retain modified files',
                            examples: [7],
                          })
                          .exactOptional(),
                        node_accept_duplicated_hostname: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                            examples: [false],
                          })
                          .exactOptional(),
                        node_onaccept_default_policyMode: z
                          .enum(['default', 'enforce', 'audit'])
                          .meta({
                            description: 'Default policy mode for accepted node',
                            examples: ['default'],
                          })
                          .exactOptional(),
                        node_onaccept_default_state: z
                          .enum([
                            'enabled',
                            'ignored',
                            'empty-policies',
                            'initializing',
                            'preparing-eol',
                          ])
                          .meta({
                            description:
                              'Set default state for node when they are accepted within Rudder',
                            examples: ['enabled'],
                          })
                          .exactOptional(),
                        output_file_ttl: z
                          .int()
                          .meta({
                            description: 'Number of days to retain agent output files',
                            examples: [7],
                          })
                          .exactOptional(),
                        relay_server_synchronization_method: z
                          .enum(['classic', 'rsync', 'disabled'])
                          .meta({
                            description:
                              'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                            examples: ['classic'],
                          })
                          .exactOptional(),
                        relay_server_synchronize_policies: z
                          .boolean()
                          .meta({
                            description:
                              "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                            examples: [true],
                          })
                          .exactOptional(),
                        relay_server_synchronize_shared_files: z
                          .boolean()
                          .meta({
                            description:
                              "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                          })
                          .exactOptional(),
                        reporting_mode: z
                          .enum(['full-compliance', 'changes-only', 'reports-disabled'])
                          .meta({
                            description: 'Compliance reporting mode',
                            examples: ['full-compliance'],
                          })
                          .exactOptional(),
                        require_time_synchronization: z
                          .boolean()
                          .meta({
                            description:
                              'Require time synchronization between nodes and policy server',
                            examples: [true],
                          })
                          .exactOptional(),
                        rudder_compute_changes: z
                          .boolean()
                          .default(true)
                          .meta({
                            description: 'Compute list of changes (repaired reports) per rule',
                          })
                          .exactOptional(),
                        rudder_compute_dyngroups_max_parallelism: z
                          .string()
                          .default('1')
                          .meta({
                            description:
                              'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                          })
                          .exactOptional(),
                        rudder_generation_compute_dyngroups: z
                          .boolean()
                          .default(true)
                          .meta({
                            description:
                              'Recompute all dynamic groups at the start of policy generation',
                          })
                          .exactOptional(),
                        rudder_generation_continue_on_error: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Policy generation continues on error during NodeConfiguration evaluation',
                          })
                          .exactOptional(),
                        rudder_generation_delay: z
                          .string()
                          .default('0 seconds')
                          .meta({
                            description:
                              'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                          })
                          .exactOptional(),
                        rudder_generation_js_timeout: z
                          .int()
                          .default(30)
                          .meta({
                            description:
                              'Policy generation JS evaluation of directive parameter timeout in seconds',
                          })
                          .exactOptional(),
                        rudder_generation_max_parallelism: z
                          .string()
                          .default('x0.5')
                          .meta({
                            description:
                              'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                          })
                          .exactOptional(),
                        rudder_generation_policy: z
                          .string()
                          .default('all')
                          .meta({
                            description:
                              "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                          })
                          .exactOptional(),
                        rudder_report_protocol_default: z
                          .enum(['HTTPS', 'SYSLOG'])
                          .meta({
                            description: 'Default reporting protocol used',
                            examples: ['HTTPS'],
                          })
                          .exactOptional(),
                        rudder_save_db_compliance_details: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Store all compliance details in database' })
                          .exactOptional(),
                        rudder_save_db_compliance_levels: z
                          .boolean()
                          .default(true)
                          .meta({ description: 'Store all compliance levels in database' })
                          .exactOptional(),
                        rudder_verify_certificates: z
                          .boolean()
                          .default(false)
                          .meta({
                            description: 'Enforce certificate validation in all HTTPS calls',
                          })
                          .exactOptional(),
                        run_frequency: z
                          .int()
                          .meta({
                            description:
                              'Agent run schedule - time between agent runs (in minutes)',
                            examples: [5],
                          })
                          .exactOptional(),
                        send_metrics: z
                          .string()
                          .meta({
                            description: 'Send anonymous usage statistics',
                            examples: ['not defined'],
                          })
                          .exactOptional(),
                        splay_time: z
                          .int()
                          .meta({
                            description: 'Maximum delay after scheduled run time (random interval)',
                            examples: [5],
                          })
                          .exactOptional(),
                        unexpected_unbound_var_values: z
                          .boolean()
                          .default(true)
                          .meta({
                            description:
                              'Allows multiple reports for configuration based on a multivalued variable',
                          })
                          .exactOptional(),
                      }),
                    })
                    .meta({ description: 'Information about the setting' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z
                    .literal('getAllowedNetworks')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({
                      settings: z.object({
                        allowed_networks: z
                          .array(z.any())
                          .meta({
                            description: 'Array of allowed networks',
                            examples: [['162.168.1.0/24', '192.168.2.0/24']],
                          }),
                      }),
                    })
                    .meta({ description: 'Information about the allowed_networks settings' }),
                  id: z
                    .string()
                    .meta({ description: 'Target policy server ID', examples: ['root'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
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
                z.object({
                  action: z
                    .literal('modifyAllowedNetworks')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .looseObject({
                      allowed_networks: z
                        .array(z.any())
                        .meta({
                          description: 'Array of allowed networks',
                          examples: [['162.168.1.0/24', '192.168.2.0/24']],
                        })
                        .exactOptional(),
                    })
                    .refine((val) => ['settings'].every((key) => key in val))
                    .meta({ description: 'Information about the allowed_networks settings' }),
                  id: z
                    .string()
                    .meta({ description: 'The id of the modified node' })
                    .exactOptional(),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'json',
      z.object({
        value: z
          .object({})
          .meta({ description: 'New value of the allowed networks', examples: ['enforce'] })
          .exactOptional(),
      }),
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
                z.object({
                  action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
                  data: z
                    .looseObject({
                      allowed_networks: z
                        .array(z.any())
                        .meta({
                          description: 'Array of allowed networks',
                          examples: [['192.168.2.0/24', '192.168.0.0/16']],
                        })
                        .exactOptional(),
                    })
                    .refine((val) => ['settings'].every((key) => key in val))
                    .meta({ description: 'Information about the allowed_networks settings' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'json',
      z.object({
        allowed_networks: z
          .object({
            add: z
              .array(z.any())
              .meta({
                description: 'List of networks to add to existing allowed networks for that server',
                examples: [['192.168.2.0/24', '192.168.0.0/16']],
              })
              .exactOptional(),
            delete: z
              .array(z.any())
              .meta({
                description:
                  'List of networks to remove from existing allowed networks for that server',
                examples: [['162.168.1.0/24']],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
                z.object({
                  action: z.literal('getSetting').meta({ description: 'The id of the action' }),
                  data: z
                    .looseObject({
                      settingId: z
                        .string()
                        .meta({ description: 'Id and value of the property', examples: ['value'] })
                        .exactOptional(),
                    })
                    .refine((val) => ['settings'].every((key) => key in val))
                    .meta({ description: 'Information about the setting' }),
                  id: z
                    .string()
                    .meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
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
                z.object({
                  action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
                  data: z
                    .looseObject({
                      settingId: z
                        .string()
                        .meta({ description: 'Id and value of the property', examples: ['value'] })
                        .exactOptional(),
                    })
                    .refine((val) => ['settings'].every((key) => key in val))
                    .meta({ description: 'Information about the setting' }),
                  id: z
                    .string()
                    .meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
    ),
    validator(
      'json',
      z.object({
        value: z
          .string()
          .meta({ description: 'New value of the setting', examples: ['enforce'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
