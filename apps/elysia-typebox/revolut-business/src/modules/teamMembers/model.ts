import { t, type UnwrapSchema } from 'elysia'
import { TeamMemberSchema } from '../../components/schemas'

export const TeamMembersModel = {
  getTeamMembersQuery: t.Object({
    created_before: t.Optional(t.Date({ default: 'the date-time at which the request is made' })),
    limit: t.Optional(t.Number({ format: 'integer', minimum: 1, maximum: 1000, default: 100 })),
  }),
  getTeamMembersHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getTeamMembersResponse200: t.Array(TeamMemberSchema),
  inviteTeamMemberHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  inviteTeamMemberBody: t.Object({
    email: t.String({ format: 'email', description: 'The email address of the invited member.' }),
    role_id: t.String({
      description:
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
    }),
  }),
  inviteTeamMemberResponse201: t.Object({
    email: t.String({ format: 'email', description: 'The email address of the invited member.' }),
    id: t.String({ description: 'The ID of the invited member.' }),
    role_id: t.String({
      description:
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
    }),
    created_at: t.Date({ description: 'The date and time when the member was created.' }),
    updated_at: t.Date({ description: 'The date and time when the member was last updated.' }),
  }),
  getTeamMemberByIdParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  getTeamMemberByIdHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  deleteTeamMemberParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  deleteTeamMemberHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  assignDepartmentParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  assignDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  assignDepartmentBody: t.Object({
    department_id: t.String({
      format: 'uuid',
      description: 'The ID of the department to assign to the team member.',
    }),
  }),
  unassignDepartmentParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  unassignDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  assignManagerParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  assignManagerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  assignManagerBody: t.Object({
    manager_id: t.String({
      format: 'uuid',
      description: 'The ID of the manager to assign to the team member.',
    }),
  }),
  unassignManagerParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  unassignManagerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateTeamMemberRoleParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  updateTeamMemberRoleHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateTeamMemberRoleBody: t.Object({
    role_id: t.String({
      maxLength: 40,
      description:
        'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
    }),
  }),
  suspendTeamMemberParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  suspendTeamMemberHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  unsuspendTeamMemberParams: t.Object({
    team_member_id: t.String({ format: 'uuid', example: '76969b71-a123-42dc-b874-a34688d7bba4' }),
  }),
  unsuspendTeamMemberHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
} as const

export type TeamMembersModel = {
  [k in keyof typeof TeamMembersModel]: UnwrapSchema<(typeof TeamMembersModel)[k]>
}
