import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getAllSettingsResponse200: t.Object({
    action: t.Literal('getAllSettings', { description: 'The id of the action' }),
    data: t.Object(
      {
        settings: t.Object({
          allowed_networks: t.Optional(
            t.Array(
              t.Object({
                allowed_networks: t.Optional(
                  t.Array(
                    t.String({
                      example: '192.168.40.0/24',
                      description:
                        'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                    }),
                    { description: 'List of allowed networks' },
                  ),
                ),
                id: t.Optional(
                  t.String({ example: 'root', description: 'Rudder id of the policy server' }),
                ),
              }),
              { description: 'List of allowed networks for each policy server (root and relays)' },
            ),
          ),
          change_message_prompt: t.Optional(
            t.String({
              example: 'Please provide a reason for this change',
              description: 'Explanation to display',
            }),
          ),
          display_recent_changes_graphs: t.Optional(
            t.Boolean({ example: true, description: 'Display changes graphs' }),
          ),
          enable_change_message: t.Optional(
            t.Boolean({ example: true, description: 'Enable change audit logs' }),
          ),
          enable_change_request: t.Optional(
            t.Boolean({ example: false, description: 'Enable Change Requests' }),
          ),
          enable_javascript_directives: t.Optional(
            t.String({ example: 'enabled', description: 'Enable script evaluation in Directives' }),
          ),
          enable_self_deployment: t.Optional(
            t.Boolean({ example: true, description: 'Allow self deployment' }),
          ),
          enable_self_validation: t.Optional(
            t.Boolean({ example: true, description: 'Allow self validation' }),
          ),
          first_run_hour: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'First agent run time - hour',
            }),
          ),
          first_run_minute: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'First agent run time - minute',
            }),
          ),
          global_policy_mode: t.Optional(
            t.UnionEnum(['enforce', 'audit'], {
              example: 'enforce',
              description: 'Define the default setting for global policy mode',
              default: undefined,
            }),
          ),
          global_policy_mode_overridable: t.Optional(
            t.Boolean({ example: true, description: 'Allow overrides on this default setting' }),
          ),
          heartbeat_frequency: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description:
                'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
            }),
          ),
          mandatory_change_message: t.Optional(
            t.Boolean({ example: false, description: 'Make message mandatory' }),
          ),
          modified_file_ttl: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 7,
              description: 'Number of days to retain modified files',
            }),
          ),
          node_accept_duplicated_hostname: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Allow acceptation of a pending node when another one with the same hostname is already accepted',
              default: false,
            }),
          ),
          node_onaccept_default_policyMode: t.Optional(
            t.UnionEnum(['default', 'enforce', 'audit'], {
              example: 'default',
              description: 'Default policy mode for accepted node',
              default: undefined,
            }),
          ),
          node_onaccept_default_state: t.Optional(
            t.UnionEnum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'], {
              example: 'enabled',
              description: 'Set default state for node when they are accepted within Rudder',
              default: undefined,
            }),
          ),
          output_file_ttl: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 7,
              description: 'Number of days to retain agent output files',
            }),
          ),
          relay_server_synchronization_method: t.Optional(
            t.UnionEnum(['classic', 'rsync', 'disabled'], {
              example: 'classic',
              description:
                'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
              default: undefined,
            }),
          ),
          relay_server_synchronize_policies: t.Optional(
            t.Boolean({
              example: true,
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
            }),
          ),
          relay_server_synchronize_shared_files: t.Optional(
            t.Boolean({
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
            }),
          ),
          reporting_mode: t.Optional(
            t.UnionEnum(['full-compliance', 'changes-only', 'reports-disabled'], {
              example: 'full-compliance',
              description: 'Compliance reporting mode',
              default: undefined,
            }),
          ),
          require_time_synchronization: t.Optional(
            t.Boolean({
              example: true,
              description: 'Require time synchronization between nodes and policy server',
            }),
          ),
          rudder_compute_changes: t.Optional(
            t.Boolean({
              description: 'Compute list of changes (repaired reports) per rule',
              default: true,
            }),
          ),
          rudder_compute_dyngroups_max_parallelism: t.Optional(
            t.String({
              description:
                'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
              default: '1',
            }),
          ),
          rudder_generation_compute_dyngroups: t.Optional(
            t.Boolean({
              description: 'Recompute all dynamic groups at the start of policy generation',
              default: true,
            }),
          ),
          rudder_generation_continue_on_error: t.Optional(
            t.Boolean({
              description:
                'Policy generation continues on error during NodeConfiguration evaluation',
              default: false,
            }),
          ),
          rudder_generation_delay: t.Optional(
            t.String({
              description:
                'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
              default: '0 seconds',
            }),
          ),
          rudder_generation_js_timeout: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Policy generation JS evaluation of directive parameter timeout in seconds',
              default: 30,
            }),
          ),
          rudder_generation_max_parallelism: t.Optional(
            t.String({
              description:
                'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
              default: 'x0.5',
            }),
          ),
          rudder_generation_policy: t.Optional(
            t.String({
              description:
                "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
              default: 'all',
            }),
          ),
          rudder_report_protocol_default: t.Optional(
            t.UnionEnum(['HTTPS', 'SYSLOG'], {
              example: 'HTTPS',
              description: 'Default reporting protocol used',
              default: undefined,
            }),
          ),
          rudder_save_db_compliance_details: t.Optional(
            t.Boolean({ description: 'Store all compliance details in database', default: false }),
          ),
          rudder_save_db_compliance_levels: t.Optional(
            t.Boolean({ description: 'Store all compliance levels in database', default: true }),
          ),
          rudder_verify_certificates: t.Optional(
            t.Boolean({
              description: 'Enforce certificate validation in all HTTPS calls',
              default: false,
            }),
          ),
          run_frequency: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 5,
              description: 'Agent run schedule - time between agent runs (in minutes)',
            }),
          ),
          send_metrics: t.Optional(
            t.String({ example: 'not defined', description: 'Send anonymous usage statistics' }),
          ),
          splay_time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 5,
              description: 'Maximum delay after scheduled run time (random interval)',
            }),
          ),
          unexpected_unbound_var_values: t.Optional(
            t.Boolean({
              description:
                'Allows multiple reports for configuration based on a multivalued variable',
              default: true,
            }),
          ),
        }),
      },
      { description: 'Information about the setting' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getAllowedNetworksParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  getAllowedNetworksResponse200: t.Object({
    action: t.Literal('getAllowedNetworks', { description: 'The id of the action' }),
    data: t.Object(
      {
        settings: t.Object({
          allowed_networks: t.Array(t.Unknown(), {
            example: ['162.168.1.0/24', '192.168.2.0/24'],
            description: 'Array of allowed networks',
          }),
        }),
      },
      { description: 'Information about the allowed_networks settings' },
    ),
    id: t.String({ example: 'root', description: 'Target policy server ID' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  setAllowedNetworksParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  setAllowedNetworksBody: t.Object({
    value: t.Optional(
      t.Object({}, { example: 'enforce', description: 'New value of the allowed networks' }),
    ),
  }),
  setAllowedNetworksResponse200: t.Object({
    action: t.Literal('modifyAllowedNetworks', { description: 'The id of the action' }),
    data: t.Object(
      {
        allowed_networks: t.Optional(
          t.Array(t.Unknown(), {
            example: ['162.168.1.0/24', '192.168.2.0/24'],
            description: 'Array of allowed networks',
          }),
        ),
      },
      { description: 'Information about the allowed_networks settings' },
    ),
    id: t.Optional(t.String({ description: 'The id of the modified node' })),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  modifyAllowedNetworksParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  modifyAllowedNetworksBody: t.Object({
    allowed_networks: t.Optional(
      t.Object({
        add: t.Optional(
          t.Array(t.Unknown(), {
            example: ['192.168.2.0/24', '192.168.0.0/16'],
            description: 'List of networks to add to existing allowed networks for that server',
          }),
        ),
        delete: t.Optional(
          t.Array(t.Unknown(), {
            example: ['162.168.1.0/24'],
            description:
              'List of networks to remove from existing allowed networks for that server',
          }),
        ),
      }),
    ),
  }),
  modifyAllowedNetworksResponse200: t.Object({
    action: t.Literal('modifySetting', { description: 'The id of the action' }),
    data: t.Object(
      {
        allowed_networks: t.Optional(
          t.Array(t.Unknown(), {
            example: ['192.168.2.0/24', '192.168.0.0/16'],
            description: 'Array of allowed networks',
          }),
        ),
      },
      { description: 'Information about the allowed_networks settings' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getSettingParams: t.Object({ settingId: t.String({ example: 'global_policy_mode' }) }),
  getSettingResponse200: t.Object({
    action: t.Literal('getSetting', { description: 'The id of the action' }),
    data: t.Object(
      {
        settingId: t.Optional(
          t.String({ example: 'value', description: 'Id and value of the property' }),
        ),
      },
      { description: 'Information about the setting' },
    ),
    id: t.String({ example: 'global_policy_mode', description: 'Id of the setting' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  modifySettingParams: t.Object({ settingId: t.String({ example: 'global_policy_mode' }) }),
  modifySettingBody: t.Object({
    value: t.Optional(t.String({ example: 'enforce', description: 'New value of the setting' })),
  }),
  modifySettingResponse200: t.Object({
    action: t.Literal('modifySetting', { description: 'The id of the action' }),
    data: t.Object(
      {
        settingId: t.Optional(
          t.String({ example: 'value', description: 'Id and value of the property' }),
        ),
      },
      { description: 'Information about the setting' },
    ),
    id: t.String({ example: 'global_policy_mode', description: 'Id of the setting' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
