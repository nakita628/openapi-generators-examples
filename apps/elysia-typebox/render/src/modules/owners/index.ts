import { Elysia, t } from 'elysia'
import {
  AuditLogSchema,
  AuditLogActorSchema,
  AuditLogWithCursorSchema,
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  ErrorSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  TeamMemberSchema,
  TeamMemberRoleSchema,
  TeamMembersSchema,
} from '../../components/schemas'
import { OwnersModel } from './model'

export const owners = new Elysia()
  .model({
    AuditLog: AuditLogSchema,
    AuditLogActor: AuditLogActorSchema,
    AuditLogWithCursor: AuditLogWithCursorSchema,
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    Error: ErrorSchema,
    Owner: OwnerSchema,
    OwnerWithCursor: OwnerWithCursorSchema,
    TeamMember: TeamMemberSchema,
    TeamMemberRole: TeamMemberRoleSchema,
    TeamMembers: TeamMembersSchema,
  })
  .delete('/owners/:ownerId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnersModel.removeWorkspaceMemberParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Remove workspace member',
      description: 'Remove a user from the specified workspace.\n',
      operationId: 'remove-workspace-member',
    },
  })
  .patch('/owners/:ownerId/members/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OwnersModel.updateWorkspaceMemberParams,
    body: OwnersModel.updateWorkspaceMemberBody,
    response: {
      200: 'TeamMember',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Update workspace member role',
      description: 'Update the role of an existing workspace member.\n',
      operationId: 'update-workspace-member',
    },
  })
  .get('/owners', ({ query }) => { throw new Error('Not implemented') }, {
    query: OwnersModel.listOwnersQuery,
    response: {
      200: OwnersModel.listOwnersResponse200,
      401: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'List workspaces',
      description:
        'List the workspaces that your API key has access to, optionally filtered by name or owner email address.\n',
      operationId: 'list-owners',
    },
  })
  .get('/owners/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnersModel.retrieveOwnerParams,
    response: {
      200: 'Owner',
      401: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Retrieve workspace',
      description:
        "Retrieve the workspace with the provided ID.\n\nWorkspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace.\n",
      operationId: 'retrieve-owner',
    },
  })
  .get('/owners/:ownerId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnersModel.retrieveOwnerMembersParams,
    response: {
      200: 'TeamMembers',
      401: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'List workspace members',
      description: 'Retrieves the list of users belonging to the workspace with the provided ID.\n',
      operationId: 'retrieve-owner-members',
    },
  })
  .get('/owners/:ownerId/audit-logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OwnersModel.listOwnerAuditLogsParams,
    query: OwnersModel.listOwnerAuditLogsQuery,
    response: {
      200: OwnersModel.listOwnerAuditLogsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Audit Logs'],
      summary: 'List workspace audit logs',
      description:
        'Retrieve audit logs for a specific workspace with optional filtering and pagination.\n',
      operationId: 'list-owner-audit-logs',
    },
  })
