import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  action: v.pipe(
                    v.literal('getAllSettings'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({
                      settings: v.object({
                        allowed_networks: v.optional(
                          v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  allowed_networks: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.string(),
                                        v.description(
                                          'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                                        ),
                                        v.metadata({ examples: ['192.168.40.0/24'] }),
                                      ),
                                    ),
                                    v.description('List of allowed networks'),
                                  ),
                                  id: v.pipe(
                                    v.string(),
                                    v.description('Rudder id of the policy server'),
                                    v.metadata({ examples: ['root'] }),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'List of allowed networks for each policy server (root and relays)',
                            ),
                          ),
                        ),
                        change_message_prompt: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Explanation to display'),
                            v.metadata({ examples: ['Please provide a reason for this change'] }),
                          ),
                        ),
                        display_recent_changes_graphs: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Display changes graphs'),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        enable_change_message: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Enable change audit logs'),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        enable_change_request: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Enable Change Requests'),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                        enable_javascript_directives: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Enable script evaluation in Directives'),
                            v.metadata({ examples: ['enabled'] }),
                          ),
                        ),
                        enable_self_deployment: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow self deployment'),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        enable_self_validation: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow self validation'),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        first_run_hour: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('First agent run time - hour'),
                            v.metadata({ examples: [0] }),
                          ),
                        ),
                        first_run_minute: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('First agent run time - minute'),
                            v.metadata({ examples: [0] }),
                          ),
                        ),
                        global_policy_mode: v.optional(
                          v.pipe(
                            v.picklist(['enforce', 'audit']),
                            v.description('Define the default setting for global policy mode'),
                            v.metadata({ examples: ['enforce'] }),
                          ),
                        ),
                        global_policy_mode_overridable: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow overrides on this default setting'),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        heartbeat_frequency: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                            ),
                            v.metadata({ examples: [10] }),
                          ),
                        ),
                        mandatory_change_message: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Make message mandatory'),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                        modified_file_ttl: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of days to retain modified files'),
                            v.metadata({ examples: [7] }),
                          ),
                        ),
                        node_accept_duplicated_hostname: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                        node_onaccept_default_policyMode: v.optional(
                          v.pipe(
                            v.picklist(['default', 'enforce', 'audit']),
                            v.description('Default policy mode for accepted node'),
                            v.metadata({ examples: ['default'] }),
                          ),
                        ),
                        node_onaccept_default_state: v.optional(
                          v.pipe(
                            v.picklist([
                              'enabled',
                              'ignored',
                              'empty-policies',
                              'initializing',
                              'preparing-eol',
                            ]),
                            v.description(
                              'Set default state for node when they are accepted within Rudder',
                            ),
                            v.metadata({ examples: ['enabled'] }),
                          ),
                        ),
                        output_file_ttl: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of days to retain agent output files'),
                            v.metadata({ examples: [7] }),
                          ),
                        ),
                        relay_server_synchronization_method: v.optional(
                          v.pipe(
                            v.picklist(['classic', 'rsync', 'disabled']),
                            v.description(
                              'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                            ),
                            v.metadata({ examples: ['classic'] }),
                          ),
                        ),
                        relay_server_synchronize_policies: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        relay_server_synchronize_shared_files: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                            ),
                          ),
                        ),
                        reporting_mode: v.optional(
                          v.pipe(
                            v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                            v.description('Compliance reporting mode'),
                            v.metadata({ examples: ['full-compliance'] }),
                          ),
                        ),
                        require_time_synchronization: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Require time synchronization between nodes and policy server',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        rudder_compute_changes: v.pipe(
                          v.optional(v.boolean(), true),
                          v.description('Compute list of changes (repaired reports) per rule'),
                        ),
                        rudder_compute_dyngroups_max_parallelism: v.pipe(
                          v.optional(v.string(), '1'),
                          v.description(
                            'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                          ),
                        ),
                        rudder_generation_compute_dyngroups: v.pipe(
                          v.optional(v.boolean(), true),
                          v.description(
                            'Recompute all dynamic groups at the start of policy generation',
                          ),
                        ),
                        rudder_generation_continue_on_error: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Policy generation continues on error during NodeConfiguration evaluation',
                          ),
                        ),
                        rudder_generation_delay: v.pipe(
                          v.optional(v.string(), '0 seconds'),
                          v.description(
                            'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                          ),
                        ),
                        rudder_generation_js_timeout: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 30),
                          v.description(
                            'Policy generation JS evaluation of directive parameter timeout in seconds',
                          ),
                        ),
                        rudder_generation_max_parallelism: v.pipe(
                          v.optional(v.string(), 'x0.5'),
                          v.description(
                            'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                          ),
                        ),
                        rudder_generation_policy: v.pipe(
                          v.optional(v.string(), 'all'),
                          v.description(
                            "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                          ),
                        ),
                        rudder_report_protocol_default: v.optional(
                          v.pipe(
                            v.picklist(['HTTPS', 'SYSLOG']),
                            v.description('Default reporting protocol used'),
                            v.metadata({ examples: ['HTTPS'] }),
                          ),
                        ),
                        rudder_save_db_compliance_details: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description('Store all compliance details in database'),
                        ),
                        rudder_save_db_compliance_levels: v.pipe(
                          v.optional(v.boolean(), true),
                          v.description('Store all compliance levels in database'),
                        ),
                        rudder_verify_certificates: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description('Enforce certificate validation in all HTTPS calls'),
                        ),
                        run_frequency: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Agent run schedule - time between agent runs (in minutes)',
                            ),
                            v.metadata({ examples: [5] }),
                          ),
                        ),
                        send_metrics: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Send anonymous usage statistics'),
                            v.metadata({ examples: ['not defined'] }),
                          ),
                        ),
                        splay_time: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Maximum delay after scheduled run time (random interval)',
                            ),
                            v.metadata({ examples: [5] }),
                          ),
                        ),
                        unexpected_unbound_var_values: v.pipe(
                          v.optional(v.boolean(), true),
                          v.description(
                            'Allows multiple reports for configuration based on a multivalued variable',
                          ),
                        ),
                      }),
                    }),
                    v.description('Information about the setting'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getAllowedNetworks'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({
                      settings: v.object({
                        allowed_networks: v.pipe(
                          v.array(v.any()),
                          v.description('Array of allowed networks'),
                          v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
                        ),
                      }),
                    }),
                    v.description('Information about the allowed_networks settings'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Target policy server ID'),
                    v.metadata({ examples: ['root'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('modifyAllowedNetworks'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.pipe(
                      v.looseObject({
                        allowed_networks: v.optional(
                          v.pipe(
                            v.array(v.any()),
                            v.description('Array of allowed networks'),
                            v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
                          ),
                        ),
                      }),
                      v.check((input) => ['settings'].every((key) => key in input)),
                    ),
                    v.description('Information about the allowed_networks settings'),
                  ),
                  id: v.optional(v.pipe(v.string(), v.description('The id of the modified node'))),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(
            v.object({}),
            v.description('New value of the allowed networks'),
            v.metadata({ examples: ['enforce'] }),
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
                v.object({
                  action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
                  data: v.pipe(
                    v.pipe(
                      v.looseObject({
                        allowed_networks: v.optional(
                          v.pipe(
                            v.array(v.any()),
                            v.description('Array of allowed networks'),
                            v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
                          ),
                        ),
                      }),
                      v.check((input) => ['settings'].every((key) => key in input)),
                    ),
                    v.description('Information about the allowed_networks settings'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          allowed_networks: v.partial(
            v.object({
              add: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to add to existing allowed networks for that server',
                ),
                v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
              ),
              delete: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to remove from existing allowed networks for that server',
                ),
                v.metadata({ examples: [['162.168.1.0/24']] }),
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
                v.object({
                  action: v.pipe(v.literal('getSetting'), v.description('The id of the action')),
                  data: v.pipe(
                    v.pipe(
                      v.looseObject({
                        settingId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Id and value of the property'),
                            v.metadata({ examples: ['value'] }),
                          ),
                        ),
                      }),
                      v.check((input) => ['settings'].every((key) => key in input)),
                    ),
                    v.description('Information about the setting'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the setting'),
                    v.metadata({ examples: ['global_policy_mode'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({ settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })) }),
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
                v.object({
                  action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
                  data: v.pipe(
                    v.pipe(
                      v.looseObject({
                        settingId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Id and value of the property'),
                            v.metadata({ examples: ['value'] }),
                          ),
                        ),
                      }),
                      v.check((input) => ['settings'].every((key) => key in input)),
                    ),
                    v.description('Information about the setting'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('Id of the setting'),
                    v.metadata({ examples: ['global_policy_mode'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({ settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(
            v.string(),
            v.description('New value of the setting'),
            v.metadata({ examples: ['enforce'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
