import { Elysia, t } from 'elysia'
import { RolesModel } from './model'

export const roles = new Elysia()
  .get('/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: RolesModel.rolesResponse200, 400: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'List roles',
      description:
        'List [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) on your account\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites** :\n*  Pro or higher plan. \n*  For setting the initial role, you must be the Account Owner. \n*  For subsequent role management, you must be the Account Owner or user with role management permissions.',
      operationId: 'roles',
      security: [{ OAuth: [] }],
    },
  })
  .post('/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: RolesModel.createRoleBody,
    response: {
      200: RolesModel.createRoleResponse200,
      201: RolesModel.createRoleResponse201,
      300: t.Void(),
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create a role',
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. \n\n**Pre-requisite:**<br>\n* Pro or higher plan.\n* For setting the initial role, you must be the Account Owner.<br>\n* For subsequent role management, you must be the Account Owner or user with role management permissions.<br>\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'createRole',
      security: [{ OAuth: [] }],
    },
  })
  .get('/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getRoleInformationParams,
    response: { 200: RolesModel.getRoleInformationResponse200, 300: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Get role information',
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list of privileges.\n\nUse this API to get information including specific privileges assigned to a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control).<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getRoleInformation',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.deleteRoleParams,
    response: { 200: t.Void(), 204: RolesModel.deleteRoleResponse204, 300: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role',
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to delete a role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteRole',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.updateRoleParams,
    body: RolesModel.updateRoleBody,
    response: { 200: RolesModel.updateRoleResponse200, 204: t.Void(), 300: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Update role information',
      description:
        'Each Zoom user automatically has a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to change the privileges, name and description of a specific role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.<br>**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateRole',
      security: [{ OAuth: [] }],
    },
  })
  .get('/roles/:roleId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.roleMembersParams,
    query: RolesModel.roleMembersQuery,
    response: { 200: RolesModel.roleMembersResponse200, 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'List members in a role',
      description:
        'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to list all the members that are assigned a specific role.\n\n**Scope:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'roleMembers',
      security: [{ OAuth: [] }],
    },
  })
  .post('/roles/:roleId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.AddRoleMembersParams,
    body: RolesModel.AddRoleMembersBody,
    response: { 201: RolesModel.AddRoleMembersResponse201, 400: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Assign a role',
      description:
        'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to [assign a role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control#h_748b6fd8-5057-4cf4-bbfd-787909c09db0) to members.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'AddRoleMembers',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/roles/:roleId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.roleMemberDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Unassign a role',
      description:
        "User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to unassign a user's role.\n\n**Scope:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.",
      operationId: 'roleMemberDelete',
      security: [{ OAuth: [] }],
    },
  })
