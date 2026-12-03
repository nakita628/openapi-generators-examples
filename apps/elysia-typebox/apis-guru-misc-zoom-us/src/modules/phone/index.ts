import { Elysia, t } from 'elysia'
import { PhoneModel } from './model'

export const phone = new Elysia()
  .post('/phone/auto_receptionists', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addAutoReceptionistBody,
    response: { 201: PhoneModel.addAutoReceptionistResponse201, 400: t.Void() },
    detail: {
      tags: ['Phone Auto Receptionists'],
      summary: 'Add an auto receptionist',
      description:
        'Auto receptionists answer calls with a personalized recording and routes calls to a phone user, call queue, common area phone, voicemail or an IVR system. Use this API to add an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-) to a Zoom Phone.<br>\n\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'addAutoReceptionist',
    },
  })
  .patch('/phone/auto_receptionists/:autoReceptionistId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateAutoReceptionistParams,
    body: PhoneModel.updateAutoReceptionistBody,
    response: { 204: PhoneModel.updateAutoReceptionistResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Auto Receptionists'],
      summary: 'Update auto receptionist details',
      description:
        'An auto receptionist answers calls with a personalized recording and routes calls to a phone user, call queue, common area phone, or voicemail. An auto receptionist can also be set up so that it routes calls to an interactive voice response (IVR) system to allow callers to select the routing options.<br>\nUse this API to [change information](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-#h_1d5ffc56-6ba3-4ce5-9d86-4a1a1ee743f3) such as display name and extension number assigned to the main auto receptionist.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateAutoReceptionist',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/auto_receptionists/:autoReceptionistId/phone_numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.assignPhoneNumbersAutoReceptionistParams,
    body: PhoneModel.assignPhoneNumbersAutoReceptionistBody,
    response: {
      204: PhoneModel.assignPhoneNumbersAutoReceptionistResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone Auto Receptionists'],
      summary: 'Assign phone numbers',
      description:
        'Assign available phone numbers to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). The available numbers can be retrieved using the List Phone Numbers API with `type` query parameter set to "unassigned".\n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'assignPhoneNumbersAutoReceptionist',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/auto_receptionists/:autoReceptionistId/phone_numbers', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unassignAllPhoneNumsAutoReceptionistParams,
    response: { 204: PhoneModel.unassignAllPhoneNumsAutoReceptionistResponse204, 404: t.Void() },
    detail: {
      tags: ['Phone Auto Receptionists'],
      summary: 'Unassign all phone numbers',
      description:
        'Unassign all phone numbers that were previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'unassignAllPhoneNumsAutoReceptionist',
      security: [{ OAuth: [] }],
    },
  })
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PhoneModel.unassignAPhoneNumAutoReceptionistParams,
      response: {
        204: PhoneModel.unassignAPhoneNumAutoReceptionistResponse204,
        400: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Phone Auto Receptionists'],
        summary: 'Unassign a phone number',
        description:
          'Unassign a specific phone number that was previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
        operationId: 'unassignAPhoneNumAutoReceptionist',
        security: [{ OAuth: [] }],
      },
    },
  )
  .get('/phone/blocked_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listBlockedListQuery,
    response: { 200: PhoneModel.listBlockedListResponse200 },
    detail: {
      tags: ['Phone Blocked List'],
      summary: 'List blocked lists',
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to list all the blocked lists in an acccount.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listBlockedList',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/blocked_list', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addAnumberToBlockedListBody,
    response: { 201: PhoneModel.addAnumberToBlockedListResponse201, 409: t.Void() },
    detail: {
      tags: ['Phone Blocked List'],
      summary: 'Create a blocked list',
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to create a blocked list and add a number to that blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addAnumberToBlockedList',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/blocked_list/:blockedListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getABlockedListParams,
    response: { 200: PhoneModel.getABlockedListResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone Blocked List'],
      summary: 'Get blocked list details',
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to get information about a specific blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getABlockedList',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/blocked_list/:blockedListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteABlockedListParams,
    response: { 204: PhoneModel.deleteABlockedListResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Blocked List'],
      summary: 'Delete a blocked list',
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers).\n<br>Use this API to delete a blocked list and therefore removing the associated number from the blocked list. The number will be unblocked after the deletion.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteABlockedList',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/blocked_list/:blockedListId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateBlockedListParams,
    body: PhoneModel.updateBlockedListBody,
    response: { 204: PhoneModel.updateBlockedListResponse204, 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Phone Blocked List'],
      summary: 'Update a blocked list',
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to update information on the blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'updateBlockedList',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/byoc_numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addBYOCNumberBody,
    response: {
      201: PhoneModel.addBYOCNumberResponse201,
      300: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Add BYOC phone numbers',
      description:
        'Use this API to add BYOC phone numbers(provided to you by your carrier) to Zoom.\n\n**Scope:** `phone:write:admin` or `phone:write` or `phone:master`\n\n**Prerequisites:**<br>\n* The account must hold a business or enterprise plan and Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
      operationId: 'addBYOCNumber',
    },
  })
  .get('/phone/call_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.accountCallLogsQuery,
    response: { 200: PhoneModel.accountCallLogsResponse200, 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get account's call logs",
      description:
        'Retrieve [call logs](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-Call-Logs) for an account. \n\n**Scopes**: `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:**<br>\n1. Business or Enterprise account<br>\n2. A Zoom Phone license<br>\n3. Account Owner and a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) with Zoom Phone Management<br>',
      operationId: 'accountCallLogs',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/call_queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listCallQueuesQuery,
    response: { 200: PhoneModel.listCallQueuesResponse200 },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'List call queues',
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to list Call queues.<br><br>\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'listCallQueues',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/call_queues', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.createCallQueueBody,
    response: { 201: PhoneModel.createCallQueueResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Create a call queue',
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to [create a call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_e81faeeb-9184-429a-aaea-df49ff5ff413).<br> You can add phone users or common area phones to call queues.\n\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'createCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/call_queues/:callQueueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getACallQueueParams,
    response: { 200: PhoneModel.getACallQueueResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Get call queue details',
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to get information on a specific Call Queue.<br><br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getACallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/call_queues/:callQueueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteACallQueueParams,
    response: { 204: PhoneModel.deleteACallQueueResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Delete a call queue',
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to delete a Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'deleteACallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/call_queues/:callQueueId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateCallQueueParams,
    body: PhoneModel.updateCallQueueBody,
    response: { 204: PhoneModel.updateCallQueueResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Update call queue details',
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to update information of a specific Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'updateCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .put('/phone/call_queues/:callQueueId/manager', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.changeCallQueueManagerParams,
    body: PhoneModel.changeCallQueueManagerBody,
    response: { 204: PhoneModel.changeCallQueueManagerResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Change call queue manager',
      description:
        "A call queue manager has the privileges to maanage the call queue's voicemail inbox and recordings, change all call queue settings and call queue policy settings.<br><br> Use this API to to set another phone user as the [call queue manager](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_db06854b-e6a3-4afe-ba15-baf58f31f90c).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'changeCallQueueManager',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/call_queues/:callQueueId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.addMembersToCallQueueParams,
    body: PhoneModel.addMembersToCallQueueBody,
    response: { 201: PhoneModel.addMembersToCallQueueResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Add members to a call queue',
      description:
        'Add phone users and/or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) as members to a specific Call Queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addMembersToCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/call_queues/:callQueueId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unassignAllMembersParams,
    response: { 204: PhoneModel.unassignAllMembersResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Unassign all members',
      description:
        'Use this API to remove all members from a Call Queue who were previously assigned to that Call Queue. The members could be phone users or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'unassignAllMembers',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/call_queues/:callQueueId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unassignMemberFromCallQueueParams,
    response: {
      204: PhoneModel.unassignMemberFromCallQueueResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Unassign a member',
      description:
        'Use this API to remove a member from a Call Queue who was previously added to that Call Queue. The member could be a phone user or a [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). A member who is a Call Queue Manager cannot be unassigned from the Call Queue using this API. \n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'unassignMemberFromCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/call_queues/:callQueueId/phone_numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.assignPhoneToCallQueueParams,
    body: PhoneModel.assignPhoneToCallQueueBody,
    response: { 204: PhoneModel.assignPhoneToCallQueueResponse204 },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Assign numbers to a call queue',
      description:
        'After [buying phone number(s)](https://support.zoom.us/hc/en-us/articles/360020808292#h_007ec8c2-0914-4265-8351-96ab23efa3ad), you can assign it, allowing callers to directly dial a number to reach a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'assignPhoneToCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/call_queues/:callQueueId/phone_numbers', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unassignAPhoneNumCallQueueParams,
    response: { 204: PhoneModel.unassignAPhoneNumCallQueueResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Unassign all phone numbers',
      description:
        'Use this API to unbind all phone numbers that are assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues) After successful unbinding, the numbers will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br> If you only need to unassign a specific phone number, use the Unassign a Phone Number API instead. <br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'unassignAPhoneNumCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unAssignPhoneNumCallQueueParams,
    response: {
      204: PhoneModel.unAssignPhoneNumCallQueueResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Unassign a phone number',
      description:
        "After assigning a phone number, you can unbind it if you don't want it to be assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues). Use this API to unbind a phone number from a Call Queue. After successful unbinding, the number will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br><br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'unAssignPhoneNumCallQueue',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/call_queues/:callQueueId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getCallQueueRecordingsParams,
    query: PhoneModel.getCallQueueRecordingsQuery,
    response: { 200: PhoneModel.getCallQueueRecordingsResponse200 },
    detail: {
      tags: ['Phone Call Queues'],
      summary: 'Get call queue recordings',
      description:
        'Use this API to view [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091#h_cbc9f2a3-e06c-4daa-83d4-ddbceef9c77b) from the call queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.\n* [Automatic call recordings](https://support.zoom.us/hc/en-us/articles/360033511872#h_fcb297bb-14e8-4094-91ca-dc61e1a18734) must be enabled in the Policy Settings for call queues. <br> **Scope:** `phone:read:admin`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n\n\n',
      operationId: 'getCallQueueRecordings',
    },
  })
  .get('/phone/calling_plans', () => { throw new Error('Not implemented') }, {
    response: { 200: PhoneModel.listCallingPlansResponse200 },
    detail: {
      tags: ['Phone'],
      summary: 'List calling plans',
      description:
        'List all Zoom Phone [calling plans](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that are enabled for a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom phone license. <br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listCallingPlans',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/common_area_phones', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listCommonAreaPhonesQuery,
    response: { 200: PhoneModel.listCommonAreaPhonesResponse200 },
    detail: {
      tags: ['Common Area Phones'],
      summary: 'List common area phones',
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [list all common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br><br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listCommonAreaPhones',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/common_area_phones', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addCommonAreaPhoneBody,
    response: { 201: PhoneModel.addCommonAreaPhoneResponse201, 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Common Area Phones'],
      summary: 'Add a common area phone',
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [add a common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones#h_2d0da347-c35a-4993-9771-e21aaa568deb).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addCommonAreaPhone',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/common_area_phones/:commonAreaPhoneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getACommonAreaPhoneParams,
    response: { 200: PhoneModel.getACommonAreaPhoneResponse200, 400: t.Void() },
    detail: {
      tags: ['Common Area Phones'],
      summary: 'Get common area phone details',
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to get details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br>For the `commonAreaPhoneId`, use the unique identifier or the Mac address of the common area phone. The Mac address can be hyphenated (00-04-f2-5e-ec-3c) or not hyphenated (0004f25eec3c).<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getACommonAreaPhone',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/common_area_phones/:commonAreaPhoneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteCommonAreaPhoneParams,
    response: { 204: PhoneModel.deleteCommonAreaPhoneResponse204, 400: t.Void() },
    detail: {
      tags: ['Common Area Phones'],
      summary: 'Delete a common area phone',
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to remove the [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) from Zoom Phone System in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteCommonAreaPhone',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/common_area_phones/:commonAreaPhoneId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateCommonAreaPhoneParams,
    body: PhoneModel.updateCommonAreaPhoneBody,
    response: { 204: PhoneModel.updateCommonAreaPhoneResponse204, 400: t.Void() },
    detail: {
      tags: ['Common Area Phones'],
      summary: 'Update common area phone',
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to update details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'updateCommonAreaPhone',
      security: [{ OAuth: [] }],
    },
  })
  .put('/phone/company_number', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.changeMainCompanyNumberBody,
    response: { 204: PhoneModel.changeMainCompanyNumberResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Change main company number',
      description:
        "The [main company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users in your account as their caller ID while making calls.<br><br> Use this API to [change the main company number](https://support.zoom.us/hc/en-us/articles/360028553691#h_82414c34-9df2-428a-85a4-efcf7f9e0d72) of an account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'changeMainCompanyNumber',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listPhoneDevicesQuery,
    response: { 200: PhoneModel.listPhoneDevicesResponse200 },
    detail: {
      tags: ['Phone Devices'],
      summary: 'List devices',
      description:
        'List all the [desk phone devices](https://support.zoom.us/hc/en-us/articles/360021119092) that are configured with Zoom Phone on an account. To view devices that have not yet been assigned to a user, set the value of the `type` query parameter as `unassigned` and to view devices that have been assigned, set the value as `assigned`.<br><br>\n**Scopes:** `phone:read:admin`\n <br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPhoneDevices',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addPhoneDeviceBody,
    response: { 201: PhoneModel.addPhoneDeviceResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone Devices'],
      summary: 'Add a device',
      description:
        'By default, all Zoom Phone users can make and receive calls using the Zoom desktop and mobile applications. Additionally, if a desk phone is required, use this API to [add a desk phone and assign it](https://support.zoom.us/hc/en-us/articles/360021119092#h_5ca07504-68a8-4c3d-ad0e-c1d3594436da) to a user.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addPhoneDevice',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/devices/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getADeviceParams,
    response: { 200: PhoneModel.getADeviceResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone Devices'],
      summary: 'Get device details',
      description:
        'Get detailed information about a specific [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getADevice',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/devices/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteADeviceParams,
    response: { 204: PhoneModel.deleteADeviceResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Devices'],
      summary: 'Delete a device',
      description:
        'Remove a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092) from the Zoom Phone System Management.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* Device must not have been assigned to a user.<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteADevice',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/devices/:deviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateADeviceParams,
    body: PhoneModel.updateADeviceBody,
    response: {
      204: PhoneModel.updateADeviceResponse204,
      400: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Phone Devices'],
      summary: 'Update a device',
      description:
        'Update information of a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateADevice',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/metrics/call_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listCallLogsMetricsQuery,
    response: { 200: PhoneModel.listCallLogsMetricsResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'List call logs',
      description:
        'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list monthly call logs metrics. You can use query parameters to filter the response by date, site and MOS(Mean Opinion Score) of the call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Heavy`',
      operationId: 'listCallLogsMetrics',
    },
  })
  .get('/phone/metrics/call_logs/:call_id/qos', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getCallQoSParams,
    response: { 200: PhoneModel.getCallQoSResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get call QoS',
      description:
        'Get call quality of service(QoS) data for a call made or received by a Zoom phone user in the account. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`',
      operationId: 'getCallQoS',
    },
  })
  .get('/phone/metrics/call_logs/:call_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getCallLogMetricsDetailsParams,
    response: { 200: PhoneModel.getCallLogMetricsDetailsResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get call details from call log',
      description:
        'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list call log details of a specific call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`\n',
      operationId: 'getCallLogMetricsDetails',
    },
  })
  .get('/phone/numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listAccountPhoneNumbersQuery,
    response: { 200: PhoneModel.listAccountPhoneNumbersResponse200 },
    detail: {
      tags: ['Phone'],
      summary: 'List phone numbers',
      description:
        'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to list all Zoom Phone numbers in a Zoom account. You can filter the response based on your needs by using query parameters.\n\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listAccountPhoneNumbers',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/numbers/:numberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getPhoneNumberDetailsParams,
    response: { 200: PhoneModel.getPhoneNumberDetailsResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Get phone number details',
      description:
        'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to get details on a specific Phone number in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getPhoneNumberDetails',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/numbers/:numberId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updatePhoneNumberDetailsParams,
    body: PhoneModel.updatePhoneNumberDetailsBody,
    response: { 204: PhoneModel.updatePhoneNumberDetailsResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Update phone number details',
      description:
        'Update phone number details.\n\n**Scopes:**\n* `phone:write` `phone:write:admin`\n* `phone:master`\n\n**Prerequisite:**\n* Paid account\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updatePhoneNumberDetails',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/recordings', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.getPhoneRecordingsQuery,
    response: {
      200: PhoneModel.getPhoneRecordingsResponse200,
      400: PhoneModel.getPhoneRecordingsResponse400,
      401: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Get call recordings',
      description:
        'List [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091-Accessing-and-sharing-call-recordings) of an account.<br>\n\n**Scopes:**<br>\n* `phone:read:admin` `phone:write:admin`\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges.\n\n',
      operationId: 'getPhoneRecordings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/reports/operationlogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.getPSOperationLogsQuery,
    response: { 200: PhoneModel.getPSOperationLogsResponse200, 404: t.Void() },
    detail: {
      tags: ['Phone Reports'],
      summary: 'Get operation logs report',
      description:
        'The **Phone System operation logs report** allows account owners and admins to view monthly Zoom phone related admin operation details. \n\nUse this API to retrieve the **Phone System Operation Logs Report**. Account owners and admins can also access this information by logging into their Zoom accounts and navigating to [Phone System Operation Logs](https://zoom.us/pbx/page/report/operations#/report/operation-logs).<br><br> **Scopes:** `phone:read:admin`, `phone:write:admin` <br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n<br> **Prerequisites:** <br>\n* Account must be enrollled in Pro or a higher plan\n* Account must be enrolled in a [Zoom Phone](https://zoom.us/pricing/zoom-phone) plan\n\n',
      operationId: 'getPSOperationLogs',
    },
  })
  .get('/phone/setting_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listSettingTemplatesQuery,
    response: {
      200: PhoneModel.listSettingTemplatesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'List setting templates',
      description:
        'This API lets you retrieve a list of all the phone template settings previously created. \n<br>\n**Scope**:<br>\n* `phone:read:admin` or `phone:read`\n<br>**Prerequisites**: <br>\n1. Business or enterprise Account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'listSettingTemplates',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/setting_templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.addSettingTemplateBody,
    response: { 201: PhoneModel.addSettingTemplateResponse201, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Add a setting template',
      description:
        'This API lets you create a Zoom Phone setting template for an account. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. Settings include profile, policy and user settings. After creating a phone template, the settings defined via this request will become the default settings for an account.\n<br><br>\n**Scope**: \n* `phone:write:admin` `phone:write`\n\n\n**Prerequisites**:\n1. Business or enterprise Zoom account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n<br>',
      operationId: 'addSettingTemplate',
    },
  })
  .get('/phone/setting_templates/:templateId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getSettingTemplateParams,
    query: PhoneModel.getSettingTemplateQuery,
    response: {
      200: PhoneModel.getSettingTemplateResponse200,
      401: t.Void(),
      404: PhoneModel.getSettingTemplateResponse404,
    },
    detail: {
      tags: ['Phone'],
      summary: 'Get setting template details',
      description:
        'This API lets you retrieve a specific account phone template previously created. <br>\n\n**Scope**: <br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'getSettingTemplate',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/setting_templates/:templateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateSettingTemplateParams,
    body: PhoneModel.updateSettingTemplateBody,
    response: {
      204: PhoneModel.updateSettingTemplateResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Update a setting template',
      description:
        "Use this API to update or modify profile settings for the phone template. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. After you've modified a template, click **User Settings** to set up settings for Call Handling, Desk Phone, and Others. <br>\n\n**Scope**:<br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'updateSettingTemplate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/shared_line_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listSharedLineGroupsQuery,
    response: { 200: PhoneModel.listSharedLineGroupsResponse200 },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'List shared line groups',
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges  <br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`\n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listSharedLineGroups',
    },
  })
  .post('/phone/shared_line_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.createASharedLineGroupBody,
    response: { 200: PhoneModel.createASharedLineGroupResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Create a shared line group',
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to create a shared line group.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'createASharedLineGroup',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/shared_line_groups/:sharedLineGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getASharedLineGroupParams,
    response: { 200: PhoneModel.getASharedLineGroupResponse200 },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Get a shared line group',
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:read:admin` or `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getASharedLineGroup',
    },
  })
  .delete('/phone/shared_line_groups/:sharedLineGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteASharedLineGroupParams,
    response: { 204: PhoneModel.deleteASharedLineGroupResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Delete a shared line group',
      description:
        'A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. Use this API to delete a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteASharedLineGroup',
    },
  })
  .patch('/phone/shared_line_groups/:sharedLineGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateASharedLineGroupParams,
    body: PhoneModel.updateASharedLineGroupBody,
    response: { 204: PhoneModel.updateASharedLineGroupResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Update a shared line group',
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to update information of a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'updateASharedLineGroup',
    },
  })
  .post('/phone/shared_line_groups/:sharedLineGroupId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.addMembersToSharedLineGroupParams,
    body: PhoneModel.addMembersToSharedLineGroupBody,
    response: {
      201: PhoneModel.addMembersToSharedLineGroupResponse201,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Add members to a shared line group',
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to [add members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_7cb42370-48f6-4a8f-84f4-c6eee4d9f0ca) to a Shared Line Group. Note that a member can only be added to one shared line group. \n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addMembersToSharedLineGroup',
    },
  })
  .delete('/phone/shared_line_groups/:sharedLineGroupId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteMembersOfSLGParams,
    response: { 204: PhoneModel.deleteMembersOfSLGResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Unassign members of a shared line group',
      description:
        "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **all** the existing members from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteMembersOfSLG',
    },
  })
  .delete('/phone/shared_line_groups/:sharedLineGroupId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteAMemberSLGParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Unassign a member from a shared line group',
      description:
        "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **a specific member** from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteAMemberSLG',
    },
  })
  .post('/phone/shared_line_groups/:sharedLineGroupId/phone_numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.assignPhoneNumbersSLGParams,
    body: PhoneModel.assignPhoneNumbersSLGBody,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Phone Shared Line Groups'],
      summary: 'Assign phone numbers',
      description:
        'Use this API to assign phone numbers to a shared line groups. These direct phone numbers will be shared among members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'assignPhoneNumbersSLG',
    },
  })
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PhoneModel.deleteAPhoneNumberSLGParams,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
      detail: {
        tags: ['Phone Shared Line Groups'],
        summary: 'Unassign a phone number',
        description:
          'Use this API to unassign a specific phone number that was assigned to the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
        operationId: 'deleteAPhoneNumberSLG',
      },
    },
  )
  .get('/phone/sip_trunk/trunks', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listBYOCSIPTrunkQuery,
    response: { 200: PhoneModel.listBYOCSIPTrunkResponse200 },
    detail: {
      tags: ['Phone'],
      summary: 'List BYOC SIP trunks',
      description:
        'List [BYOC SIP trunks](https://zoom.us/docs/doc/Zoom-Bring%20Your%20Own%20Carrier.pdf) that are assigned to an account. \n\n**Scopes**:<br>\n* `phone:write:admin` or `phone:master`<br>\n\n**Prerequisites**:<br>\n* Business or Enterprise Account\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'listBYOCSIPTrunk',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listPhoneSitesQuery,
    response: { 200: PhoneModel.listPhoneSitesResponse200 },
    detail: {
      tags: ['Phone Site'],
      summary: 'List phone sites',
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to list all the [sites](https://support.zoom.us/hc/en-us/articles/360020809672) that have been created for an account.<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPhoneSites',
    },
  })
  .post('/phone/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneModel.createPhoneSiteBody,
    response: { 204: PhoneModel.createPhoneSiteResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Site'],
      summary: 'Create a phone site',
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to create a [Site](https://support.zoom.us/hc/en-us/articles/360020809672).<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n**Scope:** `phone:write:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'createPhoneSite',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/sites/:siteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.getASiteParams,
    response: { 200: PhoneModel.getASiteResponse200, 400: t.Void() },
    detail: {
      tags: ['Phone Site'],
      summary: 'Get phone site details',
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to get information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'getASite',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/sites/:siteId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deletePhoneSiteParams,
    query: PhoneModel.deletePhoneSiteQuery,
    response: { 204: PhoneModel.deletePhoneSiteResponse204, 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Phone Site'],
      summary: 'Delete a phone site',
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to delete a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672) in a Zoom account. To delete a site, in the query parameter, you must provide the Site ID of another site where the assets of current site (users, numbers and phones) can be transferred to.  You cannot use this API to delete the main site.\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license. \n* [Multiple Sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) must be enabled.<br>\n**Scope:** `phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'deletePhoneSite',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/sites/:siteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateSiteDetailsParams,
    body: PhoneModel.updateSiteDetailsBody,
    response: { 204: PhoneModel.updateSiteDetailsResponse204, 400: t.Void() },
    detail: {
      tags: ['Phone Site'],
      summary: 'Update phone site details',
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to update information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* **Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'updateSiteDetails',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneModel.listPhoneUsersQuery,
    response: { 200: PhoneModel.listPhoneUsersResponse200 },
    detail: {
      tags: ['Phone'],
      summary: 'List phone users',
      description:
        'List all the users on an account who have been assigned Zoom Phone licenses.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'listPhoneUsers',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.phoneUserParams,
    response: { 200: PhoneModel.phoneUserResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get user's profile",
      description:
        "Retrieve a user's [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) profile.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n**Prerequisites** :\n1. Business or Enterprise account \n2. A Zoom Phone license",
      operationId: 'phoneUser',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateUserProfileParams,
    body: PhoneModel.updateUserProfileBody,
    response: { 204: PhoneModel.updateUserProfileResponse204, 300: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Update user's profile",
      description:
        "Update a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user's profile.\n\n**Scopes:** `phone:write` `phone:write:admin`  <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'updateUserProfile',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users/:userId/call_logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.phoneUserCallLogsParams,
    query: PhoneModel.phoneUserCallLogsQuery,
    response: { 200: PhoneModel.phoneUserCallLogsResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get user's call logs",
      description:
        "Retrieve a [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) user's call logs.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserCallLogs',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/users/:userId/call_logs/:callLogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteCallLogParams,
    response: { 204: PhoneModel.deleteCallLogResponse204, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Delete a user's call log",
      description:
        "Delete a user's [call log](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-and-identifying-logs).\n\n**Scopes:** `phone:write`, `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n**Prerequisites:** \n1. User must belong to a Business or an Enterprise account.\n2. User must hold a Zoom Phone license.",
      operationId: 'deleteCallLog',
    },
  })
  .post('/phone/users/:userId/calling_plans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.assignCallingPlanParams,
    body: PhoneModel.assignCallingPlanBody,
    response: { 200: PhoneModel.assignCallingPlanResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Assign calling plan to a user',
      description:
        'Assign [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n\n',
      operationId: 'assignCallingPlan',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/users/:userId/calling_plans/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.unassignCallingPlanParams,
    response: { 204: PhoneModel.unassignCallingPlanResponse204, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Unassign user's calling plan",
      description:
        'Unassign a [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that was previously assigned to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
      operationId: 'unassignCallingPlan',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/users/:userId/phone_numbers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.assignPhoneNumberParams,
    body: PhoneModel.assignPhoneNumberBody,
    response: {
      200: PhoneModel.assignPhoneNumberResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Assign phone number to user',
      description:
        'Assign a [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers) to a user who has already enabled Zoom Phone. \n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
      operationId: 'assignPhoneNumber',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/users/:userId/phone_numbers/:phoneNumberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.UnassignPhoneNumberParams,
    response: { 204: PhoneModel.UnassignPhoneNumberResponse204, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Unassign phone number',
      description:
        "Unassign [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers#h_38ba8b01-26e3-4b1b-a9b5-0717c00a7ca6) of a Zoom phone user. <br>\n\nAfter assigning a phone number, you can remove it if you don't want it to be assigned to anyone.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n3. User must have been previously assigned a Zoom Phone number.",
      operationId: 'UnassignPhoneNumber',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users/:userId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.phoneUserRecordingsParams,
    query: PhoneModel.phoneUserRecordingsQuery,
    response: { 200: PhoneModel.phoneUserRecordingsResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get user's recordings",
      description:
        "Retrieve a user's zoom [phone recordings](https://support.zoom.us/hc/en-us/articles/360021336671-Viewing-Call-History-and-Recordings).\n**Scopes:** `phone:read`, `phone:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserRecordings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users/:userId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.phoneUserSettingsParams,
    response: { 200: PhoneModel.phoneUserSettingsResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get user's settings",
      description:
        "Retrieve a user's zoom phone profile [settings](https://support.zoom.us/hc/en-us/articles/360021325712-Configuring-Settings).\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserSettings',
      security: [{ OAuth: [] }],
    },
  })
  .post('/phone/users/:userId/settings/:settingType', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.addUserSettingParams,
    body: PhoneModel.addUserSettingBody,
    response: {
      201: PhoneModel.addUserSettingResponse201,
      400: PhoneModel.addUserSettingResponse400,
      404: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Set up shared access',
      description:
        'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to define the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**:`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**: <br>\nBusiness or Enterprise Account',
      operationId: 'addUserSetting',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/users/:userId/settings/:settingType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteUserSettingParams,
    query: PhoneModel.deleteUserSettingQuery,
    response: { 204: PhoneModel.deleteUserSettingResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Remove shared access',
      description:
        'Remove the shared voicemail access settings that were previously assigned to a user. \n\nTo view these settings in your Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: `phone:write:admin`<br><br>\n**Prerequisites**:<br>\n* Business or enterprise Account<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'deleteUserSetting',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/phone/users/:userId/settings/:settingType', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.updateUserSettingParams,
    body: PhoneModel.updateUserSettingBody,
    response: {
      204: PhoneModel.updateUserSettingResponse204,
      400: PhoneModel.updateUserSettingResponse400,
      404: t.Void(),
    },
    detail: {
      tags: ['Phone'],
      summary: 'Update shared access',
      description:
        'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to update the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: <br>`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**:<br>\nBusiness or Enterprise Account',
      operationId: 'updateUserSetting',
      security: [{ OAuth: [] }],
    },
  })
  .get('/phone/users/:userId/voice_mails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.phoneUserVoiceMailsParams,
    query: PhoneModel.phoneUserVoiceMailsQuery,
    response: { 200: PhoneModel.phoneUserVoiceMailsResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: "Get user's voicemails",
      description:
        "Retrieve a user's Zoom Phone voicemails. \n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserVoiceMails',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/phone/voice_mails/:voicemailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneModel.deleteVoicemailParams,
    response: { 204: PhoneModel.deleteVoicemailResponse204, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Phone'],
      summary: 'Delete a voicemail',
      description:
        'Delete a [voicemail message](https://support.zoom.us/hc/en-us/articles/360021400211-Managing-voicemail-messages) from a Zoom account.\n\n**Scope:** `phone:write:admin` or `phone:write`\n\n\n**Prerequisite**:\n* The account must have activted Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
      operationId: 'deleteVoicemail',
    },
  })
