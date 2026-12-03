import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  action: type("'getAllSettings'").describe('The id of the action'),
                  data: type({
                    settings: type({
                      'allowed_networks?': type(
                        type({
                          'allowed_networks?': type(
                            type('string').describe(
                              'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                            ),
                          )
                            .array()
                            .describe('List of allowed networks'),
                          'id?': type('string').describe('Rudder id of the policy server'),
                        }),
                      )
                        .array()
                        .describe(
                          'List of allowed networks for each policy server (root and relays)',
                        ),
                      'change_message_prompt?': type('string').describe('Explanation to display'),
                      'display_recent_changes_graphs?':
                        type('boolean').describe('Display changes graphs'),
                      'enable_change_message?': type('boolean').describe(
                        'Enable change audit logs',
                      ),
                      'enable_change_request?': type('boolean').describe('Enable Change Requests'),
                      'enable_javascript_directives?': type('string').describe(
                        'Enable script evaluation in Directives',
                      ),
                      'enable_self_deployment?': type('boolean').describe('Allow self deployment'),
                      'enable_self_validation?': type('boolean').describe('Allow self validation'),
                      'first_run_hour?': type('number.integer').describe(
                        'First agent run time - hour',
                      ),
                      'first_run_minute?': type('number.integer').describe(
                        'First agent run time - minute',
                      ),
                      'global_policy_mode?': type("'enforce' | 'audit'").describe(
                        'Define the default setting for global policy mode',
                      ),
                      'global_policy_mode_overridable?': type('boolean').describe(
                        'Allow overrides on this default setting',
                      ),
                      'heartbeat_frequency?': type('number.integer').describe(
                        'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                      ),
                      'mandatory_change_message?':
                        type('boolean').describe('Make message mandatory'),
                      'modified_file_ttl?': type('number.integer').describe(
                        'Number of days to retain modified files',
                      ),
                      'node_accept_duplicated_hostname?': type('boolean').describe(
                        'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                      ),
                      'node_onaccept_default_policyMode?': type(
                        "'default' | 'enforce' | 'audit'",
                      ).describe('Default policy mode for accepted node'),
                      'node_onaccept_default_state?': type(
                        "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
                      ).describe('Set default state for node when they are accepted within Rudder'),
                      'output_file_ttl?': type('number.integer').describe(
                        'Number of days to retain agent output files',
                      ),
                      'relay_server_synchronization_method?': type(
                        "'classic' | 'rsync' | 'disabled'",
                      ).describe(
                        'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                      ),
                      'relay_server_synchronize_policies?': type('boolean').describe(
                        "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                      ),
                      'relay_server_synchronize_shared_files?': type('boolean').describe(
                        "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                      ),
                      'reporting_mode?': type(
                        "'full-compliance' | 'changes-only' | 'reports-disabled'",
                      ).describe('Compliance reporting mode'),
                      'require_time_synchronization?': type('boolean').describe(
                        'Require time synchronization between nodes and policy server',
                      ),
                      'rudder_compute_changes?': type('boolean').describe(
                        'Compute list of changes (repaired reports) per rule',
                      ),
                      'rudder_compute_dyngroups_max_parallelism?': type('string').describe(
                        'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                      ),
                      'rudder_generation_compute_dyngroups?': type('boolean').describe(
                        'Recompute all dynamic groups at the start of policy generation',
                      ),
                      'rudder_generation_continue_on_error?': type('boolean').describe(
                        'Policy generation continues on error during NodeConfiguration evaluation',
                      ),
                      'rudder_generation_delay?': type('string').describe(
                        'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                      ),
                      'rudder_generation_js_timeout?': type('number.integer').describe(
                        'Policy generation JS evaluation of directive parameter timeout in seconds',
                      ),
                      'rudder_generation_max_parallelism?': type('string').describe(
                        'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                      ),
                      'rudder_generation_policy?': type('string').describe(
                        "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                      ),
                      'rudder_report_protocol_default?': type("'HTTPS' | 'SYSLOG'").describe(
                        'Default reporting protocol used',
                      ),
                      'rudder_save_db_compliance_details?': type('boolean').describe(
                        'Store all compliance details in database',
                      ),
                      'rudder_save_db_compliance_levels?': type('boolean').describe(
                        'Store all compliance levels in database',
                      ),
                      'rudder_verify_certificates?': type('boolean').describe(
                        'Enforce certificate validation in all HTTPS calls',
                      ),
                      'run_frequency?': type('number.integer').describe(
                        'Agent run schedule - time between agent runs (in minutes)',
                      ),
                      'send_metrics?': type('string').describe('Send anonymous usage statistics'),
                      'splay_time?': type('number.integer').describe(
                        'Maximum delay after scheduled run time (random interval)',
                      ),
                      'unexpected_unbound_var_values?': type('boolean').describe(
                        'Allows multiple reports for configuration based on a multivalued variable',
                      ),
                    }),
                  }).describe('Information about the setting'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'getAllowedNetworks'").describe('The id of the action'),
                  data: type({
                    settings: type({
                      allowed_networks: type('unknown[]').describe('Array of allowed networks'),
                    }),
                  }).describe('Information about the allowed_networks settings'),
                  id: type('string').describe('Target policy server ID'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ nodeId: 'string' })),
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
                type({
                  action: type("'modifyAllowedNetworks'").describe('The id of the action'),
                  data: type({
                    'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
                    settings: 'unknown',
                  }).describe('Information about the allowed_networks settings'),
                  'id?': type('string').describe('The id of the modified node'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ nodeId: 'string' })),
    validator('json', type({ 'value?': type({}).describe('New value of the allowed networks') })),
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
                type({
                  action: type("'modifySetting'").describe('The id of the action'),
                  data: type({
                    'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
                    settings: 'unknown',
                  }).describe('Information about the allowed_networks settings'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ nodeId: 'string' })),
    validator(
      'json',
      type({
        'allowed_networks?': type({
          'add?': type('unknown[]').describe(
            'List of networks to add to existing allowed networks for that server',
          ),
          'delete?': type('unknown[]').describe(
            'List of networks to remove from existing allowed networks for that server',
          ),
        }),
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
                type({
                  action: type("'getSetting'").describe('The id of the action'),
                  data: type({
                    'settingId?': type('string').describe('Id and value of the property'),
                    settings: 'unknown',
                  }).describe('Information about the setting'),
                  id: type('string').describe('Id of the setting'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ settingId: 'string' })),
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
                type({
                  action: type("'modifySetting'").describe('The id of the action'),
                  data: type({
                    'settingId?': type('string').describe('Id and value of the property'),
                    settings: 'unknown',
                  }).describe('Information about the setting'),
                  id: type('string').describe('Id of the setting'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ settingId: 'string' })),
    validator('json', type({ 'value?': type('string').describe('New value of the setting') })),
    (c) => { throw new Error('Not implemented') },
  )
