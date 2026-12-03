import { Elysia } from 'elysia'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsSchema,
  UserDetailsGroupDisplaynameSchema,
  UserDetailsQuotaSchema,
  UserDetailsScopeSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    GroupDetails: GroupDetailsSchema,
    OCSMeta: OCSMetaSchema,
    UserDetails: UserDetailsSchema,
    UserDetailsGroupDisplayname: UserDetailsGroupDisplaynameSchema,
    UserDetailsQuota: UserDetailsQuotaSchema,
    UserDetailsScope: UserDetailsScopeSchema,
  })
  .get('/ocs/v2.php/cloud/apps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.appsGetAppsQuery,
    headers: OcsModel.appsGetAppsHeaders,
    response: {
      200: OcsModel.appsGetAppsResponse200,
      401: OcsModel.appsGetAppsResponse401,
      403: OcsModel.appsGetAppsResponse403,
    },
    detail: {
      tags: ['apps'],
      summary: 'Get a list of installed apps',
      description: 'This endpoint requires admin access',
      operationId: 'apps-get-apps',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/apps/:app', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.appsGetAppInfoParams,
    headers: OcsModel.appsGetAppInfoHeaders,
    response: {
      200: OcsModel.appsGetAppInfoResponse200,
      401: OcsModel.appsGetAppInfoResponse401,
      403: OcsModel.appsGetAppInfoResponse403,
    },
    detail: {
      tags: ['apps'],
      summary: 'Get the app info for an app',
      description: 'This endpoint requires admin access',
      operationId: 'apps-get-app-info',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/apps/:app', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.appsEnableParams,
    headers: OcsModel.appsEnableHeaders,
    response: {
      200: OcsModel.appsEnableResponse200,
      401: OcsModel.appsEnableResponse401,
      403: OcsModel.appsEnableResponse403,
    },
    detail: {
      tags: ['apps'],
      summary: 'Enable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'apps-enable',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/cloud/apps/:app', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.appsDisableParams,
    headers: OcsModel.appsDisableHeaders,
    response: {
      200: OcsModel.appsDisableResponse200,
      401: OcsModel.appsDisableResponse401,
      403: OcsModel.appsDisableResponse403,
    },
    detail: {
      tags: ['apps'],
      summary: 'Disable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'apps-disable',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/groups/:groupId/subadmins', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsGetSubAdminsOfGroupParams,
    headers: OcsModel.groupsGetSubAdminsOfGroupHeaders,
    response: {
      200: OcsModel.groupsGetSubAdminsOfGroupResponse200,
      401: OcsModel.groupsGetSubAdminsOfGroupResponse401,
      403: OcsModel.groupsGetSubAdminsOfGroupResponse403,
    },
    detail: {
      tags: ['groups'],
      summary: 'Get the list of user IDs that are a subadmin of the group',
      description: 'This endpoint requires admin access',
      operationId: 'groups-get-sub-admins-of-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.groupsGetGroupsQuery,
    headers: OcsModel.groupsGetGroupsHeaders,
    response: {
      200: OcsModel.groupsGetGroupsResponse200,
      401: OcsModel.groupsGetGroupsResponse401,
    },
    detail: {
      tags: ['groups'],
      summary: 'Get a list of groups',
      operationId: 'groups-get-groups',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.groupsAddGroupHeaders,
    body: OcsModel.groupsAddGroupBody,
    response: {
      200: OcsModel.groupsAddGroupResponse200,
      401: OcsModel.groupsAddGroupResponse401,
      403: OcsModel.groupsAddGroupResponse403,
    },
    detail: {
      tags: ['groups'],
      summary: 'Create a new group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'groups-add-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/groups/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsGetGroupParams,
    headers: OcsModel.groupsGetGroupHeaders,
    response: { 200: OcsModel.groupsGetGroupResponse200, 401: OcsModel.groupsGetGroupResponse401 },
    detail: {
      tags: ['groups'],
      summary: 'Get a list of users in the specified group',
      operationId: 'groups-get-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/cloud/groups/:groupId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsUpdateGroupParams,
    headers: OcsModel.groupsUpdateGroupHeaders,
    body: OcsModel.groupsUpdateGroupBody,
    response: {
      200: OcsModel.groupsUpdateGroupResponse200,
      401: OcsModel.groupsUpdateGroupResponse401,
      403: OcsModel.groupsUpdateGroupResponse403,
    },
    detail: {
      tags: ['groups'],
      summary: 'Update a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'groups-update-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/cloud/groups/:groupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsDeleteGroupParams,
    headers: OcsModel.groupsDeleteGroupHeaders,
    response: {
      200: OcsModel.groupsDeleteGroupResponse200,
      401: OcsModel.groupsDeleteGroupResponse401,
      403: OcsModel.groupsDeleteGroupResponse403,
    },
    detail: {
      tags: ['groups'],
      summary: 'Delete a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'groups-delete-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/recent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.usersGetLastLoggedInUsersQuery,
    headers: OcsModel.usersGetLastLoggedInUsersHeaders,
    response: {
      200: OcsModel.usersGetLastLoggedInUsersResponse200,
      401: OcsModel.usersGetLastLoggedInUsersResponse401,
      403: OcsModel.usersGetLastLoggedInUsersResponse403,
    },
    detail: {
      tags: ['users'],
      summary: 'Gets the list of users sorted by lastLogin, from most recent to least recent',
      description: 'This endpoint requires admin access',
      operationId: 'users-get-last-logged-in-users',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/:userId/subadmins', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetUserSubAdminGroupsParams,
    headers: OcsModel.usersGetUserSubAdminGroupsHeaders,
    response: {
      200: OcsModel.usersGetUserSubAdminGroupsResponse200,
      401: OcsModel.usersGetUserSubAdminGroupsResponse401,
      403: OcsModel.usersGetUserSubAdminGroupsResponse403,
    },
    detail: {
      tags: ['users'],
      summary: 'Get the groups a user is a subadmin of',
      description: 'This endpoint requires admin access',
      operationId: 'users-get-user-sub-admin-groups',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users/:userId/subadmins', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersAddSubAdminParams,
    headers: OcsModel.usersAddSubAdminHeaders,
    body: OcsModel.usersAddSubAdminBody,
    response: {
      200: OcsModel.usersAddSubAdminResponse200,
      401: OcsModel.usersAddSubAdminResponse401,
      403: OcsModel.usersAddSubAdminResponse403,
    },
    detail: {
      tags: ['users'],
      summary: 'Make a user a subadmin of a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'users-add-sub-admin',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/cloud/users/:userId/subadmins', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersRemoveSubAdminParams,
    query: OcsModel.usersRemoveSubAdminQuery,
    headers: OcsModel.usersRemoveSubAdminHeaders,
    response: {
      200: OcsModel.usersRemoveSubAdminResponse200,
      401: OcsModel.usersRemoveSubAdminResponse401,
      403: OcsModel.usersRemoveSubAdminResponse403,
    },
    detail: {
      tags: ['users'],
      summary: 'Remove a user from the subadmins of a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'users-remove-sub-admin',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/provisioning_api/api/v1/config/apps', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appConfigGetAppsHeaders,
    response: {
      200: OcsModel.appConfigGetAppsResponse200,
      401: OcsModel.appConfigGetAppsResponse401,
      403: OcsModel.appConfigGetAppsResponse403,
    },
    detail: {
      tags: ['app_config'],
      summary: 'Get a list of apps',
      description: 'This endpoint requires admin access',
      operationId: 'app_config-get-apps',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.appConfigGetKeysParams,
    headers: OcsModel.appConfigGetKeysHeaders,
    response: {
      200: OcsModel.appConfigGetKeysResponse200,
      401: OcsModel.appConfigGetKeysResponse401,
      403: OcsModel.appConfigGetKeysResponse403,
    },
    detail: {
      tags: ['app_config'],
      summary: 'Get the config keys of an app',
      description: 'This endpoint requires admin access',
      operationId: 'app_config-get-keys',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.appConfigGetValueParams,
      query: OcsModel.appConfigGetValueQuery,
      headers: OcsModel.appConfigGetValueHeaders,
      response: {
        200: OcsModel.appConfigGetValueResponse200,
        401: OcsModel.appConfigGetValueResponse401,
        403: OcsModel.appConfigGetValueResponse403,
      },
      detail: {
        tags: ['app_config'],
        summary: 'Get a the config value of an app',
        description: 'This endpoint requires admin access',
        operationId: 'app_config-get-value',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.appConfigSetValueParams,
      headers: OcsModel.appConfigSetValueHeaders,
      body: OcsModel.appConfigSetValueBody,
      response: {
        200: OcsModel.appConfigSetValueResponse200,
        400: OcsModel.appConfigSetValueResponse400,
        401: OcsModel.appConfigSetValueResponse401,
        403: OcsModel.appConfigSetValueResponse403,
      },
      detail: {
        tags: ['app_config'],
        summary: 'Update the config value of an app',
        description: 'This endpoint requires password confirmation',
        operationId: 'app_config-set-value',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.appConfigDeleteKeyParams,
      headers: OcsModel.appConfigDeleteKeyHeaders,
      response: {
        200: OcsModel.appConfigDeleteKeyResponse200,
        400: OcsModel.appConfigDeleteKeyResponse400,
        401: OcsModel.appConfigDeleteKeyResponse401,
        403: OcsModel.appConfigDeleteKeyResponse403,
      },
      detail: {
        tags: ['app_config'],
        summary: 'Delete a config key of an app',
        description:
          'This endpoint requires admin access\nThis endpoint requires password confirmation',
        operationId: 'app_config-delete-key',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/cloud/groups/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.groupsGetGroupsDetailsQuery,
    headers: OcsModel.groupsGetGroupsDetailsHeaders,
    response: {
      200: OcsModel.groupsGetGroupsDetailsResponse200,
      401: OcsModel.groupsGetGroupsDetailsResponse401,
    },
    detail: {
      tags: ['groups'],
      summary: 'Get a list of groups details',
      operationId: 'groups-get-groups-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/groups/:groupId/users', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsGetGroupUsersParams,
    headers: OcsModel.groupsGetGroupUsersHeaders,
    response: {
      200: OcsModel.groupsGetGroupUsersResponse200,
      401: OcsModel.groupsGetGroupUsersResponse401,
      403: OcsModel.groupsGetGroupUsersResponse403,
      404: OcsModel.groupsGetGroupUsersResponse404,
    },
    detail: {
      tags: ['groups'],
      summary: 'Get a list of users in the specified group',
      operationId: 'groups-get-group-users',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/groups/:groupId/users/details', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.groupsGetGroupUsersDetailsParams,
    query: OcsModel.groupsGetGroupUsersDetailsQuery,
    headers: OcsModel.groupsGetGroupUsersDetailsHeaders,
    response: {
      200: OcsModel.groupsGetGroupUsersDetailsResponse200,
      401: OcsModel.groupsGetGroupUsersDetailsResponse401,
    },
    detail: {
      tags: ['groups'],
      summary: 'Get a list of users details in the specified group',
      operationId: 'groups-get-group-users-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.usersGetUsersQuery,
    headers: OcsModel.usersGetUsersHeaders,
    response: { 200: OcsModel.usersGetUsersResponse200, 401: OcsModel.usersGetUsersResponse401 },
    detail: {
      tags: ['users'],
      summary: 'Get a list of users',
      operationId: 'users-get-users',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.usersAddUserHeaders,
    body: OcsModel.usersAddUserBody,
    response: {
      200: OcsModel.usersAddUserResponse200,
      401: OcsModel.usersAddUserResponse401,
      403: OcsModel.usersAddUserResponse403,
    },
    detail: {
      tags: ['users'],
      summary: 'Create a new user',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-add-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.usersGetUsersDetailsQuery,
    headers: OcsModel.usersGetUsersDetailsHeaders,
    response: {
      200: OcsModel.usersGetUsersDetailsResponse200,
      401: OcsModel.usersGetUsersDetailsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of users and their details',
      operationId: 'users-get-users-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/disabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.usersGetDisabledUsersDetailsQuery,
    headers: OcsModel.usersGetDisabledUsersDetailsHeaders,
    response: {
      200: OcsModel.usersGetDisabledUsersDetailsResponse200,
      401: OcsModel.usersGetDisabledUsersDetailsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get the list of disabled users and their details',
      operationId: 'users-get-disabled-users-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users/search/by-phone', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.usersSearchByPhoneNumbersHeaders,
    body: OcsModel.usersSearchByPhoneNumbersBody,
    response: {
      200: OcsModel.usersSearchByPhoneNumbersResponse200,
      400: OcsModel.usersSearchByPhoneNumbersResponse400,
      401: OcsModel.usersSearchByPhoneNumbersResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Search users by their phone numbers',
      operationId: 'users-search-by-phone-numbers',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetUserParams,
    headers: OcsModel.usersGetUserHeaders,
    response: { 200: OcsModel.usersGetUserResponse200, 401: OcsModel.usersGetUserResponse401 },
    detail: {
      tags: ['users'],
      summary: 'Get the details of a user',
      operationId: 'users-get-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/cloud/users/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersEditUserParams,
    headers: OcsModel.usersEditUserHeaders,
    body: OcsModel.usersEditUserBody,
    response: { 200: OcsModel.usersEditUserResponse200, 401: OcsModel.usersEditUserResponse401 },
    detail: {
      tags: ['users'],
      summary: "Update a value of the user's details",
      description: 'This endpoint requires password confirmation',
      operationId: 'users-edit-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/cloud/users/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersDeleteUserParams,
    headers: OcsModel.usersDeleteUserHeaders,
    response: {
      200: OcsModel.usersDeleteUserResponse200,
      401: OcsModel.usersDeleteUserResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Delete a user',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-delete-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .patch('/ocs/v2.php/cloud/users/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersEditUserMultiFieldParams,
    headers: OcsModel.usersEditUserMultiFieldHeaders,
    body: OcsModel.usersEditUserMultiFieldBody,
    response: {
      200: OcsModel.usersEditUserMultiFieldResponse200,
      401: OcsModel.usersEditUserMultiFieldResponse401,
      422: OcsModel.usersEditUserMultiFieldResponse422,
    },
    detail: {
      tags: ['users'],
      summary:
        'Update multiple user account fields atomically. All submitted fields are validated first; if any fail, no changes are applied.',
      description:
        'Unlike editUser (which updates one field at a time via key/value), this method accepts named fields and applies them all in a single request.\nThis endpoint requires password confirmation',
      operationId: 'users-edit-user-multi-field',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.usersGetCurrentUserHeaders,
    response: {
      200: OcsModel.usersGetCurrentUserResponse200,
      401: OcsModel.usersGetCurrentUserResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get the details of the current user',
      operationId: 'users-get-current-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/user/fields', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.usersGetEditableFieldsHeaders,
    response: {
      200: OcsModel.usersGetEditableFieldsResponse200,
      401: OcsModel.usersGetEditableFieldsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of fields that are editable for the current user',
      operationId: 'users-get-editable-fields',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/user/fields/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetEditableFieldsForUserParams,
    headers: OcsModel.usersGetEditableFieldsForUserHeaders,
    response: {
      200: OcsModel.usersGetEditableFieldsForUserResponse200,
      401: OcsModel.usersGetEditableFieldsForUserResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of fields that are editable for a user',
      operationId: 'users-get-editable-fields-for-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/user/apps', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.usersGetEnabledAppsHeaders,
    response: {
      200: OcsModel.usersGetEnabledAppsResponse200,
      401: OcsModel.usersGetEnabledAppsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of enabled apps for the current user',
      operationId: 'users-get-enabled-apps',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/cloud/users/:userId/:collectionName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersEditUserMultiValueParams,
    headers: OcsModel.usersEditUserMultiValueHeaders,
    body: OcsModel.usersEditUserMultiValueBody,
    response: {
      200: OcsModel.usersEditUserMultiValueResponse200,
      401: OcsModel.usersEditUserMultiValueResponse401,
    },
    detail: {
      tags: ['users'],
      summary: "Update multiple values of the user's details",
      description: 'This endpoint requires password confirmation',
      operationId: 'users-edit-user-multi-value',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users/:userId/wipe', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersWipeUserDevicesParams,
    headers: OcsModel.usersWipeUserDevicesHeaders,
    response: {
      200: OcsModel.usersWipeUserDevicesResponse200,
      401: OcsModel.usersWipeUserDevicesResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Wipe all devices of a user',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-wipe-user-devices',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/cloud/users/:userId/enable', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersEnableUserParams,
    headers: OcsModel.usersEnableUserHeaders,
    response: {
      200: OcsModel.usersEnableUserResponse200,
      401: OcsModel.usersEnableUserResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Enable a user',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-enable-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/cloud/users/:userId/disable', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersDisableUserParams,
    headers: OcsModel.usersDisableUserHeaders,
    response: {
      200: OcsModel.usersDisableUserResponse200,
      401: OcsModel.usersDisableUserResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Disable a user',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-disable-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/:userId/groups', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetUsersGroupsParams,
    headers: OcsModel.usersGetUsersGroupsHeaders,
    response: {
      200: OcsModel.usersGetUsersGroupsResponse200,
      401: OcsModel.usersGetUsersGroupsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of groups the user belongs to',
      operationId: 'users-get-users-groups',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users/:userId/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersAddToGroupParams,
    headers: OcsModel.usersAddToGroupHeaders,
    body: OcsModel.usersAddToGroupBody,
    response: {
      200: OcsModel.usersAddToGroupResponse200,
      401: OcsModel.usersAddToGroupResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Add a user to a group',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-add-to-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/cloud/users/:userId/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersRemoveFromGroupParams,
    query: OcsModel.usersRemoveFromGroupQuery,
    headers: OcsModel.usersRemoveFromGroupHeaders,
    response: {
      200: OcsModel.usersRemoveFromGroupResponse200,
      401: OcsModel.usersRemoveFromGroupResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Remove a user from a group',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-remove-from-group',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/:userId/groups/details', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetUsersGroupsDetailsParams,
    headers: OcsModel.usersGetUsersGroupsDetailsHeaders,
    response: {
      200: OcsModel.usersGetUsersGroupsDetailsResponse200,
      401: OcsModel.usersGetUsersGroupsDetailsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of groups with details',
      operationId: 'users-get-users-groups-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/users/:userId/subadmins/details', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersGetUserSubAdminGroupsDetailsParams,
    headers: OcsModel.usersGetUserSubAdminGroupsDetailsHeaders,
    response: {
      200: OcsModel.usersGetUserSubAdminGroupsDetailsResponse200,
      401: OcsModel.usersGetUserSubAdminGroupsDetailsResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Get a list of the groups the user is a subadmin of, with details',
      operationId: 'users-get-user-sub-admin-groups-details',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/users/:userId/welcome', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.usersResendWelcomeMessageParams,
    headers: OcsModel.usersResendWelcomeMessageHeaders,
    response: {
      200: OcsModel.usersResendWelcomeMessageResponse200,
      401: OcsModel.usersResendWelcomeMessageResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Resend the welcome message',
      description: 'This endpoint requires password confirmation',
      operationId: 'users-resend-welcome-message',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.preferencesSetPreferenceParams,
      headers: OcsModel.preferencesSetPreferenceHeaders,
      body: OcsModel.preferencesSetPreferenceBody,
      response: {
        200: OcsModel.preferencesSetPreferenceResponse200,
        400: OcsModel.preferencesSetPreferenceResponse400,
        401: OcsModel.preferencesSetPreferenceResponse401,
      },
      detail: {
        tags: ['preferences'],
        summary: 'Update a preference value of an app',
        operationId: 'preferences-set-preference',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.preferencesDeletePreferenceParams,
      headers: OcsModel.preferencesDeletePreferenceHeaders,
      response: {
        200: OcsModel.preferencesDeletePreferenceResponse200,
        400: OcsModel.preferencesDeletePreferenceResponse400,
        401: OcsModel.preferencesDeletePreferenceResponse401,
      },
      detail: {
        tags: ['preferences'],
        summary: 'Delete a preference for an app',
        operationId: 'preferences-delete-preference',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.preferencesSetMultiplePreferencesParams,
      headers: OcsModel.preferencesSetMultiplePreferencesHeaders,
      body: OcsModel.preferencesSetMultiplePreferencesBody,
      response: {
        200: OcsModel.preferencesSetMultiplePreferencesResponse200,
        400: OcsModel.preferencesSetMultiplePreferencesResponse400,
        401: OcsModel.preferencesSetMultiplePreferencesResponse401,
      },
      detail: {
        tags: ['preferences'],
        summary: 'Update multiple preference values of an app',
        operationId: 'preferences-set-multiple-preferences',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.preferencesDeleteMultiplePreferenceParams,
      query: OcsModel.preferencesDeleteMultiplePreferenceQuery,
      headers: OcsModel.preferencesDeleteMultiplePreferenceHeaders,
      response: {
        200: OcsModel.preferencesDeleteMultiplePreferenceResponse200,
        400: OcsModel.preferencesDeleteMultiplePreferenceResponse400,
        401: OcsModel.preferencesDeleteMultiplePreferenceResponse401,
      },
      detail: {
        tags: ['preferences'],
        summary: 'Delete multiple preferences for an app',
        operationId: 'preferences-delete-multiple-preference',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
