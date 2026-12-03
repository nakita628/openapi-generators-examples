import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.usersQuery,
    response: { 200: UsersModel.usersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description:
        'A Zoom account can have one or more users. Use this API to list users on your account.<br><br>\n**Scopes:** `user:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'users',
      security: [{ OAuth: [] }],
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.userCreateBody,
    response: {
      201: UsersModel.userCreateResponse201,
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Create users',
      description:
        'A Zoom account can have one or more users. Use this API to add a new user to your account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.userEmailQuery,
    response: { 200: UsersModel.userEmailResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Check a user email',
      description:
        'Verify if a user\'s email is registered with Zoom.<br><br>\n\n<b>Note: </b>You can successfully check if a user is a registered Zoom user only if the user **signed up for Zoom via email and is within your account.** If you provide an email address of a user who is not in your account, the value of "existed_email" parameter will be "false" irrespective of whether or not the user is registered with Zoom. The response of this API call will not include users who joined Zoom using options such as "Sign in with SSO", "Sign in with Google" or "Sign in with Facebook" even if they are in the same account as yours.\n\n**Scopes:** `user:read:admin` `user:read`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'userEmail',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/me/zak', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.userZakResponse200, 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Get user's ZAK",
      description:
        'Get User’s Zoom Access Token (ZAK). You can use a ZAK to enable a non-login user to join a meeting on your app. Non-login users do not need to enter their username and password to join meetings.\n\n**Scope:** `user_zak:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'userZak',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/vanity_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.userVanityNameQuery,
    response: { 200: UsersModel.userVanityNameResponse200, 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Check a user's PM room",
      description:
        'A personal meeting room is a virtual meeting room that can be permanently assigned to a user.\nUse this API to check if a personal meeting room with the given name exists or not.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'userVanityName',
    },
  })
  .get('/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userParams,
    query: UsersModel.userQuery,
    response: { 200: UsersModel.userResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      description:
        'A Zoom account can have one or more users. Use this API to view information of a specific user on a Zoom account.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>If a user\'s status is pending, only `id` and `created_at` fields will be returned. The value of `created_at` will be the time at which the API call was made until the user activates their account.</p>',
      operationId: 'user',
    },
  })
  .delete('/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userDeleteParams,
    query: UsersModel.userDeleteQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deleting a user permanently removes the user and their data from Zoom. Users can create a new Zoom account using the same email address. An account owner or an account admin can transfer meetings, webinars and cloud recordings to another Zoom user account before deleting.<br><br>\n\nThis API disassociates (unlinks) a user from the associated Zoom account and provides the user their own basic free Zoom account, and the user can purchase their own licenses. You can transfer the user\'s data (meetings, webinars and cloud recordings) to another user before disassociation.<br> To permanently delete a user, specify "delete" as the value of the `action` query parameter.\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userDelete',
    },
  })
  .patch('/users/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userUpdateParams,
    query: UsersModel.userUpdateQuery,
    body: UsersModel.userUpdateBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        "Update information on a user's Zoom [profile](https://support.zoom.us/hc/en-us/articles/201363203-My-Profile).<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userUpdate',
    },
  })
  .get('/users/:userId/assistants', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userAssistantsParams,
    response: { 200: UsersModel.userAssistantsResponse200, 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'List user assistants',
      description:
        "List a user's assistants.\n\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: <br>\n* Current user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userAssistants',
    },
  })
  .post('/users/:userId/assistants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userAssistantCreateParams,
    body: UsersModel.userAssistantCreateBody,
    response: { 201: UsersModel.userAssistantCreateResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Add assistants',
      description:
        "Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>Use this API to assign assistants to a user. <br> In the request body, provide either the User ID or the email address of the user.<br><br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ",
      operationId: 'userAssistantCreate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/users/:userId/assistants', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userAssistantsDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user assistants',
      description:
        "Delete all assistants of the current user.<br> Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userAssistantsDelete',
    },
  })
  .delete('/users/:userId/assistants/:assistantId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userAssistantDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user assistant',
      description:
        "Delete a specific assistant of a user.\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userAssistantDelete',
    },
  })
  .put('/users/:userId/email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userEmailUpdateParams,
    body: UsersModel.userEmailUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Update a user's email",
      description:
        "Change a user's [email address](https://support.zoom.us/hc/en-us/articles/201362563-How-Do-I-Change-the-Email-on-My-Account-) on a Zoom account that has managed domain set up.<br>If the Zoom Account in which the user belongs, has multiple [managed domains](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-), the email to be updated must match one of the managed domains.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n>  Note: A user's email address can only be changed for a maximum of 3 times in a day(24 hours).\n**Prerequisite:**<br>\n* Managed domain must be enabled in the account.\n* The new email address should not already exist in Zoom.",
      operationId: 'userEmailUpdate',
    },
  })
  .get('/users/:userId/meeting_templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.listMeetingTemplatesParams,
    response: { 200: UsersModel.listMeetingTemplatesResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'List meeting templates',
      description:
        'Use this API to list [meeting templates](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates) that are available to be used by a user.\n\n**Scope:** `meeting:read` or `meeting:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'listMeetingTemplates',
    },
  })
  .get('/users/:userId/meetings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.meetingsParams,
    query: UsersModel.meetingsQuery,
    response: { 200: UsersModel.meetingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'List meetings',
      description:
        'List all the meetings that were scheduled for a user (meeting host). This API only supports scheduled meetings and thus, details on instant meetings are not returned via this API.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetings',
      security: [{ OAuth: [] }],
    },
  })
  .post('/users/:userId/meetings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.meetingCreateParams,
    body: UsersModel.meetingCreateBody,
    response: { 201: UsersModel.meetingCreateResponse201, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Create a meeting',
      description:
        '[Create a meeting](https://support.zoom.us/hc/en-us/articles/201362413-Scheduling-meetings) for a user. <br>This API has a daily rate limit of 100 requests per day. Therefore, only 100 **Create a Meeting** API requests are permitted within a 24 hour window for a user.<br>\n\n<aside>The <code>start_url</code> of a meeting is a URL using which a host or an alternative host can start a meeting. The expiration time for the <code>start_url</code> field is two hours for all regular users. \n\t\nFor custCreate meeting hosts( i.e., users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API), the expiration time of the <code>start_url</code> field is 90 days from the generation of the <code>start_url</code>.\n\t\nFor security reasons, the recommended way to retrieve the updated value for the <code>start_url</code> field programmatically (after expiry) is by calling the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and referring to the value of the <code>start_url</code> field in the response.</aside><br><br>\nScopes: `meeting:write:admin` `meeting:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetingCreate',
    },
  })
  .get('/users/:userId/pac', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userPACsParams,
    response: { 200: UsersModel.userPACsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['PAC'],
      summary: "List a user's PAC accounts",
      description:
        "[Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC) allows Pro or higher account holders to host meetings through PSTN (phone dial-in) only.<br>Use this API to list a user's PAC accounts.<br><br>\n**Scopes:** `pac:read:admin` `pac:read`<br>\n<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or higher plan with [Premium Audio Conferencing](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) add-on.\n* Personal Audio Conference must be enabled in the user's profile.",
      operationId: 'userPACs',
    },
  })
  .put('/users/:userId/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userPasswordParams,
    body: UsersModel.userPasswordBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Update a user's password",
      description:
        'Update the [password](https://support.zoom.us/hc/en-us/articles/206344385-Change-a-User-s-Password) of a user using which the user can login to Zoom.<br> After this request is processed successfully, an email notification will be sent to the user stating that the password was changed.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Owner or admin of the Zoom account.',
      operationId: 'userPassword',
    },
  })
  .get('/users/:userId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userPermissionParams,
    response: { 200: UsersModel.userPermissionResponse200, 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user permissions',
      description:
        'Users can be assigned a set of permissions that allows them to access only the pages/information that a user needs to view or edit.<br>\n\nUse this API to get permissions that have been granted to the user.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userPermission',
    },
  })
  .post('/users/:userId/picture', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userPictureParams,
    body: UsersModel.userPictureBody,
    response: { 201: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Upload a user's profile picture",
      description:
        "Upload a user's profile picture.<br><br>\n\nProvide `multipart/form-data` as the value of the `content-type` header for this request. This API supports JPEG and PNG file formats.\n\n**Scopes:** `user:write:admin` `user:write`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userPicture',
    },
  })
  .put('/users/:userId/presence_status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updatePresenceStatusParams,
    body: UsersModel.updatePresenceStatusBody,
    response: {
      204: UsersModel.updatePresenceStatusResponse204,
      400: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: "Update a user's presence status",
      description:
        'Users in the Zoom desktop client and mobile apps are assigned with a [presence status](https://support.zoom.us/hc/en-us/articles/360032554051-Status-Icons). The presence status informs users of their contact\'s availability. Users can also change their own presence status to be either "Away", "Do not disturb", or "Available".\n\nUse this API to update a user\'s presence status. A user\'s status can not be updated more than once per minute, i.e., you can only submit a maximum of 1 update request/minute for a single user.<br>Note that a user\'s presence status can not be updated using this API if the user is not logged in to the Zoom client.\n\n**Scopes:** `user:write`, `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n',
      operationId: 'updatePresenceStatus',
    },
  })
  .get('/users/:userId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.recordingsListParams,
    query: UsersModel.recordingsListQuery,
    response: { 200: UsersModel.recordingsListResponse200, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'List all recordings',
      description:
        'When a user records a meeting or a webinar by choosing the **Record to the Cloud** option, the video, audio, and chat text are recorded in the Zoom cloud. \n\nUse this API to list all [Cloud recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a user.<br>\n> To access a user\'s password protected cloud recording, add an "access_token" parameter to the download URL and provide either the [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) or the user\'s OAuth access token as the value of the "access_token" parameter. \n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`  <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:** \n* Pro or a higher plan.\n* Cloud Recording must be enabled on the user\'s account.',
      operationId: 'recordingsList',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/:userId/schedulers', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSchedulersParams,
    response: { 200: UsersModel.userSchedulersResponse200, 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'List user schedulers',
      description:
        'List all the schedulers of a user. Schedulers in this context are the users for whom the current user can schedule meetings for.\n\nFor instance, if the current user (i.e., the user whose userId was passed in the path parameter of this API call) is user A, the response of this API will contain a list of user(s), for whom user A can schedule and manage meetings. User A is the assistant of these users and thus has scheduling privilege for these user(s). \n\n**Prerequisites**:\n* Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:read:admin` `user:read`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'userSchedulers',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/users/:userId/schedulers', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSchedulersDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user schedulers',
      description:
        "Delete all of a user's schedulers. Schedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of any user. \n\n**Prerequisite**: Current user (assistant) must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userSchedulersDelete',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/users/:userId/schedulers/:schedulerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSchedulerDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a scheduler',
      description:
        'Delete a Scheduler.\n\nSchedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of this scheduler. \n\n**Prerequisite**: Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userSchedulerDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/:userId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSettingsParams,
    query: UsersModel.userSettingsQuery,
    response: { 200: UsersModel.userSettingsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user settings',
      description:
        "Retrieve a user's settings.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/users/:userId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSettingsUpdateParams,
    query: UsersModel.userSettingsUpdateQuery,
    body: UsersModel.userSettingsUpdateBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update user settings',
      description:
        "Update a user's settings.<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userSettingsUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .post('/users/:userId/settings/virtual_backgrounds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.uploadVBuserParams,
    body: UsersModel.uploadVBuserBody,
    response: { 201: UsersModel.uploadVBuserResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Upload virtual background files',
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background) for a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'uploadVBuser',
    },
  })
  .delete('/users/:userId/settings/virtual_backgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.delUserVBParams,
    query: UsersModel.delUserVBQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete virtual background files',
      description:
        'Delete existing virtual background file(s) of a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delUserVB',
    },
  })
  .put('/users/:userId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userStatusParams,
    body: UsersModel.userStatusBody,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update user status',
      description:
        'An account owner or admins can deactivate as well as activate a user in a Zoom account. Deactivating a user will remove all licenses associated with a user. It will prevent the deactivated user from logging into their Zoom account. A deactivated user can be reactivated. Reactivating a user grants the user access to login to their Zoom account.<br> Use this API to either [deactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_6a9bc1c3-d739-4945-b1f2-00b3b88fb5cc) an active user or to [reactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_16319724-d120-4be6-af5d-31582d134ea0) a deactivated user .<br><br>**Scopes:** `user:write:admin` `user:write`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'userStatus',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/:userId/token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTokenParams,
    query: UsersModel.userTokenQuery,
    response: { 200: UsersModel.userTokenResponse200, 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get a user token',
      description:
        "Retrieve a user's token.<br><br> This token is used for starting meetings with the Client SDK.<br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\nIf a user signed into Zoom using Google or Facebook, a null value will be returned for the token. To get the token with this API, ask the user to sign into Zoom using their email and password instead.",
      operationId: 'userToken',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/users/:userId/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userSSOTokenDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Revoke a user's SSO token",
      description:
        "Revoke a user's SSO token.<br><br> After calling this API, the SSO user will be logged out of their current Zoom session.<br>\n**Scopes:** `user:write:admin` `user:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userSSOTokenDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/:userId/tsp', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTSPsParams,
    response: { 200: UsersModel.userTSPsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: "List user's TSP accounts",
      description:
        'A user can have a maximum of two TSP accounts. Use this API to list all TSP accounts of a user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'userTSPs',
    },
  })
  .post('/users/:userId/tsp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTSPCreateParams,
    body: UsersModel.userTSPCreateBody,
    response: { 201: UsersModel.userTSPCreateResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: "Add a user's TSP account",
      description:
        "Add a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPCreate',
    },
  })
  .patch('/users/:userId/tsp/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.tspUrlUpdateParams,
    body: UsersModel.tspUrlUpdateBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: 'Set global dial-in URL for a TSP user',
      description:
        'A global dial-in page can provide a list of global access numbers using which audio conferencing can be conducted. By calling this API, you can set the url for the global dial-in page of a user whose Zoom account has TSP and special TSP with third-party audio conferencing options enabled. <p></p>\n**Scopes:**`tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'tspUrlUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/users/:userId/tsp/:tspId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTSPParams,
    response: { 200: UsersModel.userTSPResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: "Get a user's TSP account",
      description:
        'Each user can have a maximum of two TSP accounts. Use this API to retrieve details of a specific TSP account enabled for a specific user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'userTSP',
    },
  })
  .delete('/users/:userId/tsp/:tspId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTSPDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: "Delete a user's TSP account",
      description:
        "Delete a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPDelete',
    },
  })
  .patch('/users/:userId/tsp/:tspId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userTSPUpdateParams,
    body: UsersModel.userTSPUpdateBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: 'Update a TSP account',
      description:
        "Update a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPUpdate',
    },
  })
  .get('/users/:userId/webinar_templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.listWebinarTemplatesParams,
    response: { 200: UsersModel.listWebinarTemplatesResponse200, 400: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'List webinar templates',
      description:
        "When you schedule a webinar, you can save the settings for that webinar as a template for scheduling future webinars. <br><br>Use this API to list a user's existing [Webinar templates'](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates) information.\n\n**Prerequisites:**\n* Pro or a higher account with Webinar plan enabled.",
      operationId: 'listWebinarTemplates',
    },
  })
  .get('/users/:userId/webinars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.webinarsParams,
    query: UsersModel.webinarsQuery,
    response: { 200: UsersModel.webinarsResponse200, 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'List webinars',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br> Use this API to list all the webinars that are scheduled by or on-behalf a user (Webinar host).<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinars',
      security: [{ OAuth: [] }],
    },
  })
  .post('/users/:userId/webinars', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.webinarCreateParams,
    body: UsersModel.webinarCreateBody,
    response: { 201: UsersModel.webinarCreateResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Create a webinar',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>Use this API to schedule a Webinar for a user (host).<br><br> \n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarCreate',
      security: [{ OAuth: [] }],
    },
  })
