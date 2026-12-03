import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/permissions.listAll', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPermissionsListAllQuery,
    headers: ApiModel.getPermissionsListAllHeaders,
    response: {
      200: ApiModel.getPermissionsListAllResponse200,
      401: ApiModel.getPermissionsListAllResponse401,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'List All Permissions',
      description:
        "Returns the list of <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> from the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.73.0            | Added       |",
      operationId: 'get-permissions.listAll',
    },
  })
  .post('/api/v1/permissions.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1PermissionsUpdateHeaders,
    body: ApiModel.postApiV1PermissionsUpdateBody,
    response: {
      200: ApiModel.postApiV1PermissionsUpdateResponse200,
      400: ApiModel.postApiV1PermissionsUpdateResponse400,
      401: ApiModel.postApiV1PermissionsUpdateResponse401,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Update Permissions',
      description:
        "Update the <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> on the workspace.\nPermission required: `access-permissions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.66.0            | Added       |",
      operationId: 'post-api-v1-permissions.update',
    },
  })
  .post('/api/v1/permissions.addRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1PermissionsAddRoleHeaders,
    body: ApiModel.postApiV1PermissionsAddRoleBody,
    response: {
      200: ApiModel.postApiV1PermissionsAddRoleResponse200,
      400: ApiModel.postApiV1PermissionsAddRoleResponse400,
      401: ApiModel.postApiV1PermissionsAddRoleResponse401,
      403: ApiModel.postApiV1PermissionsAddRoleResponse403,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Add Permission to a Role',
      description:
        "Grant a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> to a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-permissions.addRole',
    },
  })
  .post('/api/v1/permissions.removeRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1PermissionsRemoveRoleHeaders,
    body: ApiModel.postApiV1PermissionsRemoveRoleBody,
    response: {
      200: ApiModel.postApiV1PermissionsRemoveRoleResponse200,
      400: ApiModel.postApiV1PermissionsRemoveRoleResponse400,
      401: ApiModel.postApiV1PermissionsRemoveRoleResponse401,
      403: ApiModel.postApiV1PermissionsRemoveRoleResponse403,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Remove Role from Permission',
      description:
        "Revoke a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> from a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-permissions.removeRole',
    },
  })
  .post('/api/v1/roles.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RolesCreateHeaders,
    body: ApiModel.postApiV1RolesCreateBody,
    response: {
      200: ApiModel.postApiV1RolesCreateResponse200,
      400: ApiModel.postApiV1RolesCreateResponse400,
      401: ApiModel.postApiV1RolesCreateResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create Role',
      description:
        "<div style=\"text-align: center; margin: 1rem 0 1rem 0;\"><img src=\"https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg\" alt=\"Premium tag\" style=\"display: block; margin: auto;\"></div>\n\nCreate a new <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>role</a> in the workspace. See <a href='https://docs.rocket.chat/v1/docs/custom-roles' target='_blank'>Custom Roles</a> for further information.\n\n* You can't create new roles with the same name as existing roles. For example, it is not possible to create a new role with the name `admin`.\n* The scope can either be `Users`(user level) or `Subscriptions`(room level).\n* Permission required: `access-permissions`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |\n|3.15.0            | The endpoint is no longer used to update roles.       |\n|0.70.0            | Added       |",
      operationId: 'post-api-v1-roles.create',
    },
  })
  .post('/api/v1/roles.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RolesUpdateHeaders,
    body: ApiModel.postApiV1RolesUpdateBody,
    response: {
      200: ApiModel.postApiV1RolesUpdateResponse200,
      400: ApiModel.postApiV1RolesUpdateResponse400,
      401: ApiModel.postApiV1RolesUpdateResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Update Role',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a role in the workspace.\n\nPermission required: `access-permissions`\n        \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |',
      operationId: 'post-api-v1-roles.update',
    },
  })
  .post('/api/v1/roles.addUserToRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RolesAddUserToRoleHeaders,
    body: ApiModel.postApiV1RolesAddUserToRoleBody,
    response: {
      200: ApiModel.postApiV1RolesAddUserToRoleResponse200,
      400: ApiModel.postApiV1RolesAddUserToRoleResponse400,
      401: ApiModel.postApiV1RolesAddUserToRoleResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Assign Role to User',
      description:
        'Assign a role to a user. Optionally, you can set this role to a user for a specific room.\n\n**Permissions required**:\n- `access-permissions`: Required to modify permissions for various roles\n- `assign-admin-role`: Permission to assign the admin role to other users\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
      operationId: 'post-api-v1-roles.addUserToRole',
    },
  })
  .get('/api/v1/roles.getUsersInRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RolesGetUsersInRoleQuery,
    headers: ApiModel.getApiV1RolesGetUsersInRoleHeaders,
    response: {
      200: ApiModel.getApiV1RolesGetUsersInRoleResponse200,
      400: ApiModel.getApiV1RolesGetUsersInRoleResponse400,
      401: ApiModel.getApiV1RolesGetUsersInRoleResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get Users of a Role',
      description:
        'Gets the users that belong to a specific role.\n**Permissions required**: \n- `access-permissions`: Required to modify permissions for various roles\n- `view-other-user-channels`: Permission to view channels owned by other users. Required if the request includes a `roomId`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0            | Added       |',
      operationId: 'get-api-v1-roles.getUsersInRole',
    },
  })
  .get('/api/v1/roles.list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1RolesListHeaders,
    response: {
      200: ApiModel.getApiV1RolesListResponse200,
      401: ApiModel.getApiV1RolesListResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get Roles',
      description:
        'Gets all the roles in the workspace.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.73.0            | Added `mandatory2fa` property       |\n|0.70.0            | Added       |',
      operationId: 'get-api-v1-roles.list',
    },
  })
  .get('/api/v1/roles.sync', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RolesSyncQuery,
    headers: ApiModel.getApiV1RolesSyncHeaders,
    response: {
      200: ApiModel.getApiV1RolesSyncResponse200,
      400: ApiModel.getApiV1RolesSyncResponse400,
      401: ApiModel.getApiV1RolesSyncResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get Updated Roles',
      description:
        'Gets the roles in the workspace that were created, updated, or deleted after a given date. \n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-roles.sync',
    },
  })
  .post('/api/v1/roles.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RolesDeleteHeaders,
    body: ApiModel.postApiV1RolesDeleteBody,
    response: {
      200: ApiModel.postApiV1RolesDeleteResponse200,
      400: ApiModel.postApiV1RolesDeleteResponse400,
      401: ApiModel.postApiV1RolesDeleteResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Delete Role',
      description:
        "Permission required: `access-permissions`\n- Roles that have the protected value as true can't be deleted (such as: `admin`, `moderator`, `user` and so on).\n- You cannot delete roles that are assigned to users. To do that, you must first remove this role from all the users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.17.0            | Added       |",
      operationId: 'post-api-v1-roles.delete',
    },
  })
  .post('/api/v1/roles.removeUserFromRole', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RolesRemoveUserFromRoleHeaders,
    body: ApiModel.postApiV1RolesRemoveUserFromRoleBody,
    response: {
      200: ApiModel.postApiV1RolesRemoveUserFromRoleResponse200,
      400: ApiModel.postApiV1RolesRemoveUserFromRoleResponse400,
      401: ApiModel.postApiV1RolesRemoveUserFromRoleResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Remove Role from User',
      description: 'Remove a role from a user. Permission required: `access-permissions`',
      operationId: 'post-api-v1-roles.removeUserFromRole',
    },
  })
  .get('/api/v1/roles.getUsersInPublicRoles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1RolesGetUsersInPublicRolesHeaders,
    response: {
      200: ApiModel.getApiV1RolesGetUsersInPublicRolesResponse200,
      401: ApiModel.getApiV1RolesGetUsersInPublicRolesResponse401,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get Users in Public Roles',
      description:
        'Use this endpoint to get the list of roles other than `user`, such as admin, livechat, and custom roles.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.10.0            | Added       |',
      operationId: 'get-api-v1-roles.getUsersInPublicRoles',
    },
  })
  .post('/api/v1/users.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersCreateHeaders,
    body: ApiModel.postApiV1UsersCreateBody,
    response: {
      200: ApiModel.postApiV1UsersCreateResponse200,
      400: ApiModel.postApiV1UsersCreateResponse400,
      401: ApiModel.postApiV1UsersCreateResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create User',
      description:
        'Create a new user in your workspace. This endpoint is typically used by admins to create user accounts in the workspace.\n\nPermissions required:\n- `create-user`: Permission to create users\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|0.48.0            | `role` property is now `roles` which is an array of strings for the roles to create the user with.       |\n|0.45.0            | Users created via this now join the default channels.       |\n|0.40.0            | Added       |',
      operationId: 'post-api-v1-users.create',
    },
  })
  .post('/api/v1/users.register', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersRegisterBody,
    response: {
      200: ApiModel.postApiV1UsersRegisterResponse200,
      400: ApiModel.postApiV1UsersRegisterResponse400,
    },
    detail: {
      tags: ['Users'],
      summary: 'Register User',
      description:
        "* An external member can use this endpoint to create an account on the workspace.\n* The number of requests you can make and the interval between each request depends on the workspace's rate limiter settings. You can find the settings from **Manage** > **Workspace** > **Settings** > **Rate Limiter** > **API Rate Limiter**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.50.0            | Added       |",
      operationId: 'post-api-v1-users.register',
    },
  })
  .post('/api/v1/users.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersUpdateHeaders,
    body: ApiModel.postApiV1UsersUpdateBody,
    response: {
      200: ApiModel.postApiV1UsersUpdateResponse200,
      400: ApiModel.postApiV1UsersUpdateResponse400,
      401: ApiModel.postApiV1UsersUpdateResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update User Details',
      description:
        "Use this endpoint to update the details of an existing user. This endpoint requires 2FA.\n\n**Permissions required**:\n- `edit-other-user-password`: Permission to modify other user's passwords\n- `edit-other-user-info_description`: Permission to change other user's name, username or email address\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|7.0.0             | Removed upsert behaviour and stopped allowing `joinDefaultChannels` param|\n|0.48.0            | Renamed to `users.update`       |\n|0.35.0            | Added       |",
      operationId: 'post-api-v1-users.update',
    },
  })
  .post('/api/v1/users.updateOwnBasicInfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersUpdateOwnBasicInfoHeaders,
    body: ApiModel.postApiV1UsersUpdateOwnBasicInfoBody,
    response: {
      200: ApiModel.postApiV1UsersUpdateOwnBasicInfoResponse200,
      400: ApiModel.postApiV1UsersUpdateOwnBasicInfoResponse400,
      401: ApiModel.postApiV1UsersUpdateOwnBasicInfoResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Own Basic Information',
      description:
        "Update your account information using this endpoint.\n* To change your email or password, you must confirm it using TOTP. If you don't have 2FA enabled in your account (token code or email), TOTP will require the current password method. Note that if 2FA is not enabled in the workspace, the 2FA headers are not required.\n* If you add the `currentPassword` encrypted in SHA256 to the request body, the request won't require TOTP again.\n\nRequests are limited to 5 per minute per client IP address. Users with the `api-bypass-rate-limit` permission are not rate limited.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.1.0            | Rate limit raised to 5/min. `newPassword` limited to 256 characters. |\n|9.0.0            | Added the `phones` field.       |\n|6.4.0            | Add `bio` and `statusType` parameters.       |\n|0.62.2            | Added       |",
      operationId: 'post-api-v1-users.updateOwnBasicInfo',
    },
  })
  .get('/api/v1/users.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersInfoQuery,
    headers: ApiModel.getApiV1UsersInfoHeaders,
    response: {
      200: ApiModel.getApiV1UsersInfoResponse200,
      400: ApiModel.getApiV1UsersInfoResponse400,
      401: ApiModel.getApiV1UsersInfoResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: "Get User's Info",
      description:
        "Retrieves information about a user, limited to the details the caller is allowed to view. Look up the user by `userId`, `username`, `importId`, `email`, or `sipExtension`. Provide exactly one of these parameters per request.\n\nThis endpoint doesn't support the `fields` parameter. Use `includeUserRooms` instead.\n\nWhen the Premium **User status hiding** feature is enabled and the requested user has hidden their status from the caller, the response shows the user as `offline` and omits `statusText`, `statusSource`, `statusExpiresAt`, `statusDefault`, and `statusConnection`. This restriction also applies to administrators. Users always see their own status.\n\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|8.8.0             | Added status visibility filtering |\n|8.5.0             | Added `freeSwitchExtension` query parameter for user lookup |\n|8.4.0             | Added `email` query parameter for user lookup |\n|7.0.0             | Removed the `fields` query parameter       |\n|3.4.0             | Added `unread` property inside `rooms` object       |\n|0.70.0            | Added `rooms` property to response if the user request it and has the `view-other-user-channels` permission       |\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.info`       |\n|0.35.0            | Added       |",
      operationId: 'get-api-v1-users.info',
    },
  })
  .get('/api/v1/users.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersListQuery,
    headers: ApiModel.getApiV1UsersListHeaders,
    response: {
      200: ApiModel.getApiV1UsersListResponse200,
      400: ApiModel.getApiV1UsersListResponse400,
      401: ApiModel.getApiV1UsersListResponse401,
      403: ApiModel.getApiV1UsersListResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Users List',
      description:
        "Retrieves workspace users and the information the caller is allowed to view.\nFilter by `username`, `email`, or custom field values to locate a user and obtain their `userId` for the `users.info` endpoint.\n\nThe response only contains the default user fields. To read `customFields`, set `includeCustomFields` to `true`. Other fields, such as `utcOffset`, `nickname`, `bio`, and `statusText`, are not returned by this endpoint. Use the `users.info` endpoint instead.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-full-other-user-info`: View complete user details, such as account creation and last login. Also required to use the `customFields` and `includeCustomFields` parameters.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `query` and `fields` parameters. Requests that include them return a `400` error. Added the `username`, `customFields`, and `includeCustomFields` query parameters.       |\n|8.8.0             | Added status visibility filtering |\n|8.4.0             | Added `email` query parameter for filtering |\n|0.49.0            | `Count` and `offset` query parameters supported.       |\n|0.35.0            | Added       |",
      operationId: 'get-api-v1-users.list',
    },
  })
  .post('/api/v1/users.setAvatar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersSetAvatarHeaders,
    body: ApiModel.postApiV1UsersSetAvatarBody,
    response: {
      200: ApiModel.postApiV1UsersSetAvatarResponse200,
      400: ApiModel.postApiV1UsersSetAvatarResponse400,
      401: ApiModel.postApiV1UsersSetAvatarResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Set User Avatar',
      description:
        "Use this endpoint to change your or another user's avatar. You can change avatars only if the `AllowUserAvatarChange` setting under **Accounts** is enabled. To change another user's avatar, you need the permission: `edit-other-user-avatar`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0             | Added optional `service` multipart field (stored as `avatarOrigin`)       |\n|0.56.0            | Add support for `username` argument.       |\n|0.48.0            | Set other users avatars if the callee has permission.       |\n|0.46.0            | Added       |",
      operationId: 'post-api-v1-users.setAvatar',
    },
  })
  .get('/api/v1/users.getAvatar', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersGetAvatarQuery,
    headers: ApiModel.getApiV1UsersGetAvatarHeaders,
    response: { 200: t.Void(), 400: ApiModel.getApiV1UsersGetAvatarResponse400 },
    detail: {
      tags: ['Users'],
      summary: 'Get User Avatar',
      description:
        "View a user's avatar.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|0.50.0        | Added       |",
      operationId: 'get-api-v1-users.getAvatar',
    },
  })
  .post('/api/v1/users.resetAvatar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersResetAvatarHeaders,
    body: ApiModel.postApiV1UsersResetAvatarBody,
    response: {
      200: ApiModel.postApiV1UsersResetAvatarResponse200,
      400: ApiModel.postApiV1UsersResetAvatarResponse400,
      401: ApiModel.postApiV1UsersResetAvatarResponse401,
      403: ApiModel.postApiV1UsersResetAvatarResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Reset Avatar',
      description:
        "Reset a user's avatar to the default icon. By default, icons contain the user's initials.\nPermissions required, if the setting `AllowUserAvatarChange` is enabled: \n  * `edit-other-user-avatar`: Permission to change other user's avatar\n  * `manage-moderation-actions`: Permission to manage moderation actions, perform actions on reported users\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |0.55.0            | Added       |",
      operationId: 'post-api-v1-users.resetAvatar',
    },
  })
  .post('/api/v1/users.setStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersSetStatusHeaders,
    body: ApiModel.postApiV1UsersSetStatusBody,
    response: {
      200: ApiModel.postApiV1UsersSetStatusResponse200,
      400: ApiModel.postApiV1UsersSetStatusResponse400,
      401: ApiModel.postApiV1UsersSetStatusResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Set User Status',
      description:
        "* You can set the status for yourself or another user. The `AllowUserStatusMessageChange` setting must be enabled in the `Accounts` workspace settings.\n* To change another user's status, you must have the `edit-other-user-info` permission.\n* According to your workspace settings (under **Accounts**), you will only be able to set the invisible or `offline` status if the `Allow Invisible status option` setting is enabled.\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.1.0            | Unknown top-level body fields return `400`. Validation error messages changed. |\n  |8.6.0            | Added `expiresAt` request parameter for timed status expiration. |\n  |1.2.0            | Added       |",
      operationId: 'post-api-v1-users.setStatus',
    },
  })
  .get('/api/v1/users.getStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersGetStatusQuery,
    response: {
      200: ApiModel.getApiV1UsersGetStatusResponse200,
      401: ApiModel.getApiV1UsersGetStatusResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Status',
      description:
        "Gets a user's status in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added `statusSource` and `statusExpiresAt` response fields. |\n|1.2.0            | Added       |",
      operationId: 'get-api-v1-users.getStatus',
    },
  })
  .post('/api/v1/users.setActiveStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersSetActiveStatusHeaders,
    body: ApiModel.postApiV1UsersSetActiveStatusBody,
    response: {
      200: ApiModel.postApiV1UsersSetActiveStatusResponse200,
      400: ApiModel.postApiV1UsersSetActiveStatusResponse400,
      401: ApiModel.postApiV1UsersSetActiveStatusResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: "Set User's Status Active",
      description:
        "Activate or deactivate a user in the workspace.\n\nAny one of the following permissions is required:\n* `edit-other-user-active-status`: Change another user's active status.\n* `manage-moderation-actions`: Manage moderation actions on reported users.\n\nWhen a user is deactivated (`activeStatus=false`), Rocket.Chat revokes all of the user's login tokens and OAuth access tokens, refresh tokens, and authorization codes. The user can no longer call the REST API with previously issued OAuth credentials.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added OAuth access token, refresh token, and authorization code revocation on deactivation. |\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.75.0            | Added       |",
      operationId: 'post-api-v1-users.setActiveStatus',
    },
  })
  .post('/api/v1/users.deactivateIdle', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersDeactivateIdleHeaders,
    body: ApiModel.postApiV1UsersDeactivateIdleBody,
    response: {
      200: ApiModel.postApiV1UsersDeactivateIdleResponse200,
      400: ApiModel.postApiV1UsersDeactivateIdleResponse400,
      401: ApiModel.postApiV1UsersDeactivateIdleResponse401,
      403: ApiModel.postApiV1UsersDeactivateIdleResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Deactivate Idle Users',
      description:
        "Automatically deactivate idle users in your workspace based on the number of days and roles.\n\nFor every user that this endpoint deactivates, Rocket.Chat clears the user's login tokens and revokes their OAuth access tokens, refresh tokens, and authorization codes. Deactivated users can no longer call the REST API with previously issued OAuth credentials.\n\nPermission required: `edit-other-user-active-status`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added login and OAuth token revocation for users deactivated by this endpoint. |\n|3.1.0            | Added       |",
      operationId: 'post-api-v1-users.deactivateIdle',
    },
  })
  .get('/api/v1/users.getPresence', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersGetPresenceQuery,
    headers: ApiModel.getApiV1UsersGetPresenceHeaders,
    response: {
      200: ApiModel.getApiV1UsersGetPresenceResponse200,
      401: ApiModel.getApiV1UsersGetPresenceResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: "Get Specific User's Presence",
      description:
        "Get a user's presence in the workspace (offline, busy, active, or away).\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.getPresence`       |\n|0.35.0            | Added       |",
      operationId: 'get-api-v1-users.getPresence',
    },
  })
  .get('/api/v1/users.presence', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersPresenceQuery,
    headers: ApiModel.getApiV1UsersPresenceHeaders,
    response: {
      200: ApiModel.getApiV1UsersPresenceResponse200,
      401: ApiModel.getApiV1UsersPresenceResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Users Presence',
      description:
        'Get presence of multiple workspace users. You can filter by date and user IDs.\n\nIf the `Presence_broadcast_disabled` setting is true, the endpoint returns an empty array. You can find this setting under **Manage** > **Workspace** > **Settings** > **Troubleshoot**.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller are omitted from the response. This applies to full results and requests filtered by `from` or `ids`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|8.6.0            | Added `statusSource` and `statusExpiresAt` to returned user objects. |\n|8.5.0            | Restored comma-separated `ids` query parameter support.       |\n|1.1.0            | Added       |',
      operationId: 'get-api-v1-users.presence',
    },
  })
  .post('/api/v1/users.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersDeleteHeaders,
    body: ApiModel.postApiV1UsersDeleteBody,
    response: {
      200: ApiModel.postApiV1UsersDeleteResponse200,
      400: ApiModel.postApiV1UsersDeleteResponse400,
      401: ApiModel.postApiV1UsersDeleteResponse401,
      403: ApiModel.postApiV1UsersDeleteResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete User',
      description:
        'Permanently deletes an existing user from your workspace. Permission required: `delete-user`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.35.0            | Added       |',
      operationId: 'post-api-v1-users.delete',
    },
  })
  .post('/api/v1/users.deleteOwnAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersDeleteOwnAccountHeaders,
    body: ApiModel.postApiV1UsersDeleteOwnAccountBody,
    response: {
      200: ApiModel.postApiV1UsersDeleteOwnAccountResponse200,
      400: ApiModel.postApiV1UsersDeleteOwnAccountResponse400,
      401: ApiModel.postApiV1UsersDeleteOwnAccountResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete Own Account',
      description:
        'Deletes your own user account. Requires the `Allow Users to Delete Own Account` setting enabled. Access this setting from **Manage** > **Workspace** > **Settings** > **Accounts**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.67.0            | Added       |',
      operationId: 'post-api-v1-users.deleteOwnAccount',
    },
  })
  .post('/api/v1/users.createToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersCreateTokenHeaders,
    body: ApiModel.postApiV1UsersCreateTokenBody,
    response: {
      200: ApiModel.postApiV1UsersCreateTokenResponse200,
      400: ApiModel.postApiV1UsersCreateTokenResponse400,
      401: ApiModel.postApiV1UsersCreateTokenResponse401,
      403: ApiModel.postApiV1UsersCreateTokenResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create Users Token',
      description:
        'As a workspace admin, you can create temporary authentication tokens for users. This is the same type of session authentication token a user gets via <a href="https://developer.rocket.chat/apidocs/login-with-username-and-password" target="_blank">login</a> and expires the same way.\n* To use this endpoint, you must set a secret with the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> in your deployment configuration. This secret will be used to authorize all requests made to this endpoint.\n* For SaaS workspaces, <a href="https://desk.rocket.chat/portal/en/signin" target="_blank">contact</a> support to set this variable.\n* Permission required: `user-generate-access-token`. This permission is required only when you generate a token for another user; it is not required when you generate a token for your own account.\n* The maximum number of login tokens per user is 50. See this <a href=\'https://github.com/RocketChat/Rocket.Chat/pull/32216\' target=\'_blank\'>GitHub PR</a> for details.\n  \n### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |8.7.0             | Enforced the `user-generate-access-token` permission when generating a token for another user.|\n  |8.0.0             | Added `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> to define a shared secret that will be used to authorize this endpoint.|\n  |2.1.0            | Added ENV VAR to be able to use this endpoint (process.env.CREATE_TOKENS_FOR_USERS).       |\n  |0.56.0            | Added       |',
      operationId: 'post-api-v1-users.createToken',
    },
  })
  .get('/api/v1/users.getPreferences', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersGetPreferencesHeaders,
    response: {
      200: ApiModel.getApiV1UsersGetPreferencesResponse200,
      401: ApiModel.getApiV1UsersGetPreferencesResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: "Get User's Preferences",
      description: 'Gets all the preferences of the authenticated user in the workspace.',
      operationId: 'get-api-v1-users.getPreferences',
    },
  })
  .post('/api/v1/users.setPreferences', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersSetPreferencesHeaders,
    body: ApiModel.postApiV1UsersSetPreferencesBody,
    response: {
      200: ApiModel.postApiV1UsersSetPreferencesResponse200,
      400: ApiModel.postApiV1UsersSetPreferencesResponse400,
      401: ApiModel.postApiV1UsersSetPreferencesResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Set User Preferences',
      description:
        "Set preferences for your account. If you want to edit another user's preferences, you need the permission `edit-other-user-info`.\n\nUse `statusVisibilityDenied` to specify the usernames of people who cannot see your presence and status message. Send an empty array to clear the list. Status hiding takes effect only when the Premium **User status hiding** setting (`Accounts_StatusVisibility_Enabled`) is enabled. You can change only your own list; if `userId` identifies another user, this preference is ignored.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0            | Added the `sidebarCategories` preference. |\n|8.8.0            | Added the `statusVisibilityDenied` preference. |\n|8.6.0            | Added `utcOffset` property.       |\n|2.3.0            | Added `desktopNotificationRequireInteraction` property.       |",
      operationId: 'post-api-v1-users.setPreferences',
    },
  })
  .post('/api/v1/users.forgotPassword', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersForgotPasswordBody,
    response: {
      200: ApiModel.postApiV1UsersForgotPasswordResponse200,
      400: ApiModel.postApiV1UsersForgotPasswordResponse400,
    },
    detail: {
      tags: ['Users'],
      summary: 'Forgot Password',
      description:
        'Send an email to reset your password. Ensure that you have completed the configuration of the email; otherwise, your users will not receive the mail normally. Access this from **Manage** > **Workspace** > **Settings** > **Email**.\n\nTo use this endpoint, the `PasswordReset` setting must be enabled in **Settings** > **Accounts** > **Registration** > **Password Reset**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.64.0            | Added       |',
      operationId: 'post-api-v1-users.forgotPassword',
    },
  })
  .get('/api/v1/users.getUsernameSuggestion', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersGetUsernameSuggestionHeaders,
    response: {
      200: ApiModel.getApiV1UsersGetUsernameSuggestionResponse200,
      401: ApiModel.getApiV1UsersGetUsernameSuggestionResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Username Suggestion',
      description:
        'Get a username suggestion for the authenticated user.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
      operationId: 'get-api-v1-users.getUsernameSuggestion',
    },
  })
  .get('/api/v1/users.getAvatarSuggestion', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersGetAvatarSuggestionHeaders,
    response: {
      200: ApiModel.getApiV1UsersGetAvatarSuggestionResponse200,
      401: ApiModel.getApiV1UsersGetAvatarSuggestionResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Avatar Suggestion',
      description:
        'Use this endpoint to get avatar suggestions for the user from their connected OAuth services. The response is empty if no suggestions are found.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Removed Gravatar suggestions.       |',
      operationId: 'get-api-v1-users.getAvatarSuggestion',
    },
  })
  .get('/api/v1/users.checkUsernameAvailability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersCheckUsernameAvailabilityQuery,
    headers: ApiModel.getApiV1UsersCheckUsernameAvailabilityHeaders,
    response: {
      200: ApiModel.getApiV1UsersCheckUsernameAvailabilityResponse200,
      400: ApiModel.getApiV1UsersCheckUsernameAvailabilityResponse400,
      401: ApiModel.getApiV1UsersCheckUsernameAvailabilityResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Check Username Availability',
      description: 'Check if the username is available or used by another user',
      operationId: 'get-api-v1-users.checkUsernameAvailability',
    },
  })
  .post('/api/v1/users.generatePersonalAccessToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersGeneratePersonalAccessTokenHeaders,
    body: ApiModel.postApiV1UsersGeneratePersonalAccessTokenBody,
    response: {
      200: ApiModel.postApiV1UsersGeneratePersonalAccessTokenResponse200,
      400: ApiModel.postApiV1UsersGeneratePersonalAccessTokenResponse400,
      401: ApiModel.postApiV1UsersGeneratePersonalAccessTokenResponse401,
      403: ApiModel.postApiV1UsersGeneratePersonalAccessTokenResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Generate Personal Access Token',
      description:
        'Permission required: `create-personal-access-tokens`. \n\n* This endpoint requires <a href="https://developer.rocket.chat/apidocs/introduction-to-two-factor-authentication" target="_blank">two-factor authentication</a>.\n\n* Note that the generated access tokens are irrecoverable, so storing them safely is essential. If a token is lost or forgotten, it can be regenerated or deleted.\n* When making calls to the API that mandate authentication, include the generated token in the `X-Auth-Token` header and your user ID in the `X-User-Id` header to authenticate the requests.\nVisit the <a href="https://docs.rocket.chat/docs/manage-personal-access-tokens" target="_blank"> Personal Access Token user guide</a> for more details.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.1.0            | Added `bypassTwoFactor` param       |\n|0.69.0            | Added       |',
      operationId: 'post-api-v1-users.generatePersonalAccessToken',
    },
  })
  .post('/api/v1/users.regeneratePersonalAccessToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenHeaders,
    body: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenBody,
    response: {
      200: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenResponse200,
      400: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenResponse400,
      401: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenResponse401,
      403: ApiModel.postApiV1UsersRegeneratePersonalAccessTokenResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Regenerate Personal Access Token',
      description:
        'Permission required: `create-personal-access-tokens`.\nThis endpoint requires 2FA.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
      operationId: 'post-api-v1-users.regeneratePersonalAccessToken',
    },
  })
  .get('/api/v1/users.getPersonalAccessTokens', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersGetPersonalAccessTokensHeaders,
    response: {
      200: ApiModel.getApiV1UsersGetPersonalAccessTokensResponse200,
      401: ApiModel.getApiV1UsersGetPersonalAccessTokensResponse401,
      403: ApiModel.getApiV1UsersGetPersonalAccessTokensResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Personal Access Tokens',
      description:
        'Permission required: `create-personal-access-tokens`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
      operationId: 'get-api-v1-users.getPersonalAccessTokens',
    },
  })
  .post('/api/v1/users.removePersonalAccessToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersRemovePersonalAccessTokenHeaders,
    body: ApiModel.postApiV1UsersRemovePersonalAccessTokenBody,
    response: {
      200: ApiModel.postApiV1UsersRemovePersonalAccessTokenResponse200,
      400: ApiModel.postApiV1UsersRemovePersonalAccessTokenResponse400,
      401: ApiModel.postApiV1UsersRemovePersonalAccessTokenResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove Personal Access Token',
      description:
        'This endpoint requires 2FA and the `create-personal-access-tokens` permission.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.69.0            | Added       |',
      operationId: 'post-api-v1-users.removePersonalAccessToken',
    },
  })
  .get('/api/v1/users.requestDataDownload', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersRequestDataDownloadQuery,
    headers: ApiModel.getApiV1UsersRequestDataDownloadHeaders,
    response: {
      200: ApiModel.getApiV1UsersRequestDataDownloadResponse200,
      401: ApiModel.getApiV1UsersRequestDataDownloadResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Request Data Download',
      description:
        "Request download of your personal data using this endpoint. The <a href='https://docs.rocket.chat/v1/docs/user-data-download' target='_blank'>User Data Download</a> feature must be configured in the workspace by the admin. The exported file is available in the configured directory.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added as `users.requestDataDownload`       |",
      operationId: 'get-api-v1-users.requestDataDownload',
    },
  })
  .post('/api/v1/users.logoutOtherClients', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersLogoutOtherClientsHeaders,
    response: {
      200: ApiModel.postApiV1UsersLogoutOtherClientsResponse200,
      401: ApiModel.postApiV1UsersLogoutOtherClientsResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Logout Other Clients',
      description:
        'Logs out of user sessions in other clients while keeping the current session active. The response the current token and its expiration date. Requires the `LoginExpiration` settings enabled in **Accounts** > **Login Expiration in Days** which defines how long a login token remains valid before expiration.\n',
      operationId: 'post-api-v1-users.logoutOtherClients',
    },
  })
  .get('/api/v1/users.autocomplete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersAutocompleteQuery,
    headers: ApiModel.getApiV1UsersAutocompleteHeaders,
    response: {
      200: ApiModel.getApiV1UsersAutocompleteResponse200,
      400: ApiModel.getApiV1UsersAutocompleteResponse400,
      401: ApiModel.getApiV1UsersAutocompleteResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Autocomplete User',
      description: 'List the users whose names match a given pattern.',
      operationId: 'get-api-v1-users.autocomplete',
    },
  })
  .post('/api/v1/users.removeOtherTokens', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersRemoveOtherTokensHeaders,
    response: {
      200: ApiModel.postApiV1UsersRemoveOtherTokensResponse200,
      401: ApiModel.postApiV1UsersRemoveOtherTokensResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove Other Tokens',
      description:
        "Remove user's login tokens. This endpoint is primarily used when a user changes their password and they need to log in to the workspace again on other devices.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |",
      operationId: 'post-api-v1-users.removeOtherTokens',
    },
  })
  .post('/api/v1/users.resetE2EKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersResetE2EKeyHeaders,
    body: ApiModel.postApiV1UsersResetE2EKeyBody,
    response: {
      200: ApiModel.postApiV1UsersResetE2EKeyResponse200,
      400: ApiModel.postApiV1UsersResetE2EKeyResponse400,
      401: ApiModel.postApiV1UsersResetE2EKeyResponse401,
      403: ApiModel.postApiV1UsersResetE2EKeyResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Reset Users E2E Key',
      description:
        '<a href="https://docs.rocket.chat/docs/manage-your-account-settings#endtoend-encryption" target="_blank">Reset the E2E key</a> for your account or another user in the workspace.\n* To reset other users\' E2EE key, you need the `edit-other-user-e2ee` permission.\n* This endpoint requires 2FA, if 2FA is enabled and configured on your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
      operationId: 'post-api-v1-users.resetE2EKey',
    },
  })
  .post('/api/v1/users.resetTOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersResetTOTPHeaders,
    body: ApiModel.postApiV1UsersResetTOTPBody,
    response: {
      200: ApiModel.postApiV1UsersResetTOTPResponse200,
      400: ApiModel.postApiV1UsersResetTOTPResponse400,
      401: ApiModel.postApiV1UsersResetTOTPResponse401,
      403: ApiModel.postApiV1UsersResetTOTPResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Reset Users TOTP',
      description:
        'Reset 2FA via TOTP for a user in the workspace. Make sure that the `Enable Two Factor Authentication` setting is enabled under **Manage** > **Workspace** > **Settings** > **Accounts** > **Two Factor Authentication**.\n* Permission required: `edit-other-user-totp`.\n* It requires two-factor authentication, if 2FA is enabled and configured in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
      operationId: 'post-api-v1-users.resetTOTP',
    },
  })
  .get('/api/v1/users.listTeams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersListTeamsQuery,
    headers: ApiModel.getApiV1UsersListTeamsHeaders,
    response: {
      200: ApiModel.getApiV1UsersListTeamsResponse200,
      400: ApiModel.getApiV1UsersListTeamsResponse400,
      401: ApiModel.getApiV1UsersListTeamsResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: "List User's Teams",
      description:
        'Get the list of teams that a specific user is a member of. The teams returned by the endpoint depend on your permissions. To view all teams, you need the `view-all-teams` permission.',
      operationId: 'get-api-v1-users.listTeams',
    },
  })
  .post('/api/v1/moderation.reportUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ModerationReportUserHeaders,
    body: ApiModel.postApiV1ModerationReportUserBody,
    response: {
      200: ApiModel.postApiV1ModerationReportUserResponse200,
      400: ApiModel.postApiV1ModerationReportUserResponse400,
      401: ApiModel.postApiV1ModerationReportUserResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Report User',
      description:
        'Report a user for offensive messages in the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
      operationId: 'post-api-v1-moderation.reportUser',
    },
  })
  .post('/api/v1/users.logout', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersLogoutHeaders,
    body: ApiModel.postApiV1UsersLogoutBody,
    response: {
      200: ApiModel.postApiV1UsersLogoutResponse200,
      401: ApiModel.postApiV1UsersLogoutResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Logout User',
      description:
        "Log out of your account. You can also log out of another user's session. You will need the `logout-other-user` permission.",
      operationId: 'post-api-v1-users.logout',
    },
  })
  .post('/api/v1/ldap.syncNow', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LdapSyncNowHeaders,
    response: {
      200: ApiModel.postApiV1LdapSyncNowResponse200,
      400: ApiModel.postApiV1LdapSyncNowResponse400,
      401: ApiModel.postApiV1LdapSyncNowResponse401,
    },
    detail: {
      tags: ['LDAP'],
      summary: 'LDAP Sync',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSyncs your <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap" target="_blank">LDAP data</a> based on the <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap/ldap-data-sync-settings" target="_blank">data sync configurations</a>. This endpoint requires 2FA.\n\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `sync-auth-services-users`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Moved to premium plans. Added the `LDAP_Background_Sync_disabled` and `LDAP_Sync_failed` errors. |\n|5.2.0            | Include `syncAvatars`       |\n|4.0.0            | Added       |',
      operationId: 'post-api-v1-ldap.syncNow',
    },
  })
  .post('/api/v1/ldap.testConnection', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LdapTestConnectionHeaders,
    response: {
      200: ApiModel.postApiV1LdapTestConnectionResponse200,
      400: ApiModel.postApiV1LdapTestConnectionResponse400,
      401: ApiModel.postApiV1LdapTestConnectionResponse401,
      403: ApiModel.postApiV1LdapTestConnectionResponse403,
    },
    detail: {
      tags: ['LDAP'],
      summary: 'Test LDAP Connection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if Rocket.Chat can connect to the specified LDAP server using the port and host provided in the Rocket.Chat settings.\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. |\n| 9.0.0   | Added the `LDAP_Bind_failed` and `LDAP_Connection_failed_reason` errors. Removed the `Connection_failed` error. |',
      operationId: 'post-api-v1-ldap.testConnection',
    },
  })
  .post('/api/v1/ldap.testSearch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LdapTestSearchHeaders,
    body: ApiModel.postApiV1LdapTestSearchBody,
    response: {
      200: ApiModel.postApiV1LdapTestSearchResponse200,
      400: ApiModel.postApiV1LdapTestSearchResponse400,
      401: ApiModel.postApiV1LdapTestSearchResponse401,
      403: ApiModel.postApiV1LdapTestSearchResponse403,
    },
    detail: {
      tags: ['LDAP'],
      summary: 'Test LDAP User Search',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if a given username can be found in the LDAP server using the authentication and filter <a href=\'https://docs.rocket.chat/docs/configure-ldap-connection\' target=\'_blank\'>settings</a> provided to Rocket.Chat.\nMake sure LDAP is enabled in **Settings** > **LDAP** > **Enable** before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. Requires a license with the `ldap-enterprise` module. |\n| 9.0.0   | Added the `LDAP_Bind_failed`, `LDAP_User_not_found`, and `LDAP_Multiple_users_found` errors. |',
      operationId: 'post-api-v1-ldap.testSearch',
    },
  })
  .get('/api/v1/avatar/:subject', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AvatarSubjectParams,
    query: ApiModel.getApiV1AvatarSubjectQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get Avatars',
      description:
        "Note:\n  * This is a RESTful endpoint that sits separately from the REST API in the server codebase and behaves slightly differently.\n  * The `rc_uid` and `rc_token` can alternately be provided as cookies (already present in the web interface), but not as auth headers.\n  * When requesting the avatar of a user, if they have a custom avatar set, this will override the user's choices of format or size.\n  * If no uploaded avatar exists for a user, a default one will be generated for them based on the initial of their username in a randomly colored square.\n  * If `UI_Use_Name_Avatar` is set and the user has a real name set, the generated avatar will be based on their actual name instead of the username.\n  * If no format is requested, or the format requested isn't supported, the format returned will be SVG.",
      operationId: 'get-api-v1-avatar-subject',
    },
  })
  .post('/api/v1/users.sendWelcomeEmail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersSendWelcomeEmailHeaders,
    body: ApiModel.getApiV1UsersSendWelcomeEmailBody,
    response: {
      200: ApiModel.getApiV1UsersSendWelcomeEmailResponse200,
      400: ApiModel.getApiV1UsersSendWelcomeEmailResponse400,
      401: ApiModel.getApiV1UsersSendWelcomeEmailResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Send Welcome Email to User',
      description:
        "Ensure that you have configured the <a href='https://docs.rocket.chat/docs/email' target='_blank'>email settings</a> in your workspace to send emails. \n\nPermission required: `send-mail`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.8.0         | Added       |",
      operationId: 'get-api-v1-users.sendWelcomeEmail',
    },
  })
  .post('/api/v1/sendInvitationEmail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SendInvitationEmailHeaders,
    body: ApiModel.postApiV1SendInvitationEmailBody,
    response: {
      200: ApiModel.postApiV1SendInvitationEmailResponse200,
      400: ApiModel.postApiV1SendInvitationEmailResponse400,
      401: ApiModel.postApiV1SendInvitationEmailResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Send Invitation Email',
      description: 'Send workspace invitation emails using this endpoint.',
      operationId: 'post-api-v1-sendInvitationEmail',
    },
  })
  .post('/api/v1/users.sendConfirmationEmail', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersSendConfirmationEmailBody,
    response: {
      200: ApiModel.postApiV1UsersSendConfirmationEmailResponse200,
      400: ApiModel.postApiV1UsersSendConfirmationEmailResponse400,
    },
    detail: {
      tags: ['Users'],
      summary: 'Send Email Verification',
      description:
        "Send an email to verify a user's email address. The user receives the email and they must click the confirmation button to confirm their email address. Rate limit applies: One request can be sent every 60000ms. This endpoint does not require authentication. An unverified user can call it from the login screen to resend their own verification email.\n\n### Changelog\n | Version    | Description                            |\n | ---------- | -------------------------------------- |\n | 8.6.0 | Authentication is no longer required.  |",
      operationId: 'post-api-v1-users.sendConfirmationEmail',
    },
  })
  .post('/api/v1/users.verifyEmail', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersVerifyEmailBody,
    response: {
      200: ApiModel.postApiV1UsersVerifyEmailResponse200,
      400: ApiModel.postApiV1UsersVerifyEmailResponse400,
    },
    detail: {
      tags: ['Users'],
      summary: 'Verify User Email',
      description:
        "Verifies a user's email address using the token embedded in the verification sent to their email.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `anonymous` role swap on verification.       |\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-users.verifyEmail',
    },
  })
  .get('/api/v1/users.listByStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersListByStatusQuery,
    headers: ApiModel.getApiV1UsersListByStatusHeaders,
    response: {
      200: ApiModel.getApiV1UsersListByStatusResponse200,
      401: ApiModel.getApiV1UsersListByStatusResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'List Users by Status',
      description:
        "Returns users filtered by activation status, whether they have logged in, user type, role, search term, or inactive reason.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller remain in the response but appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|6.8.0            | Added       |",
      operationId: 'get-api-v1-users.listByStatus',
    },
  })
  .post('/api/v1/saml.parseMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SamlParseMetadataHeaders,
    body: ApiModel.postApiV1SamlParseMetadataBody,
    response: {
      200: ApiModel.postApiV1SamlParseMetadataResponse200,
      400: ApiModel.postApiV1SamlParseMetadataResponse400,
      401: ApiModel.postApiV1SamlParseMetadataResponse401,
      403: ApiModel.postApiV1SamlParseMetadataResponse403,
    },
    detail: {
      tags: ['SAML'],
      summary: 'Parse SAML IdP Metadata',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nFetches and parses a SAML identity provider (IdP) metadata document from a URL. It returns the IdP certificate, sign-in URL, sign-out URL, and identifier format when those values are available in the metadata.\n\nThe **Import IdP metadata** button at the top of **Manage** → **Workspace** → **Settings** → **SAML** uses this endpoint to prefill the corresponding SAML settings. The imported values can be reviewed and edited before they are saved. This endpoint does not save or change any workspace settings.\n\nThe metadata request is subject to SSRF protection and the workspace\'s SSRF allowlist. It has a 20-second timeout and a 1 MB response-size limit.\n\n**Permission required**:\n- `test-admin-options`\n\nFrom Rocket.Chat 9.0.0, SAML is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, where this endpoint returns `error-action-not-allowed`. See <a href="https://docs.rocket.chat/docs/our-plans" target="_blank">Our Plans</a> for details.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Added premium plan availability details. The `403` response returns `errorType: error-forbidden`.       |\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-saml.parseMetadata',
    },
  })
