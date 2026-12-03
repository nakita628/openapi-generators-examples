import { Elysia, t } from 'elysia'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .get('/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.groupsResponse200, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List groups',
      description:
        'List [groups](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groups',
      security: [{ OAuth: [] }],
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.groupCreateBody,
    response: {
      200: t.Void(),
      201: GroupsModel.groupCreateResponse201,
      300: t.Void(),
      404: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create a group',
      description:
        'Create a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account. \n\nYou can add a maximum of 100 groups in one account per day. If you go over, you will get an error. You can add a maximum of 5000 groups in one account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupParams,
    response: { 200: GroupsModel.groupResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Get a group',
      description:
        'Get a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'group',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupDeleteParams,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        'Delete a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupDelete',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupUpdateParams,
    body: GroupsModel.groupUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update a group',
      description:
        'Update a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/groups/:groupId/lock_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupLockSettingsParams,
    query: GroupsModel.getGroupLockSettingsQuery,
    response: { 200: GroupsModel.getGroupLockSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Get locked settings',
      description:
        'Retrieve a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getGroupLockSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/groups/:groupId/lock_settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupLockedSettingsParams,
    query: GroupsModel.groupLockedSettingsQuery,
    body: GroupsModel.groupLockedSettingsBody,
    response: { 204: GroupsModel.groupLockedSettingsResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update locked settings',
      description:
        'Update a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupLockedSettings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/groups/:groupId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupMembersParams,
    query: GroupsModel.groupMembersQuery,
    response: { 200: GroupsModel.groupMembersResponse200, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List group members ',
      description:
        'List the members of a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupMembers',
      security: [{ OAuth: [] }],
    },
  })
  .post('/groups/:groupId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupMembersCreateParams,
    body: GroupsModel.groupMembersCreateBody,
    response: { 200: t.Void(), 201: GroupsModel.groupMembersCreateResponse201, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Add group members',
      description:
        'Add members to a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupMembersCreate',
    },
  })
  .delete('/groups/:groupId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupMembersDeleteParams,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group member',
      description:
        'Delete a member from a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) in a Zoom account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'groupMembersDelete',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/groups/:groupId/members/:memberId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateAGroupMemberParams,
    body: GroupsModel.updateAGroupMemberBody,
    response: { 204: GroupsModel.updateAGroupMemberResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update a group member',
      description:
        "If a user is a member in multiple groups, you can [set a primary group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-#h_d07c7dcd-4fd8-485a-b5fe-a322e8d21c09) for the user. The group member will use the primary group's settings by default. However, if settings are locked in other groups, those settings will continue to be locked for that user. By default, the primary group is the first group that user is added to.<br><br>\nUse this API to perform either of the following tasks:\n* Simultaneously remove a member from one group and move the member to a different group.\n* Set a primary group for the user<br><br>\n**Prerequisites:** \n* Pro or higher account<br> **Scopes:** `group:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'updateAGroupMember',
      security: [{ OAuth: [] }],
    },
  })
  .get('/groups/:groupId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupSettingsParams,
    query: GroupsModel.getGroupSettingsQuery,
    response: { 200: GroupsModel.getGroupSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: "Get a group's settings",
      description:
        'Get settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-). \n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getGroupSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/groups/:groupId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateGroupSettingsParams,
    query: GroupsModel.updateGroupSettingsQuery,
    body: GroupsModel.updateGroupSettingsBody,
    response: { 200: t.Void(), 204: GroupsModel.updateGroupSettingsResponse204, 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: "Update a group's settings",
      description:
        'Update settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).<p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n**Prerequisite**: Pro, Business, or Education account<br> \n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateGroupSettings',
    },
  })
  .post('/groups/:groupId/settings/virtual_backgrounds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.uploadGroupVBParams,
    query: GroupsModel.uploadGroupVBQuery,
    body: GroupsModel.uploadGroupVBBody,
    response: { 201: GroupsModel.uploadGroupVBResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Upload virtual background files',
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_01EJF3YFEWGT8YA0ZJ079JEDQE) for all users in a group to use. \n\n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n`',
      operationId: 'uploadGroupVB',
    },
  })
  .delete('/groups/:groupId/settings/virtual_backgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.delGroupVBParams,
    query: GroupsModel.delGroupVBQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Delete virtual background files',
      description:
        'Delete existing virtual background file(s) from an account. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delGroupVB',
    },
  })
