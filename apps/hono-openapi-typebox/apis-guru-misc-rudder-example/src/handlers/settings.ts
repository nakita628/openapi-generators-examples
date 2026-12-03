import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getAllSettings', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        settings: Type.Object({
                          allowed_networks: Type.Optional(
                            Type.Array(
                              Type.Object({
                                allowed_networks: Type.Optional(
                                  Type.Array(
                                    Type.String({
                                      description:
                                        'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                                      examples: ['192.168.40.0/24'],
                                    }),
                                    { description: 'List of allowed networks' },
                                  ),
                                ),
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Rudder id of the policy server',
                                    examples: ['root'],
                                  }),
                                ),
                              }),
                              {
                                description:
                                  'List of allowed networks for each policy server (root and relays)',
                              },
                            ),
                          ),
                          change_message_prompt: Type.Optional(
                            Type.String({
                              description: 'Explanation to display',
                              examples: ['Please provide a reason for this change'],
                            }),
                          ),
                          display_recent_changes_graphs: Type.Optional(
                            Type.Boolean({
                              description: 'Display changes graphs',
                              examples: [true],
                            }),
                          ),
                          enable_change_message: Type.Optional(
                            Type.Boolean({
                              description: 'Enable change audit logs',
                              examples: [true],
                            }),
                          ),
                          enable_change_request: Type.Optional(
                            Type.Boolean({
                              description: 'Enable Change Requests',
                              examples: [false],
                            }),
                          ),
                          enable_javascript_directives: Type.Optional(
                            Type.String({
                              description: 'Enable script evaluation in Directives',
                              examples: ['enabled'],
                            }),
                          ),
                          enable_self_deployment: Type.Optional(
                            Type.Boolean({
                              description: 'Allow self deployment',
                              examples: [true],
                            }),
                          ),
                          enable_self_validation: Type.Optional(
                            Type.Boolean({
                              description: 'Allow self validation',
                              examples: [true],
                            }),
                          ),
                          first_run_hour: Type.Optional(
                            Type.Integer({
                              description: 'First agent run time - hour',
                              examples: [0],
                            }),
                          ),
                          first_run_minute: Type.Optional(
                            Type.Integer({
                              description: 'First agent run time - minute',
                              examples: [0],
                            }),
                          ),
                          global_policy_mode: Type.Optional(
                            Type.Union([Type.Literal('enforce'), Type.Literal('audit')], {
                              description: 'Define the default setting for global policy mode',
                              examples: ['enforce'],
                            }),
                          ),
                          global_policy_mode_overridable: Type.Optional(
                            Type.Boolean({
                              description: 'Allow overrides on this default setting',
                              examples: [true],
                            }),
                          ),
                          heartbeat_frequency: Type.Optional(
                            Type.Integer({
                              description:
                                'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                              examples: [10],
                            }),
                          ),
                          mandatory_change_message: Type.Optional(
                            Type.Boolean({
                              description: 'Make message mandatory',
                              examples: [false],
                            }),
                          ),
                          modified_file_ttl: Type.Optional(
                            Type.Integer({
                              description: 'Number of days to retain modified files',
                              examples: [7],
                            }),
                          ),
                          node_accept_duplicated_hostname: Type.Optional(
                            Type.Boolean({
                              description:
                                'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                              examples: [false],
                              default: false,
                            }),
                          ),
                          node_onaccept_default_policyMode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('default'),
                                Type.Literal('enforce'),
                                Type.Literal('audit'),
                              ],
                              {
                                description: 'Default policy mode for accepted node',
                                examples: ['default'],
                              },
                            ),
                          ),
                          node_onaccept_default_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('enabled'),
                                Type.Literal('ignored'),
                                Type.Literal('empty-policies'),
                                Type.Literal('initializing'),
                                Type.Literal('preparing-eol'),
                              ],
                              {
                                description:
                                  'Set default state for node when they are accepted within Rudder',
                                examples: ['enabled'],
                              },
                            ),
                          ),
                          output_file_ttl: Type.Optional(
                            Type.Integer({
                              description: 'Number of days to retain agent output files',
                              examples: [7],
                            }),
                          ),
                          relay_server_synchronization_method: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('classic'),
                                Type.Literal('rsync'),
                                Type.Literal('disabled'),
                              ],
                              {
                                description:
                                  'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                                examples: ['classic'],
                              },
                            ),
                          ),
                          relay_server_synchronize_policies: Type.Optional(
                            Type.Boolean({
                              description:
                                "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                              examples: [true],
                            }),
                          ),
                          relay_server_synchronize_shared_files: Type.Optional(
                            Type.Boolean({
                              description:
                                "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                            }),
                          ),
                          reporting_mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('full-compliance'),
                                Type.Literal('changes-only'),
                                Type.Literal('reports-disabled'),
                              ],
                              {
                                description: 'Compliance reporting mode',
                                examples: ['full-compliance'],
                              },
                            ),
                          ),
                          require_time_synchronization: Type.Optional(
                            Type.Boolean({
                              description:
                                'Require time synchronization between nodes and policy server',
                              examples: [true],
                            }),
                          ),
                          rudder_compute_changes: Type.Optional(
                            Type.Boolean({
                              description: 'Compute list of changes (repaired reports) per rule',
                              default: true,
                            }),
                          ),
                          rudder_compute_dyngroups_max_parallelism: Type.Optional(
                            Type.String({
                              description:
                                'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                              default: '1',
                            }),
                          ),
                          rudder_generation_compute_dyngroups: Type.Optional(
                            Type.Boolean({
                              description:
                                'Recompute all dynamic groups at the start of policy generation',
                              default: true,
                            }),
                          ),
                          rudder_generation_continue_on_error: Type.Optional(
                            Type.Boolean({
                              description:
                                'Policy generation continues on error during NodeConfiguration evaluation',
                              default: false,
                            }),
                          ),
                          rudder_generation_delay: Type.Optional(
                            Type.String({
                              description:
                                'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                              default: '0 seconds',
                            }),
                          ),
                          rudder_generation_js_timeout: Type.Optional(
                            Type.Integer({
                              description:
                                'Policy generation JS evaluation of directive parameter timeout in seconds',
                              default: 30,
                            }),
                          ),
                          rudder_generation_max_parallelism: Type.Optional(
                            Type.String({
                              description:
                                'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                              default: 'x0.5',
                            }),
                          ),
                          rudder_generation_policy: Type.Optional(
                            Type.String({
                              description:
                                "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                              default: 'all',
                            }),
                          ),
                          rudder_report_protocol_default: Type.Optional(
                            Type.Union([Type.Literal('HTTPS'), Type.Literal('SYSLOG')], {
                              description: 'Default reporting protocol used',
                              examples: ['HTTPS'],
                            }),
                          ),
                          rudder_save_db_compliance_details: Type.Optional(
                            Type.Boolean({
                              description: 'Store all compliance details in database',
                              default: false,
                            }),
                          ),
                          rudder_save_db_compliance_levels: Type.Optional(
                            Type.Boolean({
                              description: 'Store all compliance levels in database',
                              default: true,
                            }),
                          ),
                          rudder_verify_certificates: Type.Optional(
                            Type.Boolean({
                              description: 'Enforce certificate validation in all HTTPS calls',
                              default: false,
                            }),
                          ),
                          run_frequency: Type.Optional(
                            Type.Integer({
                              description:
                                'Agent run schedule - time between agent runs (in minutes)',
                              examples: [5],
                            }),
                          ),
                          send_metrics: Type.Optional(
                            Type.String({
                              description: 'Send anonymous usage statistics',
                              examples: ['not defined'],
                            }),
                          ),
                          splay_time: Type.Optional(
                            Type.Integer({
                              description:
                                'Maximum delay after scheduled run time (random interval)',
                              examples: [5],
                            }),
                          ),
                          unexpected_unbound_var_values: Type.Optional(
                            Type.Boolean({
                              description:
                                'Allows multiple reports for configuration based on a multivalued variable',
                              default: true,
                            }),
                          ),
                        }),
                      },
                      { description: 'Information about the setting' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getAllowedNetworks', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      {
                        settings: Type.Object({
                          allowed_networks: Type.Array(Type.Any(), {
                            description: 'Array of allowed networks',
                            examples: [['162.168.1.0/24', '192.168.2.0/24']],
                          }),
                        }),
                      },
                      { description: 'Information about the allowed_networks settings' },
                    ),
                    id: Type.String({ description: 'Target policy server ID', examples: ['root'] }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('modifyAllowedNetworks', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      {
                        allowed_networks: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'Array of allowed networks',
                            examples: [['162.168.1.0/24', '192.168.2.0/24']],
                          }),
                        ),
                        settings: Type.Unknown(),
                      },
                      { description: 'Information about the allowed_networks settings' },
                    ),
                    id: Type.Optional(Type.String({ description: 'The id of the modified node' })),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.Object(
              {},
              { description: 'New value of the allowed networks', examples: ['enforce'] },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('modifySetting', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        allowed_networks: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'Array of allowed networks',
                            examples: [['192.168.2.0/24', '192.168.0.0/16']],
                          }),
                        ),
                        settings: Type.Unknown(),
                      },
                      { description: 'Information about the allowed_networks settings' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allowed_networks: Type.Optional(
            Type.Object({
              add: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'List of networks to add to existing allowed networks for that server',
                  examples: [['192.168.2.0/24', '192.168.0.0/16']],
                }),
              ),
              delete: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    'List of networks to remove from existing allowed networks for that server',
                  examples: [['162.168.1.0/24']],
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getSetting', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        settingId: Type.Optional(
                          Type.String({
                            description: 'Id and value of the property',
                            examples: ['value'],
                          }),
                        ),
                        settings: Type.Unknown(),
                      },
                      { description: 'Information about the setting' },
                    ),
                    id: Type.String({
                      description: 'Id of the setting',
                      examples: ['global_policy_mode'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ settingId: Type.String({ examples: ['global_policy_mode'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('modifySetting', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        settingId: Type.Optional(
                          Type.String({
                            description: 'Id and value of the property',
                            examples: ['value'],
                          }),
                        ),
                        settings: Type.Unknown(),
                      },
                      { description: 'Information about the setting' },
                    ),
                    id: Type.String({
                      description: 'Id of the setting',
                      examples: ['global_policy_mode'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ settingId: Type.String({ examples: ['global_policy_mode'] }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.String({ description: 'New value of the setting', examples: ['enforce'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
