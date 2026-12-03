import { Elysia, t } from 'elysia'
import {
  ErrorWithIdSchema,
  TeamMemberSchema,
  TeamMemberStateSchema,
} from '../../components/schemas'
import { TeamMembersModel } from './model'

export const teamMembers = new Elysia()
  .model({
    ErrorWithId: ErrorWithIdSchema,
    TeamMember: TeamMemberSchema,
    TeamMemberState: TeamMemberStateSchema,
  })
  .get('/team-members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TeamMembersModel.getTeamMembersQuery,
    headers: TeamMembersModel.getTeamMembersHeaders,
    response: {
      200: TeamMembersModel.getTeamMembersResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a list of team members',
      description:
        'Get information about all the team members of your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getTeamMembers',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/team-members', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TeamMembersModel.inviteTeamMemberHeaders,
    body: TeamMembersModel.inviteTeamMemberBody,
    response: {
      201: TeamMembersModel.inviteTeamMemberResponse201,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Invite a new member to your business',
      description:
        'Invite a new member to your business account.\n\nWhen you invite a new team member to your business account, an invitation is sent to their email address that you provided in this request.\nTo join your business account, the new team member has to accept this invitation.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'inviteTeamMember',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/team-members/:team_member_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.getTeamMemberByIdParams,
    headers: TeamMembersModel.getTeamMemberByIdHeaders,
    response: {
      200: 'TeamMember',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a team member',
      description:
        'Get information about a specific team member by their ID.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getTeamMemberById',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/team-members/:team_member_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.deleteTeamMemberParams,
    headers: TeamMembersModel.deleteTeamMemberHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a team member',
      description:
        'Delete a specific member of your team.\n\n:::note\nThis action does not delete the person’s Revolut Business user account – it only removes them from your team.\nThey will lose access to your Revolut Business account and team but can still log in to Revolut Business.\nTheir user account will remain linked to any other teams and accounts it’s associated with.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deleteTeamMember',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .put('/team-members/:team_member_id/department', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.assignDepartmentParams,
    headers: TeamMembersModel.assignDepartmentHeaders,
    body: TeamMembersModel.assignDepartmentBody,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Assign a department to a team member',
      description:
        'Assign a department to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members) and [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'assignDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .delete('/team-members/:team_member_id/department', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.unassignDepartmentParams,
    headers: TeamMembersModel.unassignDepartmentHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove department from a team member',
      description:
        'Remove the department assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'unassignDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .put('/team-members/:team_member_id/manager', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.assignManagerParams,
    headers: TeamMembersModel.assignManagerHeaders,
    body: TeamMembersModel.assignManagerBody,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Assign a manager to a team member',
      description:
        'Assign a manager to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'assignManager',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .delete('/team-members/:team_member_id/manager', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.unassignManagerParams,
    headers: TeamMembersModel.unassignManagerHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove manager from a team member',
      description:
        'Remove the manager assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'unassignManager',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .put('/team-members/:team_member_id/role', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.updateTeamMemberRoleParams,
    headers: TeamMembersModel.updateTeamMemberRoleHeaders,
    body: TeamMembersModel.updateTeamMemberRoleBody,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: "Update a team member's role",
      description:
        'Update the role assigned to a specific team member.\n\n:::note\nYou cannot modify the business owner or assign the owner role to another team member.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateTeamMemberRole',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/team-members/:team_member_id/suspend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.suspendTeamMemberParams,
    headers: TeamMembersModel.suspendTeamMemberHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Suspend a team member',
      description:
        'Suspend a specific team member, preventing them from accessing the business.\n\nTo restore access, use the [Unsuspend a team member](#unsuspend-team-member) operation.\n\n:::note\nYou cannot suspend the business owner.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'suspendTeamMember',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/team-members/:team_member_id/unsuspend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamMembersModel.unsuspendTeamMemberParams,
    headers: TeamMembersModel.unsuspendTeamMemberHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Unsuspend a team member',
      description:
        'Unsuspend a [suspended](#suspend-team-member) team member, restoring their access to the business.\n\n:::note\nYou cannot unsuspend the business owner (the owner cannot be suspended).\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'unsuspendTeamMember',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
