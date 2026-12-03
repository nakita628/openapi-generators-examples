export const AuditRecordResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORDID1_TEAM_CREATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '3usr' },
        root_resource: { id: 'PXASDFE', type: 'team_reference', summary: 'my DevOps team' },
        action: 'create',
        details: {
          resource: { id: 'PXASDFE', type: 'team_reference', summary: 'my DevOps team' },
          fields: [{ name: 'teamName', value: 'DevOps team' }],
        },
      },
      {
        id: 'PDRECORDID2_USER_REMOVED_FROM_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
          references: [
            {
              name: 'members',
              removed: [{ id: 'PRY9M8B', type: 'user_reference', summary: 'John Doe' }],
            },
          ],
        },
      },
      {
        id: 'PDRECORDID5_USERS_TEAM_ROLE_UPDATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PRY9M8B', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
          fields: [{ name: 'team_role', before_value: 'observer', value: 'manager' }],
        },
      },
      {
        id: 'PDRECORDID3_USERS_NAME_AND_EMAIL_UPDATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'identity_provider' },
        root_resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
        action: 'update',
        details: {
          resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
          fields: [
            { name: 'name', before_value: 'Bob Doe', value: 'Jon Snow' },
            { name: 'email', before_value: 'bob.doe@domain.com', value: 'john.snow@domain.com' },
          ],
        },
      },
      {
        id: 'PDRECORDID4_UPDATED_USERS_NOTIFICATION_RULE',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '2adm' },
        root_resource: { id: 'PDUSER', type: 'user_reference', summary: 'John Snow' },
        action: 'update',
        details: {
          resource: {
            id: 'PXOGWUS',
            type: 'assignment_notification_rule_reference',
            summary: '0 minutes: channel P1IAAPZ',
          },
          fields: [{ name: 'start_delay_in_minutes', before_value: '0', value: '2' }],
          references: [
            {
              name: 'contact_method',
              removed: [
                {
                  id: 'POE6L88',
                  type: 'push_notification_contact_method_reference',
                  summary: 'Pixel 3',
                },
              ],
              added: [{ id: 'P4GTUMK', type: 'sms_contact_method_reference', summary: 'Mobile' }],
            },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
} as const

export const AuditRecordEscalationPolicyResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ASSIGN_TEAM_TO_ESCALATION_POLICY',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_TEAM123',
                  summary: 'Devops',
                  type: 'team_reference',
                  self: 'https://api.pagerduty.com/teams/PD_TEAM123',
                  html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
                },
              ],
              name: 'teams',
            },
          ],
          resource: {
            id: 'PD_ESCALATION_ID',
            summary: 'DevOps Escalation',
            type: 'escalation_policy_reference',
            self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
            html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          },
        },
        execution_context: { request_id: '0cc413fb-8e7d-4414-b4bc-b7578bf3ba77' },
        execution_time: '2021-01-05T16:33:52.026Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_ESCALATION_ID',
          summary: 'DevOps Escalation',
          type: 'escalation_policy_reference',
          self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
        },
      },
      {
        id: 'PD_CREATE_ESCALATION_POLICY',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'DevOps Escalation' },
            { name: 'description', value: 'Escalation Policy for devops' },
            { name: 'num_loops', value: '1' },
          ],
          resource: {
            id: 'PD_ESCALATION_ID',
            summary: 'DevOps Escalation',
            type: 'escalation_policy_reference',
            self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
            html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          },
        },
        execution_context: { request_id: '0cc413fb-8e7d-4414-b4bc-b7578bf3ba77' },
        execution_time: '2021-01-05T16:33:51.951Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_ESCALATION_ID',
          summary: 'DevOps Escalation',
          type: 'escalation_policy_reference',
          self: 'https://api.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
          html_url: 'https://mydomain.pagerduty.com/escalation_policies/PD_ESCALATION_ID',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
} as const

export const AuditRecordScheduleResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ASSIGN_TEAM_TO_SCHEDULE',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_TEAM123',
                  summary: 'Devops',
                  type: 'team_reference',
                  self: 'https://api.pagerduty.com/teams/PD_TEAM123',
                  html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
                },
              ],
              name: 'teams',
            },
          ],
          resource: {
            id: 'PD_SCHEDULE_ID',
            summary: 'DevOps Schedule',
            type: 'schedule_reference',
            self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
            html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
          },
        },
        execution_context: { request_id: '13a1c0c3-545c-4ebb-4115-662fff9d8ad' },
        execution_time: '2021-01-05T16:25:41.324Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_SCHEDULE_ID',
          summary: 'DevOps Schedule',
          type: 'schedule_reference',
          self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
          html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
        },
      },
      {
        id: 'PD_CREATE_SCHEDULE',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'DevOps Schedule' },
            { name: 'description', value: 'Our DevOps Team Schedule' },
            { name: 'time_zone', value: 'America/New_York' },
          ],
          resource: {
            id: 'PD_SCHEDULE_ID',
            summary: 'DevOps Schedule',
            type: 'schedule_reference',
            self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
            html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
          },
        },
        execution_context: { request_id: '13a1c0c3-545c-4ebb-4115-662fff9d8ad' },
        execution_time: '2021-01-05T16:25:41.315Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_SCHEDULE_ID',
          summary: 'DevOps Schedule',
          type: 'schedule_reference',
          self: 'https://api.pagerduty.com/schedules/PD_SCHEDULE_ID',
          html_url: 'https://mydomain.pagerduty.com/schedules/PD_SCHEDULE_ID',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
} as const

export const AuditRecordServiceResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORDID1_SERVICE_CREATED',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [{ id: 'PDUSER', summary: 'John Snow', type: 'user_reference' }],
        method: { type: 'api_token', truncated_token: '3usr' },
        root_resource: { id: 'PN2YA40', type: 'service_reference', summary: 'Documentation Hub' },
        action: 'create',
        details: {
          resource: {
            id: 'PD_SERVICE_ID',
            type: 'service_reference',
            summary: 'Documentation Hub',
          },
          fields: [
            { name: 'name', value: 'Documentation Hub' },
            { name: 'description', value: 'Centralized documentation' },
            { name: 'incident_severity', value: 'always_high' },
            { name: 'alert_creation', value: 'create_alerts_and_incidents' },
            { name: 'auto_resolve_timeout', value: '' },
            { name: 'acknowledgement_timeout', value: '' },
            { name: 'alert_grouping', value: null },
            { name: 'alert_grouping_timeout', value: '' },
          ],
          references: [
            {
              name: 'escalation_policy',
              added: [
                { id: 'PD_SERVICE_ID', summary: 'Default', type: 'escalation_policy_reference' },
              ],
            },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
} as const

export const AuditRecordTeamResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PDRECORD_USER_ROLE_ON_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_TEAM123',
          type: 'team_reference',
          summary: 'my DevOps team',
          self: 'https://api.pagerduty.com/teams/PD_TEAM123',
          html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
        },
        action: 'update',
        details: {
          resource: {
            id: 'PD_ADMIN_USER123',
            type: 'user_reference',
            summary: 'AA Admin User',
            self: 'https://api.pagerduty.com/users/PD_ADMIN_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_ADMIN_USER123',
          },
          fields: [{ name: 'members.role', value: 'manager' }],
        },
      },
      {
        id: 'PDRECORD_USER_ADDED_TO_TEAM',
        execution_time: '2020-06-04T15:30:16.272Z',
        execution_context: {
          request_id: '111lDEOIH-534-4ljhLHJjh111',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: { id: 'PD_TEAM123', type: 'team_reference', summary: 'DevOps' },
        action: 'update',
        details: {
          resource: { id: 'PD_TEAM123', type: 'team_reference', summary: 'DevOps' },
          references: [
            {
              name: 'members',
              added: [
                {
                  id: 'PD_ADMIN_USER123',
                  type: 'user_reference',
                  summary: 'AA Admin User',
                  self: 'https://api.pagerduty.com/users/PD_ADMIN_USER123',
                  html_url: 'https://mydomain.pagerduty.com/users/PD_ADMIN_USER123',
                },
              ],
            },
          ],
        },
      },
      {
        id: 'PDRECORD_TEAM_CREATED',
        execution_time: '2020-06-04T15:25:04.113Z',
        execution_context: {
          request_id: '222lDEOIH-534-4ljhLHJjh222',
          remote_address: '201.19.20.19',
        },
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_TEAM123',
          type: 'team_reference',
          summary: 'DevOps',
          self: 'https://api.pagerduty.com/teams/PD_TEAM123',
          html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
        },
        action: 'create',
        details: {
          resource: {
            id: 'PD_TEAM123',
            type: 'team_reference',
            summary: 'DevOps',
            self: 'https://api.pagerduty.com/teams/PD_TEAM123',
            html_url: 'https://mydomain.pagerduty.com/teams/PD_TEAM123',
          },
          fields: [
            { name: 'name', value: 'DevOps' },
            { name: 'description', value: 'MyDevOps Team' },
            { name: 'default_role', value: 'manager' },
          ],
        },
      },
    ],
    next_cursor: null,
    limit: 10,
  },
} as const

export const AuditRecordUserResponseExample = {
  summary: 'Response Example',
  value: {
    records: [
      {
        id: 'PD_ADD_HIGH_URGENCY_NOTIFICATION',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_NOTIFICATION_RULE_HIGH',
                  summary: 'High Urgency (Email: Default)',
                  type: 'assignment_notification_rule_reference',
                },
              ],
              name: 'notification_rules',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.343Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_HIGH_URGENCY_EMAIL_CONTACT',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'start_delay_in_minutes', value: '0' },
            { name: 'urgency', value: 'high' },
          ],
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_method',
            },
          ],
          resource: {
            id: 'PD_NOTIFICATION_RULE_HIGH',
            summary: 'High Urgency (Email: Default)',
            type: 'assignment_notification_rule_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.343Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_LOW_URGENCY_EMAIL_RULE',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'start_delay_in_minutes', value: '0' },
            { name: 'urgency', value: 'low' },
          ],
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_method',
            },
          ],
          resource: {
            id: 'PD_NOTIFICATION_RULE_LOW',
            summary: 'Low Urgency (Email: Default)',
            type: 'assignment_notification_rule_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.335Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_LOW_URGENCY_EMAIL_CONTACT',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_NOTIFICATION_RULE_LOW',
                  summary: 'Low Urgency (Email: Default)',
                  type: 'assignment_notification_rule_reference',
                },
              ],
              name: 'notification_rules',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.335Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_EMAIL_CONTACT_FOR_USER',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'label', value: 'Default' },
            { name: 'type', value: 'email_contact_method' },
            { name: 'address', value: 'testuser@testabc123.com' },
          ],
          resource: {
            id: 'PD_CONTACT_METHOD',
            summary: 'Default',
            type: 'email_contact_method_reference',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.327Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_ADD_EMAIL_CONTACT_TO_USER',
        action: 'update',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          references: [
            {
              added: [
                {
                  id: 'PD_CONTACT_METHOD',
                  summary: 'Default',
                  type: 'email_contact_method_reference',
                },
              ],
              name: 'contact_methods',
            },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:32.327Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
      {
        id: 'PD_CREATE_USER',
        action: 'create',
        actors: [
          {
            id: 'PDUSER',
            summary: 'John Snow',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER123',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER123',
          },
        ],
        details: {
          fields: [
            { name: 'name', value: 'Test User' },
            { name: 'role', value: 'user' },
            { name: 'email', value: 'testuser@testabc123.com' },
            { name: 'time_zone', value: 'America/New_York' },
            { name: 'description', value: null },
            { name: 'job_title', value: null },
            { name: 'color', value: 'brown' },
          ],
          resource: {
            id: 'PD_USER_999',
            summary: 'Test User',
            type: 'user_reference',
            self: 'https://api.pagerduty.com/users/PD_USER_999',
            html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
          },
        },
        execution_context: { request_id: 'a68929b2-d0f4-4def-b1d2-6bb744c44e3d' },
        execution_time: '2021-01-05T15:17:31.708Z',
        method: { type: 'browser' },
        root_resource: {
          id: 'PD_USER_999',
          summary: 'Test User',
          type: 'user_reference',
          self: 'https://api.pagerduty.com/users/PD_USER_999',
          html_url: 'https://mydomain.pagerduty.com/users/PD_USER_999',
        },
      },
    ],
    limit: 10,
    next_cursor: null,
  },
} as const

export const OrchestrationPathGlobalTypeResponseExample = {
  summary: 'Example Response',
  value: {
    orchestration_path: {
      type: 'global',
      parent: {
        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
        type: 'event_orchestration_reference',
      },
      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/global',
      sets: [
        {
          id: 'start',
          rules: [
            {
              label: 'Always apply some consistent event transformations to all events',
              id: 'c91f72f3',
              conditions: [],
              actions: {
                variables: [
                  {
                    name: 'hostname',
                    path: 'event.component',
                    value: 'hostname: (.*)',
                    type: 'regex',
                  },
                ],
                extractions: [
                  { template: '{{variables.hostname}}', target: 'event.custom_details.hostname' },
                  { source: 'event.source', regex: 'www (.*) service', target: 'event.source' },
                ],
                incident_type: 'PT10C33',
                incident_custom_field_updates: [
                  { id: 'PEXCK89', value: '#my-team-channel' },
                  { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                ],
                route_to: 'step-two',
              },
            },
          ],
        },
        {
          id: 'step-two',
          rules: [
            {
              label: 'All critical alerts should be treated as P1 incidents',
              id: '7c54529d',
              conditions: [{ expression: "event.severity matches 'critical'" }],
              actions: {
                priority: 'P0IN2KQ',
                suppress: false,
                incident_custom_field_updates: [{ id: 'PEXCK89', value: '#p1-incident-response' }],
              },
            },
            {
              label: 'Drop all events from the very-noisy monitoring tool',
              id: '1f6d9a33',
              conditions: [{ expression: "event.source matches part 'very-noisy'" }],
              actions: { drop_event: true },
            },
            {
              label:
                "Assign all database related incidents to the Database Team's escalation policy",
              id: '4314d9ce',
              conditions: [{ expression: "event.source matches 'prod-db'" }],
              actions: { escalation_policy: 'PEYSGVF' },
            },
            {
              label: 'Never bother the on-call for info-level events outside of work hours',
              id: 'cd770384',
              conditions: [
                {
                  expression:
                    "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                },
              ],
              actions: { suppress: true },
            },
          ],
        },
      ],
      catch_all: {
        actions: {
          suppress: true,
          incident_custom_field_updates: [
            { id: 'PEXCK89', value: '#general-incident-notifications' },
          ],
        },
      },
      created_at: '2021-11-18T16:42:01Z',
      created_by: {
        id: 'P8B9WR8',
        self: 'https://api.pagerduty.com/users/P8B9WR8',
        type: 'user_reference',
      },
      updated_at: '2021-11-18T16:42:01Z',
      updated_by: {
        id: 'P8B9WR8',
        self: 'https://api.pagerduty.com/users/P8B9WR8',
        type: 'user_reference',
      },
      version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
    },
  },
} as const

export const FeatureEnablementListResponseDefaultExample = {
  summary: 'Default Response (No Settings Configured)',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablements: [{ feature: 'aiops', enabled: true, updated_at: null }] },
} as const

export const FeatureEnablementListResponseSuccessExample = {
  summary: 'Success Response',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablements: [{ feature: 'aiops', enabled: true, updated_at: '2025-04-25T15:00:00Z' }] },
} as const

export const FeatureEnablementListResponseWarningForServiceExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablements: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          { message: 'Your account is not entitled to use AIOps features for this Service.' },
        ],
      },
    ],
  },
} as const

export const FeatureEnablementListResponseWarningForOrchestrationExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablements: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          {
            message:
              "You can't use AIOps functionality with this Orchestration because your account hasn't purchased AIOps",
          },
        ],
      },
    ],
  },
} as const

export const FeatureEnablementPutRequestEnableExample = {
  summary: 'Enable AIOps',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: { enabled: true } },
} as const

export const FeatureEnablementPutRequestDisableExample = {
  summary: 'Disable AIOps',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: { enabled: false } },
} as const

export const FeatureEnablementPutResponseSuccessExample = {
  summary: 'Success Response',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: { enablement: [{ feature: 'aiops', enabled: true, updated_at: '2025-04-25T15:00:00Z' }] },
} as const

export const FeatureEnablementPutResponseWarningForServiceExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablement: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          { message: 'Your account is not entitled to use AIOps features for this Service.' },
        ],
      },
    ],
  },
} as const

export const FeatureEnablementPutResponseWarningForOrchestrationExample = {
  summary: 'Response with No Entitlement Warning',
  description:
    'For PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.',
  value: {
    enablement: [
      {
        feature: 'aiops',
        enabled: true,
        updated_at: '2025-04-25T15:00:00Z',
        warnings: [
          {
            message:
              "You can't use AIOps functionality with this Orchestration because your account hasn't purchased AIOps",
          },
        ],
      },
    ],
  },
} as const

export const IpAllowListResponseExample = {
  summary: 'Example response',
  value: {
    ip_allow_list: {
      id: 'AGIS47HYOV6BDODBTMQKMPQPHU',
      type: 'ip_allow_list',
      state: 'enabled',
      cidr_entries: [
        { cidr: '192.168.1.0/24', description: 'Office VPN' },
        { cidr: '10.0.0.0/24', description: 'Data Center' },
      ],
      targets: [
        { type: 'surface', value: 'web' },
        { type: 'surface', value: 'mobile' },
      ],
    },
  },
} as const

export const CreateSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscription: {
      delivery_method: {
        type: 'http_delivery_method',
        url: 'https://example.com/receive_a_pagerduty_webhook',
        custom_headers: [{ name: 'header-name', value: 'header-value' }],
      },
      description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
      filter: { id: 'P393ZNQ', type: 'service_reference' },
      oauth_client_id: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
      type: 'webhook_subscription',
    },
  },
} as const

export const GetSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscription: {
      delivery_method: {
        id: 'PF9KMXH',
        secret: null,
        temporarily_disabled: false,
        type: 'http_delivery_method',
        url: 'https://example.com/receive_a_pagerduty_webhook',
        custom_headers: [{ name: 'your-header-name', value: '-- redacted --' }],
      },
      description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
      filter: { id: 'P393ZNQ', type: 'service_reference' },
      oauth_client: {
        id: 'AGLRZQ2PGR5B7EQ52DTT4ZJERY',
        type: 'oauth_client_reference',
        summary: 'PagerDuty Webhook Integration',
      },
      id: 'PY1OL64',
      type: 'webhook_subscription',
      active: true,
    },
  },
} as const

export const ListSubscriptionExampleExample = {
  summary: 'Example',
  value: {
    webhook_subscriptions: [
      {
        delivery_method: {
          id: 'PF9KMXH',
          secret: null,
          type: 'http_delivery_method',
          url: 'https://example.com/receive_a_pagerduty_webhook',
          custom_headers: [{ name: 'your-header-name', value: '-- redacted --' }],
        },
        description: 'Sends PagerDuty v3 webhook events somewhere interesting.',
        events: [
          'incident.acknowledged',
          'incident.annotated',
          'incident.delegated',
          'incident.escalated',
          'incident.priority_updated',
          'incident.reassigned',
          'incident.resolved',
          'incident.responder.added',
          'incident.responder.replied',
          'incident.triggered',
          'incident.unacknowledged',
        ],
        filter: { id: 'P393ZNQ', type: 'service_reference' },
        oauth_client: {
          id: 'AGLRZQ2PGR5B7EQ52DTT4ZJERY',
          type: 'oauth_client_reference',
          summary: 'PagerDuty Webhook Integration',
        },
        id: 'PY1OL64',
        type: 'webhook_subscription',
        active: true,
      },
    ],
    limit: 25,
    offset: 0,
    total: null,
    more: false,
  },
} as const

export const PutSubscriptionExampleExample = {
  summary: 'Update Subscribed Events',
  value: {
    webhook_subscription: {
      events: [
        'incident.acknowledged',
        'incident.annotated',
        'incident.delegated',
        'incident.escalated',
        'incident.priority_updated',
        'incident.reassigned',
        'incident.reopened',
        'incident.resolved',
        'incident.responder.added',
        'incident.responder.replied',
        'incident.triggered',
        'incident.unacknowledged',
      ],
    },
  },
} as const

export const GetOAuthClientExampleExample = {
  summary: 'Get OAuth Client',
  value: {
    oauth_client: {
      id: 'AGMEB7F7YJYELCPG4Y5YWMYGXE',
      type: 'oauth_client',
      name: 'PagerDuty Webhook Integration',
      client_id: 'oauth-client-id',
      scope: null,
      token_url: 'https://foo.oauth-server.com/oauth_token.do',
      grant_type: 'client_credentials',
      status: 'active',
    },
  },
} as const

export const ListOAuthClientsExampleExample = {
  summary: 'List OAuth Clients',
  value: {
    oauth_clients: [
      {
        id: 'AGLMVG7ZUZ567GK2HMOWBGNWEU',
        type: 'oauth_client',
        name: 'Test OAuth Client',
        client_id: 'test_client_id',
        scope: 'read write',
        token_url: 'https://example.com/oauth/token',
        grant_type: 'client_credentials',
        status: 'active',
      },
    ],
  },
} as const

export const CreateOAuthClientExampleExample = {
  summary: 'Create OAuth Client',
  value: {
    oauth_client: {
      name: 'PagerDuty Webhook Integration',
      client_id: 'oauth-client-id',
      client_secret: 'oauth-secret-id',
      token_url: 'https://foo.oauth-server.com/oauth_token.do',
      grant_type: 'client_credentials',
    },
  },
} as const

export const UpdateOAuthClientExampleExample = {
  summary: 'Update OAuth Client',
  value: { oauth_client: { name: 'Updated ServiceNow Integration', scope: 'read write admin' } },
} as const

export const WorkflowIntegrationExampleExample = {
  summary: 'Response Example',
  value: {
    integration: [
      {
        id: 'http-api',
        type: 'workflow_integration',
        domain_name: 'pagerduty.com',
        package_name: 'http-api',
        name: 'Web API',
        description: 'Create fast, custom connections to apps without integrations.',
        icon_svg:
          '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M14 18V20H17C17.8333 20 18.5417 19.7083 19.125 19.125C19.7083 18.5417 20 17.8333 20 17V15C20 14.7167 20.0958 14.4792 20.2875 14.2875C20.4792 14.0958 20.7167 14 21 14H22V10H21C20.7167 10 20.4792 9.90417 20.2875 9.7125C20.0958 9.52083 20 9.28333 20 9V7C20 6.16667 19.7083 5.45833 19.125 4.875C18.5417 4.29167 17.8333 4 17 4H14V6H17C17.2833 6 17.5208 6.09583 17.7125 6.2875C17.9042 6.47917 18 6.71667 18 7V9C18 9.63333 18.1833 10.2083 18.55 10.725C18.9167 11.2417 19.4 11.6083 20 11.825V12.175C19.4 12.3917 18.9167 12.7583 18.55 13.275C18.1833 13.7917 18 14.3667 18 15V17C18 17.2833 17.9042 17.5208 17.7125 17.7125C17.5208 17.9042 17.2833 18 17 18H14ZM4.875 19.125C5.45833 19.7083 6.16667 20 7 20H10V18H7C6.71667 18 6.47917 17.9042 6.2875 17.7125C6.09583 17.5208 6 17.2833 6 17V15C6 14.3667 5.81667 13.7917 5.45 13.275C5.08333 12.7583 4.6 12.3917 4 12.175V11.825C4.6 11.6083 5.08333 11.2417 5.45 10.725C5.81667 10.2083 6 9.63333 6 9V7C6 6.71667 6.09583 6.47917 6.2875 6.2875C6.47917 6.09583 6.71667 6 7 6H10V4H7C6.16667 4 5.45833 4.29167 4.875 4.875C4.29167 5.45833 4 6.16667 4 7V9C4 9.28333 3.90417 9.52083 3.7125 9.7125C3.52083 9.90417 3.28333 10 3 10H2V14H3C3.28333 14 3.52083 14.0958 3.7125 14.2875C3.90417 14.4792 4 14.7167 4 15V17C4 17.8333 4.29167 18.5417 4.875 19.125ZM6.9375 13.5625C7.22917 13.8542 7.58333 14 8 14C8.41667 14 8.77083 13.8542 9.0625 13.5625C9.35417 13.2708 9.5 12.9167 9.5 12.5C9.5 12.0833 9.35417 11.7292 9.0625 11.4375C8.77083 11.1458 8.41667 11 8 11C7.58333 11 7.22917 11.1458 6.9375 11.4375C6.64583 11.7292 6.5 12.0833 6.5 12.5C6.5 12.9167 6.64583 13.2708 6.9375 13.5625ZM10.9375 13.5625C11.2292 13.8542 11.5833 14 12 14C12.4167 14 12.7708 13.8542 13.0625 13.5625C13.3542 13.2708 13.5 12.9167 13.5 12.5C13.5 12.0833 13.3542 11.7292 13.0625 11.4375C12.7708 11.1458 12.4167 11 12 11C11.5833 11 11.2292 11.1458 10.9375 11.4375C10.6458 11.7292 10.5 12.0833 10.5 12.5C10.5 12.9167 10.6458 13.2708 10.9375 13.5625ZM16 14C15.5833 14 15.2292 13.8542 14.9375 13.5625C14.6458 13.2708 14.5 12.9167 14.5 12.5C14.5 12.0833 14.6458 11.7292 14.9375 11.4375C15.2292 11.1458 15.5833 11 16 11C16.4167 11 16.7708 11.1458 17.0625 11.4375C17.3542 11.7292 17.5 12.0833 17.5 12.5C17.5 12.9167 17.3542 13.2708 17.0625 13.5625C16.7708 13.8542 16.4167 14 16 14Z" />\n</svg>\n',
        tags: ['integration'],
        search_keywords: ['web', 'api', 'rest', 'http', 'headers'],
        is_deprecated: false,
        entitled: true,
        application: null,
        configuration_schema: {
          $schema: 'https://json-schema.org/draft/2020-12/schema',
          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/configuration.json',
          title: 'Web API Integration Configuration',
          description: 'The configuration of a workflow integration connection to Web API',
          type: 'object',
          properties: {
            'Redacted Authentication Headers': {
              type: 'text',
              description: 'Stores the redacted versions of the sensitive authentication headers',
              is_hidden: true,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 2,
            },
            'Allowed Hostnames': {
              type: 'text',
              description:
                'Enter the hostnames to allow sending these credentials to, one per line. An asterisk (*) may be used for subdomains. Ex: "example.com", "subdomain.example.com" or "*.example.com"',
              is_hidden: false,
              advanced: false,
              metadata: '{"format":"textarea"}',
              default_value: null,
              restrictions: null,
              display_order: 3,
              format: 'TEXTAREA',
            },
            'Health Check URL': {
              type: 'text',
              description: 'Enter a url to monitor the health of this connection.',
              is_hidden: false,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 4,
            },
            'Health Check Method': {
              type: 'singleChoice',
              description: 'Select which HTTP method to use for the health check request.',
              is_hidden: false,
              advanced: false,
              metadata: '',
              default_value: 'HEAD',
              restrictions: { choices: ['HEAD', 'GET'] },
              display_order: 5,
            },
            'Existing Connection': {
              type: 'connection',
              description: 'Existing connection to update, if any',
              is_hidden: true,
              advanced: false,
              metadata: '',
              default_value: null,
              restrictions: null,
              display_order: 6,
              connection_type_id: 'pagerduty.com:http-api:integration:1',
            },
          },
          required: ['Allowed Hostnames'],
        },
        secrets_schema: {
          $schema: 'https://json-schema.org/draft/2020-12/schema',
          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/secrets.json',
          title: 'Web API Integration Secrets',
          description: 'The secrets of a workflow integration connection to Web API',
          type: 'object',
          properties: {
            'Authentication Headers': {
              type: 'text',
              description:
                'Enter the headers to include in Web API calls made with this connection, one per line. Ex: "Authorization: Bearer XXXX"',
              is_hidden: false,
              advanced: false,
              metadata: '{"format":"textarea"}',
              default_value: null,
              restrictions: null,
              display_order: 1,
              format: 'TEXTAREA',
            },
            required: ['Authentication Headers'],
          },
        },
        html_url: 'https://subdomain.pagerduty.com/workflows/integrations/http-api',
        self: 'https://api.pagerduty.com/workflows/integrations/http-api',
        created_at: '2024-06-18T18:41:27.1+00:00',
        created_by: {
          id: 'P7F68N8',
          type: 'user_reference',
          summary: 'John Smith',
          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
          self: 'https://api.pagerduty.com/users/P7F68N8',
        },
      },
    ],
  },
} as const

export const WorkflowIntegrationConnectionExampleExample = {
  summary: 'Response Example',
  value: {
    connection: [
      {
        id: '5a8e88bb-2acd-4035-8f02-163c10f917b8',
        type: 'workflow_integration_connection',
        integration_id: 'http-api',
        name: 'My Connection',
        service_url: 'https://webhook.site',
        external_id: 'My Connection',
        external_id_label: 'Connection Name',
        is_default: true,
        health: {
          is_healthy: true,
          last_checked_at: '2024-07-18T21:16:51.511+00:00',
          health_message: 'Healthy',
        },
        configuration: {
          'Health Check URL': 'https://example.com/health',
          'Allowed Hostnames': 'webhook.site',
          'Health Check Method': 'GET',
          'Redacted Authentication Headers': 'x-api-key: ****',
        },
        secrets: null,
        teams: [],
        apps: [],
        html_url:
          'https://subdomain.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
        self: 'https://api.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
        created_at: '2024-06-18T18:41:27.1+00:00',
        created_by: {
          id: 'P7F68N8',
          type: 'user_reference',
          summary: 'John Smith',
          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
          self: 'https://api.pagerduty.com/users/P7F68N8',
        },
      },
    ],
  },
} as const

export const CreateWorkflowIntegrationConnectionExampleExample = {
  summary: 'Create or update Workflow Integration Connection example.',
  value: {
    connection: {
      name: 'My Connection',
      service_url: 'https://webhook.site',
      external_id: 'My Connection',
      external_id_label: 'Connection Name',
      configuration: {
        'Health Check URL': 'https://example.com/health',
        'Allowed Hostnames': 'webhook.site',
        'Health Check Method': 'GET',
      },
      secrets: { 'Authentication Headers': 'x-api-key: 1234abcd' },
      is_default: true,
      teams: [],
      apps: [],
    },
  },
} as const
