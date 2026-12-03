import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/livechat/users/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUsersTypeParams,
    query: ApiModel.getApiV1LivechatUsersTypeQuery,
    headers: ApiModel.getApiV1LivechatUsersTypeHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUsersTypeResponse200,
      401: ApiModel.getApiV1LivechatUsersTypeResponse401,
      403: ApiModel.getApiV1LivechatUsersTypeResponse403,
    },
    detail: {
      tags: ['Omnichannel Users'],
      summary: 'Get List of Agents or Managers',
      description:
        '* If the `type` is `manager`, permission required: `view-livechat-manager`.\n* If the `type` is `agent`, permission required: at least one of `transfer-livechat-guest` or `edit-omnichannel-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added support to pagination       |\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-users-type',
    },
  })
  .post('/api/v1/livechat/users/:type', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatUsersTypeParams,
    headers: ApiModel.postApiV1LivechatUsersTypeHeaders,
    body: ApiModel.postApiV1LivechatUsersTypeBody,
    response: {
      200: ApiModel.postApiV1LivechatUsersTypeResponse200,
      400: ApiModel.postApiV1LivechatUsersTypeResponse400,
      401: ApiModel.postApiV1LivechatUsersTypeResponse401,
      403: ApiModel.postApiV1LivechatUsersTypeResponse403,
    },
    detail: {
      tags: ['Omnichannel Users'],
      summary: 'Register New Agent or Manager',
      description:
        "Register a new <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/agents' target='_blank'>agent</a> or <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/managers' target='_blank'>manager</a>.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|8.9.0         | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0        | Added       |",
      operationId: 'post-api-v1-livechat-users-:type',
    },
  })
  .get('/api/v1/livechat/users/:type/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUsersTypeIdParams,
    headers: ApiModel.getApiV1LivechatUsersTypeIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUsersTypeIdResponse200,
      401: ApiModel.getApiV1LivechatUsersTypeIdResponse401,
      403: ApiModel.getApiV1LivechatUsersTypeIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Users'],
      summary: 'Get Agent or Manager Information',
      description:
        'Get information about a particular agent or a manager.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-users-type-_id',
    },
  })
  .delete('/api/v1/livechat/users/:type/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatUsersTypeIdParams,
    headers: ApiModel.deleteApiV1LivechatUsersTypeIdHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatUsersTypeIdResponse200,
      401: ApiModel.deleteApiV1LivechatUsersTypeIdResponse401,
      403: ApiModel.deleteApiV1LivechatUsersTypeIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Users'],
      summary: 'Remove Agent or Manager',
      description:
        'Remove a user as an agent or a manager.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0             | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0            | Added       |',
      operationId: 'delete-api-v1-livechat-users-type-_id',
    },
  })
  .get('/api/v1/livechat/agent.info/:rid/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatAgentParams,
    response: { 200: ApiModel.getApiV1LivechatAgentResponse200 },
    detail: {
      tags: ['Omnichannel Agents'],
      summary: 'Get Agent Information',
      description:
        'Get the Livechat agent data according to the path variables. To get the `rid` and `token` values, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
      operationId: 'get-api-v1-livechat-agent',
    },
  })
  .get('/api/v1/livechat/agent.next/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatAgentNextParams,
    response: { 200: ApiModel.getApiV1LivechatAgentNextResponse200 },
    detail: {
      tags: ['Omnichannel Agents'],
      summary: 'Get Next Agent Information',
      description:
        'Get information about the next available agent for an incoming conversation. This endpoint returns the available agents who have not been assigned to any chat yet. To get the `token` value, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
      operationId: 'get-api-v1-livechat-agent.next',
    },
  })
  .post('/api/v1/livechat/agents.saveInfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatAgentsSaveInfoHeaders,
    body: ApiModel.postApiV1LivechatAgentsSaveInfoBody,
    response: {
      200: ApiModel.postApiV1LivechatAgentsSaveInfoResponse200,
      401: ApiModel.postApiV1LivechatAgentsSaveInfoResponse401,
    },
    detail: {
      tags: ['Omnichannel Agents'],
      summary: 'Update Agent Info',
      description:
        "Update an Omnichannel agent's information. Permission required: `manage-livechat-agents`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |",
      operationId: 'post-api-v1-livechat-agents.saveInfo',
    },
  })
  .post('/api/v1/livechat/agent.status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatAgentStatusHeaders,
    body: ApiModel.postApiV1LivechatAgentStatusBody,
    response: {
      200: ApiModel.postApiV1LivechatAgentStatusResponse200,
      401: ApiModel.postApiV1LivechatAgentStatusResponse401,
    },
    detail: {
      tags: ['Omnichannel Agents'],
      summary: 'Update Agent Status',
      description:
        "Update the agent's livechat status. If the agent is available, using this endpoint will set the status as unavailable, and vice versa. Permission required: `view-l-room`. \nIf you want to update the status of another agent, you need the `manage-livechat-agents` permission. If you have configured business hours, the agent status cannot be updated outside of business hours.",
      operationId: 'post-api-v1-livechat-agent.status',
    },
  })
  .get('/api/v1/omnichannel/contact', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactQuery,
    headers: ApiModel.getApiV1OmnichannelContactHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactResponse200,
      400: ApiModel.getApiV1OmnichannelContactResponse400,
      401: ApiModel.getApiV1OmnichannelContactResponse401,
      403: ApiModel.getApiV1OmnichannelContactResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Get Omnichannel Contact',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/get-omnichannel-contact) for updated usage and features.\n\nGet an Omnichannel contact by ID.\nPermission required: `view-l-room`.\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
      operationId: 'get-api-v1-omnichannel-contact',
    },
  })
  .post('/api/v1/omnichannel/contact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactHeaders,
    body: ApiModel.postApiV1OmnichannelContactBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactResponse200,
      400: ApiModel.postApiV1OmnichannelContactResponse400,
      401: ApiModel.postApiV1OmnichannelContactResponse401,
      403: ApiModel.postApiV1OmnichannelContactResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Register or Update Omnichannel Contact',
      description:
        '> **Note:** This endpoint will be replaced. Refer to the new API documentation for [registering](https://developer.rocket.chat/apidocs/register-omnichannel-contacts) and [updating](https://developer.rocket.chat/apidocs/update-omnichannel-contact) contact for updated usage and features.\n\nRegister a guest user as a new omnichannel contact.\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |',
      operationId: 'post-api-v1-omnichannel-contact',
    },
  })
  .get('/api/v1/omnichannel/contact.search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ContactSearchQuery,
    headers: ApiModel.getApiV1ContactSearchHeaders,
    response: {
      200: ApiModel.getApiV1ContactSearchResponse200,
      400: ApiModel.getApiV1ContactSearchResponse400,
      401: ApiModel.getApiV1ContactSearchResponse401,
      403: ApiModel.getApiV1ContactSearchResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Search Contacts',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/search-omnichannel-contacts) for updated usage and features.\n\nFind contacts by name, email, phone number, or any custom field values stored in the database.\nPermission required: `view-l-room`.\n* Encode values having characters like @,+, /and * to avoid breaking the endpoint.\n* To find contacts using custom fields, use the custom query parameter. The custom query parameter must be encoded by <a href=\"https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams\" target=\"_blank\">URLSearchParams</a>.\nFor example, to search contacts with premium subscription, the request is as follows:\n```\ncurl --location --globoff 'http://localhost:3000/api/v1/omnichannel/contact.search?custom={%20%22Subscription%22%3A%20%22premium%22%20}' \\\n--header 'X-Auth-Token: b5BKhblglC5OU0AfB_Tl9dKmOb0zXUvWK-nhNT_aE8V' \\\n--header 'X-User-Id: CkCPNcvsvCDfmWLqC'\n```\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
      operationId: 'get-api-v1-contact.search',
    },
  })
  .post('/api/v1/omnichannel/contacts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactsHeaders,
    body: ApiModel.postApiV1OmnichannelContactsBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactsResponse200,
      400: ApiModel.postApiV1OmnichannelContactsResponse400,
      401: ApiModel.postApiV1OmnichannelContactsResponse401,
      403: ApiModel.postApiV1OmnichannelContactsResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Register Omnichannel Contacts',
      description:
        'Register a new omnichannel contact.\nPermission required: `create-livechat-contact`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
      operationId: 'post-api-v1-omnichannel-contacts',
    },
  })
  .post('/api/v1/omnichannel/contacts.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactsUpdateHeaders,
    body: ApiModel.postApiV1OmnichannelContactsUpdateBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactsUpdateResponse200,
      400: ApiModel.postApiV1OmnichannelContactsUpdateResponse400,
      401: ApiModel.postApiV1OmnichannelContactsUpdateResponse401,
      403: ApiModel.postApiV1OmnichannelContactsUpdateResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Update Omnichannel Contact',
      description:
        'Update omnichannel contact. Permission required: `update-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
      operationId: 'post-api-v1-omnichannel-contacts.update',
    },
  })
  .post('/api/v1/omnichannel/contacts.conflicts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactsConflictsHeaders,
    body: ApiModel.postApiV1OmnichannelContactsConflictsBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactsConflictsResponse200,
      400: ApiModel.postApiV1OmnichannelContactsConflictsResponse400,
      401: ApiModel.postApiV1OmnichannelContactsConflictsResponse401,
      403: ApiModel.postApiV1OmnichannelContactsConflictsResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Resolve Contact Conflicts',
      description:
        "Use this endpoint to resolve conflicts in a contact's details.\n\nThis endpoint works only when a contact has conflicts.\nConflicts can occur when a verified contact uses another channel to communicate with you. \nFor example, a contact's details (phone number, email address, custom fields) were saved when they \naccessed the Livechat widget.\nNext time, they use WhatsApp and they provide different details.\nBy default, the values are overwritten. \nIf you choose to flag conflicts, the conflicting detail will be displayed and you can decide the values to keep.\nYou can flag conflicts in custom fields using the [custom fields endpoints](https://developer.rocket.chat/apidocs/send-custom-field-value) or the [Set Custom Field method](https://developer.rocket.chat/apidocs/livechatwidget-api)\nfrom the livechat widget API.\n\nPermission required: `update-livechat-contact`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.7.0             | Added       |",
      operationId: 'post-api-v1-omnichannel-contacts.conflicts',
    },
  })
  .get('/api/v1/omnichannel/contacts.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactsGetQuery,
    headers: ApiModel.getApiV1OmnichannelContactsGetHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactsGetResponse200,
      400: ApiModel.getApiV1OmnichannelContactsGetResponse400,
      401: ApiModel.getApiV1OmnichannelContactsGetResponse401,
      403: ApiModel.getApiV1OmnichannelContactsGetResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Get Omnichannel Contact',
      description:
        'Retrieve a single omnichannel contact by its unique `contactId`.\n\nRequired permission: `view-livechat-contact`.\n',
      operationId: 'get-api-v1-omnichannel-contacts.get',
    },
  })
  .get('/api/v1/omnichannel/contacts.search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactsSearchQuery,
    headers: ApiModel.getApiV1OmnichannelContactsSearchHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactsSearchResponse200,
      400: ApiModel.getApiV1OmnichannelContactsSearchResponse400,
      401: ApiModel.getApiV1OmnichannelContactsSearchResponse401,
      403: ApiModel.getApiV1OmnichannelContactsSearchResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Search Omnichannel Contacts',
      description:
        'Retrieve a list of omnichannel contacts based on search criteria like name, email or phone number.\nPermission required: `view-livechat-contact`.\n\n**Note**: Ensure to URL-encode special characters such as `@`, `+`, `/`, and `*` in query parameters to prevent issues with the endpoint. For example, encode email addresses as `mail%40example.com` instead of `mail@example.com`.',
      operationId: 'get-api-v1-omnichannel-contacts.search',
    },
  })
  .get('/api/v1/omnichannel/contacts.channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactsChannelsQuery,
    headers: ApiModel.getApiV1OmnichannelContactsChannelsHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactsChannelsResponse200,
      400: ApiModel.getApiV1OmnichannelContactsChannelsResponse400,
      401: ApiModel.getApiV1OmnichannelContactsChannelsResponse401,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Get channels grouped by contact name',
      description:
        'Get channels grouped by contact name.\nPermission required: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
      operationId: 'get-api-v1-omnichannel-contacts.channels',
    },
  })
  .get('/api/v1/omnichannel/contacts.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactsHistoryQuery,
    headers: ApiModel.getApiV1OmnichannelContactsHistoryHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactsHistoryResponse200,
      400: ApiModel.getApiV1OmnichannelContactsHistoryResponse400,
      401: ApiModel.getApiV1OmnichannelContactsHistoryResponse401,
      403: ApiModel.getApiV1OmnichannelContactsHistoryResponse403,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Get Contact History',
      description:
        "Get contact's history. Permission required: `view-livechat-contact-history`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|6.1.0             | Added       |",
      operationId: 'get-api-v1-omnichannel-contacts.history',
    },
  })
  .get('/api/v1/omnichannel/contacts.checkExistence', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OmnichannelContactsCheckExistenceQuery,
    headers: ApiModel.getApiV1OmnichannelContactsCheckExistenceHeaders,
    response: {
      200: ApiModel.getApiV1OmnichannelContactsCheckExistenceResponse200,
      400: ApiModel.getApiV1OmnichannelContactsCheckExistenceResponse400,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Check Contacts Existence',
      description:
        'This identifies whether a contact is already registered using a given query parameter such as `email` or `phone` or `contactId`.\n**Note**: You must provide only one of the parameters in the request.\n\n**Required permission**: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.2.0             | Added       |',
      operationId: 'get-api-v1-omnichannel-contacts.checkExistence',
    },
  })
  .post('/api/v1/omnichannel/contacts.block', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactsBlockHeaders,
    body: ApiModel.postApiV1OmnichannelContactsBlockBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactsBlockResponse200,
      400: ApiModel.postApiV1OmnichannelContactsBlockResponse400,
      401: ApiModel.postApiV1OmnichannelContactsBlockResponse401,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Block Omnichannel Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to block an Omnichannel on a specific channel. Permission required: `block-livechat-contact`',
      operationId: 'post-api-v1-omnichannel-contacts.block',
    },
  })
  .post('/api/v1/omnichannel/contacts.unblock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelContactsUnblockHeaders,
    body: ApiModel.postApiV1OmnichannelContactsUnblockBody,
    response: {
      200: ApiModel.postApiV1OmnichannelContactsUnblockResponse200,
      400: ApiModel.postApiV1OmnichannelContactsUnblockResponse400,
      401: ApiModel.postApiV1OmnichannelContactsUnblockResponse401,
    },
    detail: {
      tags: ['Omnichannel Contacts'],
      summary: 'Unblock Omnichannel Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to unblock an Omnichannel on a specific channel. Permission required: `unblock-livechat-contact`',
      operationId: 'post-api-v1-omnichannel-contacts.unblock',
    },
  })
  .get('/api/v1/livechat/analytics/agent-overview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsAgentOverviewQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsAgentOverviewHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsAgentOverviewResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsAgentOverviewResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsAgentOverviewResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsAgentOverviewResponse403,
    },
    detail: {
      tags: ['Omnichannel Statistics'],
      summary: 'Get Agent Analytics Overview',
      description:
        'Get the analytics overview for the agents in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-analytics-agent-overview',
    },
  })
  .get('/api/v1/livechat/analytics/overview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsOverviewQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsOverviewHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsOverviewResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsOverviewResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsOverviewResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsOverviewResponse403,
    },
    detail: {
      tags: ['Omnichannel Statistics'],
      summary: 'Get Analytics Overview',
      description:
        'Get the overview of omnichannel analytics in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-analytics-overview',
    },
  })
  .get('/api/v1/livechat/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatConfigQuery,
    response: { 200: ApiModel.getApiV1LivechatConfigResponse200 },
    detail: {
      tags: ['Livechat'],
      summary: 'Get Livechat Configurations',
      description:
        'Get Livechat widget configuration information and additional visitor data.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
      operationId: 'get-api-v1-livechat-config',
    },
  })
  .get('/api/v1/livechat/rooms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatRoomsQuery,
    headers: ApiModel.getApiV1LivechatRoomsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatRoomsResponse200,
      401: ApiModel.getApiV1LivechatRoomsResponse401,
      403: ApiModel.getApiV1LivechatRoomsResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Get List of Omnichannel Rooms',
      description:
        "Retrieves a list of Omnichannel rooms. You can use the available query parameters to filter the response.\nAt least one of the following permissions is required:\n* `view-livechat-rooms`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|7.0.0             | Remove support of filtering by agent's username |\n|2.4.0             | Added support to the parameter `roomName`|\n|2.0.0             | Added       |",
      operationId: 'get-api-v1-livechat-rooms',
    },
  })
  .get('/api/v1/livechat/room', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatRoomQuery,
    response: {
      200: ApiModel.getApiV1LivechatRoomResponse200,
      400: ApiModel.getApiV1LivechatRoomResponse400,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Get or Create Omnichannel Rooms',
      description:
        "Get the data of an existing room of a visitor. If a room doesn't exist for the visitor, a new room is created.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |",
      operationId: 'get-api-v1-livechat-room',
    },
  })
  .post('/api/v1/livechat/room.close', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatRoomCloseBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomCloseResponse200,
      400: ApiModel.postApiV1LivechatRoomCloseResponse400,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Close Omnichannel Room by Visitor',
      description: 'If you are a visitor, use this endpoint to close the room.',
      operationId: 'post-api-v1-livechat-room.close',
    },
  })
  .post('/api/v1/livechat/room.closeByUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomCloseByUserHeaders,
    body: ApiModel.postApiV1LivechatRoomCloseByUserBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomCloseByUserResponse200,
      400: ApiModel.postApiV1LivechatRoomCloseByUserResponse400,
      401: ApiModel.postApiV1LivechatRoomCloseByUserResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Close Omnichannel Room',
      description:
        'If you are an Omnichannel user (agent, manager), use this endpoint to close the room.',
      operationId: 'post-api-v1-livechat-room.closeByUser',
    },
  })
  .get('/api/v1/livechat/room.join', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatRoomJoinQuery,
    headers: ApiModel.getApiV1LivechatRoomJoinHeaders,
    response: {
      200: ApiModel.getApiV1LivechatRoomJoinResponse200,
      400: ApiModel.getApiV1LivechatRoomJoinResponse400,
      401: ApiModel.getApiV1LivechatRoomJoinResponse401,
      403: ApiModel.getApiV1LivechatRoomJoinResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Join Omnichannel Room',
      description:
        'Call this endpoint to join an Omnichannel room.\nPermission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-room.join',
    },
  })
  .post('/api/v1/livechat/room.saveInfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomSaveInfoHeaders,
    body: ApiModel.postApiV1LivechatRoomSaveInfoBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomSaveInfoResponse200,
      400: ApiModel.postApiV1LivechatRoomSaveInfoResponse400,
      401: ApiModel.postApiV1LivechatRoomSaveInfoResponse401,
      403: ApiModel.postApiV1LivechatRoomSaveInfoResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Update Omnichannel Room',
      description:
        'Edit an Omnichannel room. Update the topic, tags, and other details.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0            | Added       |',
      operationId: 'post-api-v1-livechat-room.saveInfo',
    },
  })
  .post('/api/v1/livechat/room.forward', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomForwardHeaders,
    body: ApiModel.postApiV1LivechatRoomForwardBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomForwardResponse200,
      400: ApiModel.postApiV1LivechatRoomForwardResponse400,
      401: ApiModel.postApiV1LivechatRoomForwardResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Forward Omnichannel Room',
      description:
        'Use this endpoint to transfer  a chat to another department or agent. When transfering the chat to another department, you can also specify a default agent in that department to receive the chat if  an [auto-assignment routing algorithm](https://docs.rocket.chat/docs/queue-types-routing-algorithm) is enabled.\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 7.10.0  | Added support for selecting a default agent when transferring chat to another department.         |',
      operationId: 'post-api-v1-livechat-room.forward',
    },
  })
  .get('/api/v1/livechat/transfer.history/:rid', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatTransferHistoryRidParams,
    query: ApiModel.getApiV1LivechatTransferHistoryRidQuery,
    headers: ApiModel.getApiV1LivechatTransferHistoryRidHeaders,
    response: {
      200: ApiModel.getApiV1LivechatTransferHistoryRidResponse200,
      401: ApiModel.getApiV1LivechatTransferHistoryRidResponse401,
      403: ApiModel.getApiV1LivechatTransferHistoryRidResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Get Department Transfer History',
      description:
        'Retrieve the conversation transfer history from one department to another.\nPermission required: `view-livechat-rooms`',
      operationId: 'get-api-v1-livechat-transfer.history-:rid',
    },
  })
  .post('/api/v1/livechat/room.survey', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatRoomSurveyBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomSurveyResponse200,
      400: ApiModel.postApiV1LivechatRoomSurveyResponse400,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Survey Omnichannel Room',
      description: 'Provide feedback on an Omnichannel room.',
      operationId: 'post-api-v1-livechat-room.survey',
    },
  })
  .post('/api/v1/livechat/room.onHold', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomOnHoldHeaders,
    body: ApiModel.postApiV1LivechatRoomOnHoldBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomOnHoldResponse200,
      400: ApiModel.postApiV1LivechatRoomOnHoldResponse400,
      401: ApiModel.postApiV1LivechatRoomOnHoldResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Put Omnichannel Room on Hold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nPut an active conversation on hold.',
      operationId: 'post-api-v1-livechat-room.onHold',
    },
  })
  .post('/api/v1/livechat/upload/:rid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatUploadParams,
    headers: ApiModel.postApiV1LivechatUploadHeaders,
    body: ApiModel.postApiV1LivechatUploadBody,
    response: {
      200: ApiModel.postApiV1LivechatUploadResponse200,
      403: ApiModel.postApiV1LivechatUploadResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Upload Files to Room',
      description: 'Upload files to an Omnichannel room.',
      operationId: 'post-api-v1-livechat-upload',
    },
  })
  .post('/api/v1/livechat/room/:rid/priority', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatRoomRidPriorityParams,
    headers: ApiModel.postApiV1LivechatRoomRidPriorityHeaders,
    body: ApiModel.postApiV1LivechatRoomRidPriorityBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomRidPriorityResponse200,
      400: ApiModel.postApiV1LivechatRoomRidPriorityResponse400,
      401: ApiModel.postApiV1LivechatRoomRidPriorityResponse401,
      403: ApiModel.postApiV1LivechatRoomRidPriorityResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Set Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nSet the priority of an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'post-api-v1-livechat-room-rid-priority',
    },
  })
  .delete('/api/v1/livechat/room/:rid/priority', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatRoomRidPriorityParams,
    headers: ApiModel.deleteApiV1LivechatRoomRidPriorityHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatRoomRidPriorityResponse200,
      401: ApiModel.deleteApiV1LivechatRoomRidPriorityResponse401,
      403: ApiModel.deleteApiV1LivechatRoomRidPriorityResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Remove Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nRemove the priority set to an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'delete-api-v1-livechat-room-rid-priority',
    },
  })
  .post('/api/v1/livechat/rooms.removeAllClosedRooms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomsRemoveAllClosedRoomsHeaders,
    response: {
      200: ApiModel.postApiV1LivechatRoomsRemoveAllClosedRoomsResponse200,
      401: ApiModel.postApiV1LivechatRoomsRemoveAllClosedRoomsResponse401,
      403: ApiModel.postApiV1LivechatRoomsRemoveAllClosedRoomsResponse403,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Remove Closed Omnichannel Rooms',
      description:
        'Use this endpoint to remove closed Omnichannel rooms. \n\nPermission required: `remove-closed-livechat-rooms`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `Remove All Closed Omnichannel Rooms` permission. By default, livechat managers and monitors have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
      operationId: 'post-api-v1-livechat-rooms.removeAllClosedRooms',
    },
  })
  .post('/api/v1/livechat/rooms.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomsDeleteHeaders,
    body: ApiModel.postApiV1LivechatRoomsDeleteBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomsDeleteResponse200,
      400: ApiModel.postApiV1LivechatRoomsDeleteResponse400,
      401: ApiModel.postApiV1LivechatRoomsDeleteResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Remove a Closed Omnichannel Room',
      description:
        'Use this endpoint to delete a specific closed Omnichannel room from the workspace. Permission required: `remove-closed-livechat-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
      operationId: 'post-api-v1-livechat-rooms.delete',
    },
  })
  .post('/api/v1/livechat/room.resumeOnHold', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatRoomResumeOnHoldHeaders,
    body: ApiModel.postApiV1LivechatRoomResumeOnHoldBody,
    response: {
      200: ApiModel.postApiV1LivechatRoomResumeOnHoldResponse200,
      400: ApiModel.postApiV1LivechatRoomResumeOnHoldResponse400,
      401: ApiModel.postApiV1LivechatRoomResumeOnHoldResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Resume Room On-Hold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to resume a room that was on-hold. Permission required: `view-l-room`',
      operationId: 'post-api-v1-livechat-room.resumeOnHold',
    },
  })
  .get('/api/v1/livechat/rooms/filters', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatRoomsFiltersHeaders,
    response: {
      200: ApiModel.getApiV1LivechatRoomsFiltersResponse200,
      401: ApiModel.getApiV1LivechatRoomsFiltersResponse401,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'View Omnichannel Room Sources',
      description:
        'Use this endpoint to view the sources of the Omnichannel rooms, for example, an app or the Livechat widget. Permission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-rooms-filters',
    },
  })
  .post('/api/v1/livechat/visitor/department.transfer', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatVisitorDepartmentTransferBody,
    response: {
      200: ApiModel.postApiV1LivechatVisitorDepartmentTransferResponse200,
      400: ApiModel.postApiV1LivechatVisitorDepartmentTransferResponse400,
    },
    detail: {
      tags: ['Omnichannel Rooms'],
      summary: 'Visitor Transfer Room',
      description:
        'This endpoint can be used by visitors to transfer an ongoing chat to another department.',
      operationId: 'post-api-v1-livechat-visitor-department.transfer',
    },
  })
  .get('/api/v1/livechat/department', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatDepartmentQuery,
    headers: ApiModel.getApiV1LivechatDepartmentHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentResponse200,
      401: ApiModel.getApiV1LivechatDepartmentResponse401,
      403: ApiModel.getApiV1LivechatDepartmentResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get List of Departments',
      description:
        'Get a list of the departments.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|2.2.0             | Added support to pagination    |\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-department',
    },
  })
  .post('/api/v1/livechat/department', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatDepartmentHeaders,
    body: ApiModel.postApiV1LivechatDepartmentBody,
    response: {
      200: ApiModel.postApiV1LivechatDepartmentResponse200,
      400: ApiModel.postApiV1LivechatDepartmentResponse400,
      401: ApiModel.postApiV1LivechatDepartmentResponse401,
      403: ApiModel.postApiV1LivechatDepartmentResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Register New Department',
      description:
        'Permission required: `manage-livechat-departments`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0           | New fields for department updated |\n|0.42.0          | Added       |',
      operationId: 'post-api-v1-livechat-department',
    },
  })
  .get('/api/v1/livechat/department/:_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatDepartmentIdParams,
    query: ApiModel.getApiV1LivechatDepartmentIdQuery,
    headers: ApiModel.getApiV1LivechatDepartmentIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentIdResponse200,
      401: ApiModel.getApiV1LivechatDepartmentIdResponse401,
      403: ApiModel.getApiV1LivechatDepartmentIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Department Information',
      description:
        'Get information about a specific department using the department ID.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added `includeAgents` query parameter|\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-department-:_id',
    },
  })
  .put('/api/v1/livechat/department/:_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1LivechatDepartmentIdParams,
    headers: ApiModel.putApiV1LivechatDepartmentIdHeaders,
    body: ApiModel.putApiV1LivechatDepartmentIdBody,
    response: {
      200: ApiModel.putApiV1LivechatDepartmentIdResponse200,
      400: ApiModel.putApiV1LivechatDepartmentIdResponse400,
      401: ApiModel.putApiV1LivechatDepartmentIdResponse401,
      403: ApiModel.putApiV1LivechatDepartmentIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Update Department',
      description:
        'Update the details of a specific department.\nPermissions required:\n* `manage-livechat-departments`\n* To add agents: `add-livechat-department-agents`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'put-api-v1-livechat-department-_id',
    },
  })
  .delete('/api/v1/livechat/department/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatDepartmentIdParams,
    headers: ApiModel.deleteApiV1LivechatDepartmentIdHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatDepartmentIdResponse200,
      401: ApiModel.deleteApiV1LivechatDepartmentIdResponse401,
      403: ApiModel.deleteApiV1LivechatDepartmentIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Remove Department',
      description:
        'At least one of the following permissions is required:\n* `manage-livechat-departments`\n* `remove-livechat-department`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'delete-api-v1-livechat-department-_id',
    },
  })
  .get('/api/v1/livechat/department.autocomplete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatDepartmentAutocompleteQuery,
    headers: ApiModel.getApiV1LivechatDepartmentAutocompleteHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentAutocompleteResponse200,
      400: ApiModel.getApiV1LivechatDepartmentAutocompleteResponse400,
      401: ApiModel.getApiV1LivechatDepartmentAutocompleteResponse401,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Autocomplete Department',
      description:
        'Search for departments by name.\n\nAt least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
      operationId: 'get-api-v1-livechat-department.autocomplete',
    },
  })
  .get('/api/v1/livechat/department/:_id/agents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatDepartmentIdAgentsParams,
    query: ApiModel.getApiV1LivechatDepartmentIdAgentsQuery,
    headers: ApiModel.getApiV1LivechatDepartmentIdAgentsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentIdAgentsResponse200,
      401: ApiModel.getApiV1LivechatDepartmentIdAgentsResponse401,
      403: ApiModel.getApiV1LivechatDepartmentIdAgentsResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Agents of Department',
      description:
        'Get the agents of a specific department. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`',
      operationId: 'get-api-v1-livechat-department-:_id-agents',
    },
  })
  .post('/api/v1/livechat/department/:_id/agents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatDepartmentIdAgentsParams,
    headers: ApiModel.postApiV1LivechatDepartmentIdAgentsHeaders,
    body: ApiModel.postApiV1LivechatDepartmentIdAgentsBody,
    response: {
      200: ApiModel.postApiV1LivechatDepartmentIdAgentsResponse200,
      401: ApiModel.postApiV1LivechatDepartmentIdAgentsResponse401,
      403: ApiModel.postApiV1LivechatDepartmentIdAgentsResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Update Agents of Department',
      description:
        'Update the agents of a specific department. At least one of the following permissions is required:\n  * `add-livechat-department-agents`\n  * `manage-livechat-departments`',
      operationId: 'post-api-v1-livechat-department-_id-agents',
    },
  })
  .get('/api/v1/livechat/department.listByIds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatDepartmentListByIdsQuery,
    headers: ApiModel.getApiV1LivechatDepartmentListByIdsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentListByIdsResponse200,
      400: ApiModel.getApiV1LivechatDepartmentListByIdsResponse400,
      401: ApiModel.getApiV1LivechatDepartmentListByIdsResponse401,
      403: ApiModel.getApiV1LivechatDepartmentListByIdsResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Departments by ID',
      description:
        'Get a list of departments by department IDs. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |',
      operationId: 'get-api-v1-livechat-department.listByIds',
    },
  })
  .get('/api/v1/livechat/analytics/departments/amount-of-chats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Number of Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the number of chat rooms by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-amount-of-chats',
    },
  })
  .get('/api/v1/livechat/analytics/departments/average-service-time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns average service time (in seconds) for chats by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-average-service-time',
    },
  })
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse403,
      },
      detail: {
        tags: ['Omnichannel Departments'],
        summary: 'Get Average Chat Duration',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns the average chat duration of each department. Permission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-departments-average-chat-duration-time',
      },
    },
  )
  .get('/api/v1/livechat/analytics/departments/total-service-time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHeaders,
    response: {
      206: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse206,
      400: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Total Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time (in seconds) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-total-service-time',
    },
  })
  .get('/api/v1/livechat/analytics/departments/average-waiting-time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Average Waiting Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average visitor waiting time (in seconds) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-average-waiting-time',
    },
  })
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHeaders,
      response: {
        206: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse206,
        400: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse403,
      },
      detail: {
        tags: ['Omnichannel Departments'],
        summary: 'Get Total Transferred Chats',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of transferred chats by department. Permission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-departments-total-transferred-chats',
      },
    },
  )
  .get('/api/v1/livechat/analytics/departments/total-abandoned-chats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Total Abandoned Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of abandoned chats (rooms) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-total-abandoned-chats',
    },
  })
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse403,
      },
      detail: {
        tags: ['Omnichannel Departments'],
        summary: 'Get Percentage of Abandoned Chats',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the percentage of abandoned chats per department. Permission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-departments-percentage-abandoned-chats',
      },
    },
  )
  .get('/api/v1/livechat/departments/archived', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatDepartmentsArchivedHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentsArchivedResponse200,
      401: ApiModel.getApiV1LivechatDepartmentsArchivedResponse401,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Get Archived Departments',
      description:
        'Get the list of archived departments in the workspace. Any of the following permissions is required: \n * `view-livechat-departments`\n * `view-l-room`',
      operationId: 'get-api-v1-livechat-departments-archived',
    },
  })
  .post('/api/v1/livechat/department/:_id/archive', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatDepartmentArchiveIdParams,
    headers: ApiModel.postApiV1LivechatDepartmentArchiveIdHeaders,
    response: {
      200: ApiModel.postApiV1LivechatDepartmentArchiveIdResponse200,
      400: ApiModel.postApiV1LivechatDepartmentArchiveIdResponse400,
      401: ApiModel.postApiV1LivechatDepartmentArchiveIdResponse401,
      403: ApiModel.postApiV1LivechatDepartmentArchiveIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Archive a Department',
      description:
        "Use this endpoint to archive a department. If a department is no longer needed but you want to retain it for future use, you can archive it.\n\nArchiving a department also disables it and removes it from the list of departments. To view archived departments, use the <a href='https://developer.rocket.chat/apidocs/get-archived-departments' target='_blank'>Get Archived Departments</a> endpoint.\n\nPermission required: `manage-livechat-departments`",
      operationId: 'post-api-v1-livechat-department-archive-_id',
    },
  })
  .post('/api/v1/livechat/department/:_id/unarchive', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatDepartmentUnarchiveIdParams,
    headers: ApiModel.postApiV1LivechatDepartmentUnarchiveIdHeaders,
    response: {
      200: ApiModel.postApiV1LivechatDepartmentUnarchiveIdResponse200,
      400: ApiModel.postApiV1LivechatDepartmentUnarchiveIdResponse400,
      401: ApiModel.postApiV1LivechatDepartmentUnarchiveIdResponse401,
      403: ApiModel.postApiV1LivechatDepartmentUnarchiveIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Unarchive a Department',
      description:
        "Use this endpoint to unarchive a department. The department returns to the list of departments, but it stays disabled because archiving a department also disables it. To enable the department again, use the <a href='https://developer.rocket.chat/apidocs/update-department' target='_blank'>Update Department</a> endpoint and set `enabled` to `true`.\n\nPermission required: `manage-livechat-departments`",
      operationId: 'post-api-v1-livechat-department-unarchive-_id',
    },
  })
  .get('/api/v1/livechat/department/isDepartmentCreationAvailable', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatDepartmentIsDepartmentCreationAvailableHeaders,
    response: {
      200: ApiModel.getApiV1LivechatDepartmentIsDepartmentCreationAvailableResponse200,
      401: ApiModel.getApiV1LivechatDepartmentIsDepartmentCreationAvailableResponse401,
    },
    detail: {
      tags: ['Omnichannel Departments'],
      summary: 'Check Department Creation',
      description:
        'Use this endpoint to check whether departments can be created on the workspace. Workspaces on the Premium plans have no limit to the number of departments that can be created. On Community workspaces, only one department can be created.\n\nAny of the following permissions is required:\n * `view-livechat-departments`\n * `manage-livechat-departments`',
      operationId: 'get-api-v1-livechat-department-isDepartmentCreationAvailable',
    },
  })
  .post('/api/v1/livechat/custom-fields.save', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatCustomFieldsSaveHeaders,
    body: ApiModel.postApiV1LivechatCustomFieldsSaveBody,
    response: {
      200: ApiModel.postApiV1LivechatCustomFieldsSaveResponse200,
      401: ApiModel.postApiV1LivechatCustomFieldsSaveResponse401,
      403: ApiModel.postApiV1LivechatCustomFieldsSaveResponse403,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Create Omnichannel Custom Field',
      description:
        "Create a new Omnichannel custom field or update an existing custom field. You can refer to the <a href='https://docs.rocket.chat/docs/omnichannel-custom-fields' target='_blank'>Omnichannel Custom Fields</a> user guide for details.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |",
      operationId: 'post-api-v1-livechat-custom-fields.save',
    },
  })
  .post('/api/v1/livechat/custom.field', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatCustomFieldBody,
    response: {
      200: ApiModel.postApiV1LivechatCustomFieldResponse200,
      400: ApiModel.postApiV1LivechatCustomFieldResponse400,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Send Custom Field Value',
      description:
        'Send the value for a custom field.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
      operationId: 'post-api-v1-livechat-custom.field',
    },
  })
  .post('/api/v1/livechat/custom.fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatCustomFieldsBody,
    response: {
      200: ApiModel.postApiV1LivechatCustomFieldsResponse200,
      400: ApiModel.postApiV1LivechatCustomFieldsResponse400,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Send Array of Custom Field Values',
      description:
        'Send an array of values for different custom fields.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
      operationId: 'post-api-v1-livechat-custom.fields',
    },
  })
  .get('/api/v1/livechat/custom-fields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatCustomFieldsQuery,
    headers: ApiModel.getApiV1LivechatCustomFieldsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatCustomFieldsResponse200,
      401: ApiModel.getApiV1LivechatCustomFieldsResponse401,
      403: ApiModel.getApiV1LivechatCustomFieldsResponse403,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Get Omnichannel Custom Fields',
      description:
        'Get a list of the Omnichannel custom fields.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-custom-fields',
    },
  })
  .get('/api/v1/livechat/custom-fields/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatCustomFieldsIdParams,
    headers: ApiModel.getApiV1LivechatCustomFieldsIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatCustomFieldsIdResponse200,
      401: ApiModel.getApiV1LivechatCustomFieldsIdResponse401,
      403: ApiModel.getApiV1LivechatCustomFieldsIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Get Custom Field Information',
      description:
        'Get details about a specific custom field.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-custom-fields-_id',
    },
  })
  .post('/api/v1/livechat/custom-fields.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatCustomFieldsDeleteHeaders,
    body: ApiModel.postApiV1LivechatCustomFieldsDeleteBody,
    response: {
      200: ApiModel.postApiV1LivechatCustomFieldsDeleteResponse200,
      400: ApiModel.postApiV1LivechatCustomFieldsDeleteResponse400,
      401: ApiModel.postApiV1LivechatCustomFieldsDeleteResponse401,
      403: ApiModel.postApiV1LivechatCustomFieldsDeleteResponse403,
    },
    detail: {
      tags: ['Omnichannel Custom Fields'],
      summary: 'Delete Omnichannel Custom Field',
      description:
        'Delete an Omnichannel custom field entry. Permission required: `view-livechat-manager`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `View Omnichannel Manager` permission. By default, livechat managers and agents have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
      operationId: 'post-api-v1-livechat-custom-fields.delete',
    },
  })
  .post('/api/v1/livechat/page.visited', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatPageVisitedBody,
    response: {
      200: ApiModel.postApiV1LivechatPageVisitedResponse200,
      400: ApiModel.postApiV1LivechatPageVisitedResponse400,
    },
    detail: {
      tags: ['Livechat Page Visited'],
      summary: 'Send Visitor Navigation History',
      description: 'Retrieves the pages your visitor navigated on your website.',
      operationId: 'post-api-v1-livechat-page.visited',
    },
  })
  .post('/api/v1/livechat/transcript', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatTranscriptBody,
    response: {
      200: ApiModel.postApiV1LivechatTranscriptResponse200,
      400: ApiModel.postApiV1LivechatTranscriptResponse400,
    },
    detail: {
      tags: ['Omnichannel Transcript'],
      summary: 'Request Omnichannel Transcript',
      description:
        'The endpoint is used by visitors to request a transcript of their chat to be sent to their email once the conversation ends. The room must be closed before you can send a transcript.\n\nYou can also request transcripts for older conversations given that you know the older token and room ID.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
      operationId: 'post-api-v1-livechat-transcript',
    },
  })
  .post('/api/v1/livechat/transcript/:rid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatTranscriptRidParams,
    headers: ApiModel.postApiV1LivechatTranscriptRidHeaders,
    body: ApiModel.postApiV1LivechatTranscriptRidBody,
    response: {
      200: ApiModel.postApiV1LivechatTranscriptRidResponse200,
      400: ApiModel.postApiV1LivechatTranscriptRidResponse400,
      401: ApiModel.postApiV1LivechatTranscriptRidResponse401,
      403: ApiModel.postApiV1LivechatTranscriptRidResponse403,
    },
    detail: {
      tags: ['Omnichannel Transcript'],
      summary: 'Send Omnichannel Transcript',
      description:
        'This endpoint is used by agents and managers to schedule an email transcript to be sent once the chat is closed.\nPermission required: `send-omnichannel-chat-transcript`\nThe room must be opened.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
      operationId: 'post-api-v1-livechat-transcript-:rid',
    },
  })
  .delete('/api/v1/livechat/transcript/:rid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatTranscriptRidParams,
    headers: ApiModel.deleteApiV1LivechatTranscriptRidHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatTranscriptRidResponse200,
      401: ApiModel.deleteApiV1LivechatTranscriptRidResponse401,
      403: ApiModel.deleteApiV1LivechatTranscriptRidResponse403,
    },
    detail: {
      tags: ['Omnichannel Transcript'],
      summary: 'Delete Omnichannel Transcript',
      description:
        "This endpoint is used to cancel any transcript requests for an open room, meaning that the chat transcript won't be sent after the chat is closed. You can not use Send Omnichannel Transcript endpoint twice at a time. You must delete the previous request with this endpoint before requesting again.\nPermission required: `send-omnichannel-chat-transcript`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |",
      operationId: 'delete-api-v1-livechat-transcript-rid',
    },
  })
  .post('/api/v1/omnichannel/:rid/request-transcript', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1OmnichannelRidRequestTranscriptParams,
    headers: ApiModel.postApiV1OmnichannelRidRequestTranscriptHeaders,
    response: {
      200: ApiModel.postApiV1OmnichannelRidRequestTranscriptResponse200,
      401: ApiModel.postApiV1OmnichannelRidRequestTranscriptResponse401,
      403: ApiModel.postApiV1OmnichannelRidRequestTranscriptResponse403,
    },
    detail: {
      tags: ['Omnichannel Transcript'],
      summary: 'Request PDF Transcript',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n<a href="https://docs.rocket.chat/docs/omnichannel-conversations#conversation-transcript" target="_blank">Request a PDF transcript</a> for an Omnichannel conversation. The conversation must be closed before it can be exported.\n\nPermission required: `request-pdf-transcript`.\nOmnichannel <a href="https://docs.rocket.chat/docs/managers" target="_blank">managers</a> and <a href="https://docs.rocket.chat/docs/agents" target="_blank">agents</a> have this permission by default.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Added       |',
      operationId: 'post-api-v1-omnichannel-rid-request-transcript',
    },
  })
  .get('/api/v1/livechat/agents/:agentId/departments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatAgentsAgentIdDepartmentsParams,
    headers: ApiModel.getApiV1LivechatAgentsAgentIdDepartmentsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAgentsAgentIdDepartmentsResponse200,
      401: ApiModel.getApiV1LivechatAgentsAgentIdDepartmentsResponse401,
    },
    detail: {
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Departments',
      description:
        'Returns the departments associated with an agent.\nPermission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-agents-agentId-departments',
    },
  })
  .get('/api/v1/livechat/analytics/agents/average-service-time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse403,
    },
    detail: {
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average service time (in seconds) for each agent.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-agents-average-service-time',
    },
  })
  .get('/api/v1/livechat/analytics/agents/total-service-time', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse403,
    },
    detail: {
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Total Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time sorted by agent.\nPermission required: `view-livechat-manager`\n\n**Service time** means how long time the agent is online and available. It does not mean how long time the agent was busy answering chats.',
      operationId: 'get-api-v1-livechat-analytics-agents-total-service-time',
    },
  })
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse403,
      },
      detail: {
        tags: ['Omnichannel Agent Stats'],
        summary: 'Get History of Agents Available for Service',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturn the list of agents and their available time for the provided time frame.\nPermission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-agents-available-for-service-history',
      },
    },
  )
  .get('/api/v1/livechat/appearance', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatAppearanceHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAppearanceResponse200,
      401: ApiModel.getApiV1LivechatAppearanceResponse401,
      403: ApiModel.getApiV1LivechatAppearanceResponse403,
    },
    detail: {
      tags: ['Livechat Appearance'],
      summary: 'Get Livechat Appearance',
      description:
        'Get the settings about the widget appearance.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-appearance',
    },
  })
  .post('/api/v1/livechat/appearance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatAppearanceHeaders,
    body: ApiModel.postApiV1LivechatAppearanceBody,
    response: {
      200: ApiModel.postApiV1LivechatAppearanceResponse200,
      400: ApiModel.postApiV1LivechatAppearanceResponse400,
      401: ApiModel.postApiV1LivechatAppearanceResponse401,
      403: ApiModel.postApiV1LivechatAppearanceResponse403,
    },
    detail: {
      tags: ['Livechat Appearance'],
      summary: 'Set Livechat Appearance',
      description:
        'Update the <a href="https://docs.rocket.chat/docs/livechat-widget-appearance" target="_blank">livechat widget appearance</a> settings.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0           | Added       |',
      operationId: 'post-api-v1-livechat-appearance',
    },
  })
  .get('/api/v1/livechat/business-hours', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatBusinessHoursQuery,
    headers: ApiModel.getApiV1LivechatBusinessHoursHeaders,
    response: {
      200: ApiModel.getApiV1LivechatBusinessHoursResponse200,
      401: ApiModel.getApiV1LivechatBusinessHoursResponse401,
      403: ApiModel.getApiV1LivechatBusinessHoursResponse403,
    },
    detail: {
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Business Hours',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves all the <a href=\'https://docs.rocket.chat/docs/business-hours\' target=\'_blank\'>business hours</a> attached to a workspace.\nPermission required: `view-livechat-business-hours`',
      operationId: 'get-api-v1-livechat-business-hours',
    },
  })
  .get('/api/v1/livechat/business-hour', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatBusinessHourHeaders,
    response: {
      200: ApiModel.getApiV1LivechatBusinessHourResponse200,
      401: ApiModel.getApiV1LivechatBusinessHourResponse401,
      403: ApiModel.getApiV1LivechatBusinessHourResponse403,
    },
    detail: {
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Default Business Hour',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nFetches the default business hours of a workspace.\nPermission required: `view-livechat-business-hours`',
      operationId: 'get-api-v1-livechat-business-hour',
    },
  })
  .post('/api/v1/livechat/business-hours.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatBusinessHoursRemoveHeaders,
    body: ApiModel.postApiV1LivechatBusinessHoursRemoveBody,
    response: {
      200: ApiModel.postApiV1LivechatBusinessHoursRemoveResponse200,
      400: ApiModel.postApiV1LivechatBusinessHoursRemoveResponse400,
      401: ApiModel.postApiV1LivechatBusinessHoursRemoveResponse401,
    },
    detail: {
      tags: ['Omnichannel Business Hours'],
      summary: 'Remove Business Hour',
      description: 'Remove an Omnichannel business hour. ',
      operationId: 'post-api-v1-livechat-business-hours.remove',
    },
  })
  .post('/api/v1/livechat/business-hours.save', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatBusinessHoursSaveHeaders,
    body: ApiModel.postApiV1LivechatBusinessHoursSaveBody,
    response: {
      200: ApiModel.postApiV1LivechatBusinessHoursSaveResponse200,
      400: ApiModel.postApiV1LivechatBusinessHoursSaveResponse400,
      401: ApiModel.postApiV1LivechatBusinessHoursSaveResponse401,
    },
    detail: {
      tags: ['Omnichannel Business Hours'],
      summary: 'Create a Business Hour',
      description: 'Use this endpoint to create a new Omnichannel business hour.',
      operationId: 'post-api-v1-livechat-business-hours.save',
    },
  })
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse403,
      },
      detail: {
        tags: ['Omnichannel Dashboards'],
        summary: 'Get Conversation Metrics',
        description:
          'Retrieves metrics about all conversations.\nPermission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-dashboards-conversation-totalizers',
      },
    },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse403,
      },
      detail: {
        tags: ['Omnichannel Dashboards'],
        summary: 'Get Agent Service Time Metrics',
        description: 'Permission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-dashboards-agents-productivity-totalizers',
      },
    },
  )
  .get('/api/v1/livechat/analytics/dashboards/chats-totalizers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Metrics',
      description:
        'Retrieves information about the chats.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-chats-totalizers',
    },
  })
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse403,
      },
      detail: {
        tags: ['Omnichannel Dashboards'],
        summary: 'Get Chat Metrics by Time',
        description:
          'Retrieves the average time for Livechat conversations.\nPermission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-dashboards-productivity-totalizers',
      },
    },
  )
  .get('/api/v1/livechat/analytics/dashboards/charts/chats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chats Status',
      description:
        'Retrieves the status of chats for a specific time duration.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats',
    },
  })
  .get('/api/v1/livechat/analytics/dashboards/charts/chats-per-agent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Status of Agents',
      description:
        'Retrieves the status of chats per agent for a specific time duration.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats-per-agent',
    },
  })
  .get('/api/v1/livechat/analytics/dashboards/charts/agents-status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse200,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Status of Agents',
      description:
        'Retrieves the number of agents for each status.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-agents-status',
    },
  })
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse403,
      },
      detail: {
        tags: ['Omnichannel Dashboards'],
        summary: 'Get Chats Status for Departments',
        description:
          'Retrieves the status of chats for each department.\nPermission required: `view-livechat-manager`',
        operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats-per-department',
      },
    },
  )
  .get('/api/v1/livechat/analytics/dashboards/charts/timings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Times',
      description: 'Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-timings',
    },
  })
  .get('/api/v1/livechat/livechat/analytics/dashboards/charts-data', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQuery,
    headers: ApiModel.getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHeaders,
    response: {
      200: ApiModel.getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse200,
      401: ApiModel.getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse401,
      403: ApiModel.getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse403,
    },
    detail: {
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Analytics Chart Data',
      description:
        'View the Omnichannel analytics chart data by chart name within a specific duration. On the workspace UI, you can access this feature by going to `Manage` > `Omnichannel` > `Analytics`.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
      operationId: 'get-api-v1-livechat-livechat-analytics-dashboards-charts-data',
    },
  })
  .get('/api/v1/livechat/inquiries.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatInquiriesListQuery,
    headers: ApiModel.getApiV1LivechatInquiriesListHeaders,
    response: {
      200: ApiModel.getApiV1LivechatInquiriesListResponse200,
      401: ApiModel.getApiV1LivechatInquiriesListResponse401,
      403: ApiModel.getApiV1LivechatInquiriesListResponse403,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiries List',
      description:
        "Lists all open inquiries. An incoming chat that has not yet been taken by the agent is called an inquiry. After it's been taken by the agent it is referred to as room.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |",
      operationId: 'get-api-v1-livechat-inquiries.list',
    },
  })
  .post('/api/v1/livechat/inquiries.take', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatInquiriesTakeHeaders,
    body: ApiModel.postApiV1LivechatInquiriesTakeBody,
    response: {
      200: ApiModel.postApiV1LivechatInquiriesTakeResponse200,
      400: ApiModel.postApiV1LivechatInquiriesTakeResponse400,
      401: ApiModel.postApiV1LivechatInquiriesTakeResponse401,
      403: ApiModel.postApiV1LivechatInquiriesTakeResponse403,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'Take Inquiry',
      description:
        'Join an open inquiry.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |',
      operationId: 'post-api-v1-livechat-inquiries.take',
    },
  })
  .get('/api/v1/livechat/inquiries.queuedForUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatInquiriesQueuedForUserQuery,
    headers: ApiModel.getApiV1LivechatInquiriesQueuedForUserHeaders,
    response: {
      200: ApiModel.getApiV1LivechatInquiriesQueuedForUserResponse200,
      401: ApiModel.getApiV1LivechatInquiriesQueuedForUserResponse401,
      403: ApiModel.getApiV1LivechatInquiriesQueuedForUserResponse403,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'List Queued User Inquiries',
      description:
        'Permission required: `view-l-room`\nThe `livechat/inquiries.queued` endpoint has been removed from 7.0. Use this endpoint instead.',
      operationId: 'get-api-v1-livechat-inquiries.queuedForUser',
    },
  })
  .get('/api/v1/livechat/inquiries.getOne', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatInquiriesGetOneQuery,
    headers: ApiModel.getApiV1LivechatInquiriesGetOneHeaders,
    response: {
      200: ApiModel.getApiV1LivechatInquiriesGetOneResponse200,
      400: ApiModel.getApiV1LivechatInquiriesGetOneResponse400,
      401: ApiModel.getApiV1LivechatInquiriesGetOneResponse401,
      403: ApiModel.getApiV1LivechatInquiriesGetOneResponse403,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiry by Room',
      description:
        'Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-livechat-inquiries.getOne',
    },
  })
  .put('/api/v1/livechat/inquiry.setSLA', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.putApiV1LivechatInquirySetSLAHeaders,
    body: ApiModel.putApiV1LivechatInquirySetSLABody,
    response: {
      200: ApiModel.putApiV1LivechatInquirySetSLAResponse200,
      400: ApiModel.putApiV1LivechatInquirySetSLAResponse400,
      401: ApiModel.putApiV1LivechatInquirySetSLAResponse401,
      403: ApiModel.putApiV1LivechatInquirySetSLAResponse403,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'Set SLA Policy to Inquiry',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nSet <a href="https://docs.rocket.chat/docs/sla-policies" target="_blank">SLA policy</a> to an inquiry. You can only set the policy for an inquiry that has not been taken by an agent.\n\nAt least one of the following permissions is required:\n* `view-l-room`\n* `manage-livechat-sla`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 5.0.0  | Added         |',
      operationId: 'put-api-v1-livechat-inquiry.setSLA',
    },
  })
  .post('/api/v1/livechat/inquiries.returnAsInquiry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatInquiriesReturnAsInquiryHeaders,
    body: ApiModel.postApiV1LivechatInquiriesReturnAsInquiryBody,
    response: {
      200: ApiModel.postApiV1LivechatInquiriesReturnAsInquiryResponse200,
      400: ApiModel.postApiV1LivechatInquiriesReturnAsInquiryResponse400,
      401: ApiModel.postApiV1LivechatInquiriesReturnAsInquiryResponse401,
    },
    detail: {
      tags: ['Omnichannel Inquiries'],
      summary: 'Move Chat to Inquiry',
      description:
        'This endpoint is used to move an open chat to the queue. Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
      operationId: 'post-api-v1-livechat-inquiries.returnAsInquiry',
    },
  })
  .get('/api/v1/livechat/integrations.settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatIntegrationsSettingsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatIntegrationsSettingsResponse200,
      401: ApiModel.getApiV1LivechatIntegrationsSettingsResponse401,
      403: ApiModel.getApiV1LivechatIntegrationsSettingsResponse403,
    },
    detail: {
      tags: ['Livechat'],
      summary: 'Get Livechat Integrations',
      description:
        'Retrieves a list of integration settings.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-integrations.settings',
    },
  })
  .get('/api/v1/livechat/queue', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatQueueQuery,
    headers: ApiModel.getApiV1LivechatQueueHeaders,
    response: {
      200: ApiModel.getApiV1LivechatQueueResponse200,
      401: ApiModel.getApiV1LivechatQueueResponse401,
      403: ApiModel.getApiV1LivechatQueueResponse403,
    },
    detail: {
      tags: ['Livechat'],
      summary: 'Get Livechat Queue',
      description:
        'Permission required: `view-l-room`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-queue',
    },
  })
  .post('/api/v1/livechat/sms-incoming/:service', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatSmsIncomingServiceParams,
    body: ApiModel.postApiV1LivechatSmsIncomingServiceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Livechat'],
      summary: 'Livechat SMS Incoming (Twilio)',
      description:
        'Receive SMS.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added      |',
      operationId: 'post-api-v1-livechat-sms-incoming-service',
    },
  })
  .get('/api/v1/livechat/config/routing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatConfigRoutingHeaders,
    response: {
      200: ApiModel.getApiV1LivechatConfigRoutingResponse200,
      401: ApiModel.getApiV1LivechatConfigRoutingResponse401,
    },
    detail: {
      tags: ['Livechat'],
      summary: 'Get Livechat Routing Configuration',
      description:
        'This endpoint returns the livechat routing configuration. It is called automatically when logging into the application to make the Omnichannel/livechat features available in the client.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |\n           ',
      operationId: 'get-api-v1-livechat-config-routing',
    },
  })
  .get('/api/v1/livechat/triggers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatTriggersQuery,
    headers: ApiModel.getApiV1LivechatTriggersHeaders,
    response: {
      200: ApiModel.getApiV1LivechatTriggersResponse200,
      401: ApiModel.getApiV1LivechatTriggersResponse401,
      403: ApiModel.getApiV1LivechatTriggersResponse403,
    },
    detail: {
      tags: ['Livechat Triggers'],
      summary: 'Get List of Livechat Triggers',
      description:
        'Permission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-triggers',
    },
  })
  .post('/api/v1/livechat/triggers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatTriggersHeaders,
    body: ApiModel.postApiV1LivechatTriggersBody,
    response: {
      200: ApiModel.postApiV1LivechatTriggersResponse200,
      400: ApiModel.postApiV1LivechatTriggersResponse400,
      401: ApiModel.postApiV1LivechatTriggersResponse401,
      403: ApiModel.postApiV1LivechatTriggersResponse403,
    },
    detail: {
      tags: ['Livechat Triggers'],
      summary: 'Create or Update Livechat Triggers',
      description:
        'Permission required: `view-livechat-manager`\n\nSee the <a href="https://docs.rocket.chat/docs/livechat-triggers" target="_blank">Livechat Triggers</a> guide for more information.',
      operationId: 'post-api-v1-livechat-triggers',
    },
  })
  .get('/api/v1/livechat/triggers/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatTriggersIdParams,
    headers: ApiModel.getApiV1LivechatTriggersIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatTriggersIdResponse200,
      401: ApiModel.getApiV1LivechatTriggersIdResponse401,
      403: ApiModel.getApiV1LivechatTriggersIdResponse403,
    },
    detail: {
      tags: ['Livechat Triggers'],
      summary: 'Get Livechat Trigger',
      description:
        'Get the details about a specific trigger.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-triggers-_id',
    },
  })
  .delete('/api/v1/livechat/triggers/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatTriggersIdParams,
    headers: ApiModel.deleteApiV1LivechatTriggersIdHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatTriggersIdResponse200,
      401: ApiModel.deleteApiV1LivechatTriggersIdResponse401,
      403: ApiModel.deleteApiV1LivechatTriggersIdResponse403,
    },
    detail: {
      tags: ['Livechat Triggers'],
      summary: 'Delete a trigger',
      description: 'Permission required: `view-livechat-manager`',
      operationId: 'delete-api-v1-livechat-triggers-_id',
    },
  })
  .post('/api/v1/livechat/triggers/external-service/test', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatTriggersExternalServiceTestHeaders,
    body: ApiModel.postApiV1LivechatTriggersExternalServiceTestBody,
    response: {
      200: ApiModel.postApiV1LivechatTriggersExternalServiceTestResponse200,
      400: ApiModel.postApiV1LivechatTriggersExternalServiceTestResponse400,
      401: ApiModel.postApiV1LivechatTriggersExternalServiceTestResponse401,
    },
    detail: {
      tags: ['Livechat Triggers'],
      summary: 'Test Trigger with External Service',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTest your Livechat trigger setup with external service using this endpoint. Make sure that you have created the <a href=\'https://docs.rocket.chat/docs/livechat-triggers\' target=\'_blank\'>trigger</a>. Permission required: `view-livechat-manager`. Rate limit applies: 15 requests per 60000 milliseconds.',
      operationId: 'post-api-v1-livechat-triggers-external-service-test',
    },
  })
  .get('/api/v1/livechat/monitors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatMonitorsQuery,
    headers: ApiModel.getApiV1LivechatMonitorsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatMonitorsResponse200,
      401: ApiModel.getApiV1LivechatMonitorsResponse401,
      403: ApiModel.getApiV1LivechatMonitorsResponse403,
    },
    detail: {
      tags: ['Omnichannel Monitors'],
      summary: 'Get List of Monitors',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves a list of <a href=\'https://docs.rocket.chat/docs/monitors\' target=\'_blank\'>monitors</a>.\nPermission required: `manage-livechat-monitors`',
      operationId: 'get-api-v1-livechat-monitors',
    },
  })
  .get('/api/v1/livechat/monitors/:username', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatMonitorsUsernameParams,
    headers: ApiModel.getApiV1LivechatMonitorsUsernameHeaders,
    response: {
      200: ApiModel.getApiV1LivechatMonitorsUsernameResponse200,
      401: ApiModel.getApiV1LivechatMonitorsUsernameResponse401,
      403: ApiModel.getApiV1LivechatMonitorsUsernameResponse403,
    },
    detail: {
      tags: ['Omnichannel Monitors'],
      summary: 'Get a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific monitor.\nPermission required: `manage-livechat-monitors`',
      operationId: 'get-api-v1-livechat-monitors-username',
    },
  })
  .post('/api/v1/livechat/monitors.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatMonitorsDeleteHeaders,
    body: ApiModel.postApiV1LivechatMonitorsDeleteBody,
    response: {
      200: ApiModel.postApiV1LivechatMonitorsDeleteResponse200,
      400: ApiModel.postApiV1LivechatMonitorsDeleteResponse400,
      401: ApiModel.postApiV1LivechatMonitorsDeleteResponse401,
    },
    detail: {
      tags: ['Omnichannel Monitors'],
      summary: 'Delete a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nDelete an Omnichannel monitor. Permission required: `manage-livechat-monitors`',
      operationId: 'post-api-v1-livechat-monitors.delete',
    },
  })
  .post('/api/v1/livechat/monitors.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatMonitorsCreateHeaders,
    body: ApiModel.postApiV1LivechatMonitorsCreateBody,
    response: {
      200: ApiModel.postApiV1LivechatMonitorsCreateResponse200,
      400: ApiModel.postApiV1LivechatMonitorsCreateResponse400,
      401: ApiModel.postApiV1LivechatMonitorsCreateResponse401,
    },
    detail: {
      tags: ['Omnichannel Monitors'],
      summary: 'Create a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAdd a user as monitor. Permission required: `manage-livechat-monitors`',
      operationId: 'post-api-v1-livechat-monitors.create',
    },
  })
  .get('/api/v1/livechat/priorities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatPrioritiesQuery,
    headers: ApiModel.getApiV1LivechatPrioritiesHeaders,
    response: {
      200: ApiModel.getApiV1LivechatPrioritiesResponse200,
      401: ApiModel.getApiV1LivechatPrioritiesResponse401,
      403: ApiModel.getApiV1LivechatPrioritiesResponse403,
    },
    detail: {
      tags: ['Omnichannel Priorities'],
      summary: 'Get List of Priorities',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of existing <a href=\'https://docs.rocket.chat/docs/priorities\' target=\'_blank\'>priorities</a>. At least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'get-api-v1-livechat-priorities',
    },
  })
  .get('/api/v1/livechat/priorities/:priorityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatPrioritiesPriorityIdParams,
    headers: ApiModel.getApiV1LivechatPrioritiesPriorityIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatPrioritiesPriorityIdResponse200,
      401: ApiModel.getApiV1LivechatPrioritiesPriorityIdResponse401,
      403: ApiModel.getApiV1LivechatPrioritiesPriorityIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Priorities'],
      summary: 'Get a Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific priority.\nAt least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'get-api-v1-livechat-priorities-priorityId',
    },
  })
  .put('/api/v1/livechat/priorities/:priorityId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1LivechatPrioritiesPriorityIdParams,
    headers: ApiModel.putApiV1LivechatPrioritiesPriorityIdHeaders,
    body: ApiModel.putApiV1LivechatPrioritiesPriorityIdBody,
    response: {
      200: ApiModel.putApiV1LivechatPrioritiesPriorityIdResponse200,
      400: ApiModel.putApiV1LivechatPrioritiesPriorityIdResponse400,
      401: ApiModel.putApiV1LivechatPrioritiesPriorityIdResponse401,
      403: ApiModel.putApiV1LivechatPrioritiesPriorityIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Priorities'],
      summary: 'Update Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUpdate an existing priority.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'put-api-v1-livechat-priorities-priorityId',
    },
  })
  .get('/api/v1/livechat/priorities.reset', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LivechatPrioritiesResetHeaders,
    response: {
      200: ApiModel.getApiV1LivechatPrioritiesResetResponse200,
      401: ApiModel.getApiV1LivechatPrioritiesResetResponse401,
    },
    detail: {
      tags: ['Omnichannel Priorities'],
      summary: 'Check Priority Reset',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to check whether or not you can reset the priorities or not. You cannot reset priorities if the values are already in the default state. Once you edit the priorities, you get the option to reset them. Permission required: `manage-livechat-priorities`',
      operationId: 'get-api-v1-livechat-priorities.reset',
    },
  })
  .post('/api/v1/livechat/priorities.reset', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postLivechatPrioritiesResetHeaders,
    response: {
      200: ApiModel.postLivechatPrioritiesResetResponse200,
      401: ApiModel.postLivechatPrioritiesResetResponse401,
      403: ApiModel.postLivechatPrioritiesResetResponse403,
    },
    detail: {
      tags: ['Omnichannel Priorities'],
      summary: 'Reset Priorities',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint resets all priorities back to default.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'post-livechat-priorities.reset',
    },
  })
  .get('/api/v1/livechat/tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatTagsQuery,
    headers: ApiModel.getApiV1LivechatTagsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatTagsResponse200,
      401: ApiModel.getApiV1LivechatTagsResponse401,
      403: ApiModel.getApiV1LivechatTagsResponse403,
    },
    detail: {
      tags: ['Omnichannel Tags'],
      summary: 'Get List of Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of <a href=\'https://docs.rocket.chat/docs/tags\' target=\'_blank\'>tags</a>. Here are some important details to note when retrieving tags:\n- By default, only tags not linked to any department are returned.\n- To retrieve all tags in the workspace, set the `viewAll` parameter to `true`.\n- If a `department` is specified, the response includes both the tags associated with that department and those not linked to any department.\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
      operationId: 'get-api-v1-livechat-tags',
    },
  })
  .get('/api/v1/livechat/tags/:tagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatTagsTagIdParams,
    headers: ApiModel.getApiV1LivechatTagsTagIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatTagsTagIdResponse200,
      401: ApiModel.getApiV1LivechatTagsTagIdResponse401,
      403: ApiModel.getApiV1LivechatTagsTagIdResponse403,
      404: ApiModel.getApiV1LivechatTagsTagIdResponse404,
    },
    detail: {
      tags: ['Omnichannel Tags'],
      summary: 'Get a Tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
      operationId: 'get-api-v1-livechat-tags-tagId',
    },
  })
  .post('/api/v1/livechat/tags.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatTagsDeleteHeaders,
    body: ApiModel.postApiV1LivechatTagsDeleteBody,
    response: {
      200: ApiModel.postApiV1LivechatTagsDeleteResponse200,
      400: ApiModel.postApiV1LivechatTagsDeleteResponse400,
      401: ApiModel.postApiV1LivechatTagsDeleteResponse401,
    },
    detail: {
      tags: ['Omnichannel Tags'],
      summary: 'Delete a tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint is used to delete an Omnichannel tag from the workspace. Permission required: `manage-livechat-tags`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|7.12.0         | Added       |',
      operationId: 'post-api-v1-livechat-tags.delete',
    },
  })
  .post('/api/v1/livechat/tags.save', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatTagsSaveHeaders,
    body: ApiModel.postApiV1LivechatTagsSaveBody,
    response: {
      200: ApiModel.postApiV1LivechatTagsSaveResponse200,
      400: ApiModel.postApiV1LivechatTagsSaveResponse400,
      401: ApiModel.postApiV1LivechatTagsSaveResponse401,
    },
    detail: {
      tags: ['Omnichannel Tags'],
      summary: 'Create a Tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to create an Omnichannel tag. Permission required: `manage-livechat-tags`',
      operationId: 'post-api-v1-livechat-tags.save',
    },
  })
  .get('/api/v1/livechat/units', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatUnitsQuery,
    headers: ApiModel.getApiV1LivechatUnitsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUnitsResponse200,
      401: ApiModel.getApiV1LivechatUnitsResponse401,
      403: ApiModel.getApiV1LivechatUnitsResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Get List of Units',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
      operationId: 'get-api-v1-livechat-units',
    },
  })
  .post('/api/v1/livechat/units', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatUnitsHeaders,
    body: ApiModel.postApiV1LivechatUnitsBody,
    response: {
      200: ApiModel.postApiV1LivechatUnitsResponse200,
      400: ApiModel.postApiV1LivechatUnitsResponse400,
      401: ApiModel.postApiV1LivechatUnitsResponse401,
      403: ApiModel.postApiV1LivechatUnitsResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Create Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nCreate a <a href=\'https://docs.rocket.chat/docs/units\' target=\'_blank\'>unit</a> to group departments. Permission required: `manage-livechat-units`\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level and `unitData` fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
      operationId: 'post-api-v1-livechat-units',
    },
  })
  .get('/api/v1/livechat/units/:unitId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUnitsUnitIdParams,
    headers: ApiModel.getApiV1LivechatUnitsUnitIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUnitsUnitIdResponse200,
      401: ApiModel.getApiV1LivechatUnitsUnitIdResponse401,
      403: ApiModel.getApiV1LivechatUnitsUnitIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Get a Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific unit.\n\nPermission required: `manage-livechat-units`',
      operationId: 'get-api-v1-livechat-units-unitId',
    },
  })
  .post('/api/v1/livechat/units/:unitId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1LivechatUnitsIdParams,
    headers: ApiModel.postApiV1LivechatUnitsIdHeaders,
    body: ApiModel.postApiV1LivechatUnitsIdBody,
    response: {
      200: ApiModel.postApiV1LivechatUnitsIdResponse200,
      400: ApiModel.postApiV1LivechatUnitsIdResponse400,
      401: ApiModel.postApiV1LivechatUnitsIdResponse401,
      403: ApiModel.postApiV1LivechatUnitsIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Update Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level body fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
      operationId: 'post-api-v1-livechat-units-id',
    },
  })
  .delete('/api/v1/livechat/units/:unitId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatUnitsIdParams,
    headers: ApiModel.deleteApiV1LivechatUnitsIdHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatUnitsIdResponse200,
      401: ApiModel.deleteApiV1LivechatUnitsIdResponse401,
      403: ApiModel.deleteApiV1LivechatUnitsIdResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Delete a Unit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|4.2.0         | Added       |',
      operationId: 'delete-api-v1-livechat-units-id',
    },
  })
  .get('/api/v1/livechat/units/:unitId/monitors', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUnitsUnitIdMonitorsParams,
    headers: ApiModel.getApiV1LivechatUnitsUnitIdMonitorsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUnitsUnitIdMonitorsResponse200,
      401: ApiModel.getApiV1LivechatUnitsUnitIdMonitorsResponse401,
      403: ApiModel.getApiV1LivechatUnitsUnitIdMonitorsResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Get List of Unit Monitors',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet the list of monitors associated with a specific unit.\n\nPermission required: `manage-livechat-units`',
      operationId: 'get-api-v1-livechat-units-unitId-monitors',
    },
  })
  .get('/api/v1/livechat/units/:unitId/departments/available', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableParams,
    query: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableQuery,
    headers: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse200,
      401: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse401,
      403: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Get Available Departments by Unit Id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
      operationId: 'get-api-v1-livechat-units-unitId-departments-available',
    },
  })
  .get('/api/v1/livechat/units/:unitId/departments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsParams,
    query: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsQuery,
    headers: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsResponse200,
      401: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsResponse401,
      403: ApiModel.getApiV1LivechatUnitsUnitIdDepartmentsResponse403,
    },
    detail: {
      tags: ['Omnichannel Units'],
      summary: 'Get Departments by Unit ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
      operationId: 'get-api-v1-livechat-units-unitId-departments',
    },
  })
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse403,
      },
      detail: {
        tags: ['Reports'],
        summary: 'Get Conversations by Status',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their status: **Open**, **Queued**, **On Hold**, or **Closed**.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
        operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-status',
      },
    },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse401,
        403: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse403,
      },
      detail: {
        tags: ['Reports'],
        summary: 'Get Conversations by Departments',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their departments.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
        operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-department',
      },
    },
  )
  .get('/api/v1/livechat/analytics/dashboards/conversations-by-tags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse403,
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get Conversations by Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their tags.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-tags',
    },
  })
  .get('/api/v1/livechat/analytics/dashboards/conversations-by-agent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentQuery,
    headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentHeaders,
    response: {
      200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse200,
      400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse400,
      401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse401,
      403: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse403,
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get Conversation by Agents',
      description:
        '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on the agents in your workspace.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-agent',
    },
  })
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsBySourceQuery,
      headers: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsBySourceHeaders,
      response: {
        200: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse200,
        400: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse400,
        401: ApiModel.getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse401,
      },
      detail: {
        tags: ['Reports'],
        summary: 'Get Conversations By Source',
        description:
          '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to view the list of sources of Omnichannel conversation during the specified time range. Permission required: `view-livechat-reports`\'',
        operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-source',
      },
    },
  )
  .get('/api/v1/livechat/sla', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatSlaQuery,
    headers: ApiModel.getApiV1LivechatSlaHeaders,
    response: {
      200: ApiModel.getApiV1LivechatSlaResponse200,
      401: ApiModel.getApiV1LivechatSlaResponse401,
      403: ApiModel.getApiV1LivechatSlaResponse403,
    },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Get List of SLA Policies',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'get-api-v1-livechat-sla',
    },
  })
  .post('/api/v1/livechat/sla', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatSlaHeaders,
    body: ApiModel.postApiV1LivechatSlaBody,
    response: {
      200: ApiModel.postApiV1LivechatSlaResponse200,
      400: ApiModel.postApiV1LivechatSlaResponse400,
      401: ApiModel.postApiV1LivechatSlaResponse401,
      403: ApiModel.postApiV1LivechatSlaResponse403,
    },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Create SLA Policy',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'post-api-v1-livechat-sla',
    },
  })
  .get('/api/v1/livechat/sla/:slaId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatSlaSlaIdParams,
    headers: ApiModel.getApiV1LivechatSlaSlaIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatSlaSlaIdResponse200,
      401: ApiModel.getApiV1LivechatSlaSlaIdResponse401,
      403: ApiModel.getApiV1LivechatSlaSlaIdResponse403,
    },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Get an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific SLA policy.\n\nAt least one of the following permissions is required:\n  * `manage-livechat-sla`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'get-api-v1-livechat-sla-slaId',
    },
  })
  .put('/api/v1/livechat/sla/:slaId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1LivechatSlaSlaIdParams,
    headers: ApiModel.putApiV1LivechatSlaSlaIdHeaders,
    response: {
      200: ApiModel.putApiV1LivechatSlaSlaIdResponse200,
      400: ApiModel.putApiV1LivechatSlaSlaIdResponse400,
      401: ApiModel.putApiV1LivechatSlaSlaIdResponse401,
      403: ApiModel.putApiV1LivechatSlaSlaIdResponse403,
    },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Update an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nUpdate an existing SLA policy.\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'put-api-v1-livechat-sla-slaId',
    },
  })
  .delete('/api/v1/livechat/sla/:slaId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatSlaSlaIdParams,
    headers: ApiModel.deleteApiV1LivechatSlaSlaIdHeaders,
    response: {
      200: ApiModel.deleteApiV1LivechatSlaSlaIdResponse200,
      401: ApiModel.deleteApiV1LivechatSlaSlaIdResponse401,
      403: ApiModel.deleteApiV1LivechatSlaSlaIdResponse403,
    },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Delete an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'delete-api-v1-livechat-sla-slaId',
    },
  })
  .post('/api/v1/livechat/visitor', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatVisitorBody,
    response: {
      200: ApiModel.postApiV1LivechatVisitorResponse200,
      400: ApiModel.postApiV1LivechatVisitorResponse400,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Register Livechat Visitor',
      description:
        "Register a visitor's information before creating a new Omnichannel room. You can set basic information such as name, phone, custom fields, and the initial department.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app. This field cannot be set through this endpoint's request body.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
      operationId: 'post-api-v1-livechat-visitor',
    },
  })
  .get('/api/v1/livechat/visitor/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatVisitorTokenParams,
    response: { 200: ApiModel.getApiV1LivechatVisitorTokenResponse200 },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Get Visitor Information',
      description:
        'Get the details of a specific visitor.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added `externalIds` field to the visitor response. |',
      operationId: 'get-api-v1-livechat-visitor-token',
    },
  })
  .delete('/api/v1/livechat/visitor/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatVisitorTokenParams,
    response: { 200: ApiModel.deleteApiV1LivechatVisitorTokenResponse200 },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Delete Visitor',
      operationId: 'delete-api-v1-livechat-visitor-token',
    },
  })
  .get('/api/v1/livechat/visitors.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatVisitorInfoQuery,
    headers: ApiModel.getApiV1LivechatVisitorInfoHeaders,
    response: {
      200: ApiModel.getApiV1LivechatVisitorInfoResponse200,
      400: ApiModel.getApiV1LivechatVisitorInfoResponse400,
      401: ApiModel.getApiV1LivechatVisitorInfoResponse401,
      403: ApiModel.getApiV1LivechatVisitorInfoResponse403,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Get Visitor Information by ID',
      description:
        "Retrieve information for a Livechat visitor by ID.\n\nPermission required: `view-l-room`\n\nThe response does not include the visitor `token`. To obtain a token, register or update the visitor using <a href='https://developer.rocket.chat/apidocs/register-a-new-livechat-visitor' target='_blank'>Register a New Livechat Visitor</a>, which returns the token in the response.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app (e.g. WhatsApp BSUID). This field cannot be set through REST registration endpoints.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | The `token` field is no longer returned in the response. Retrieve the token from the visitor registration endpoint instead. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
      operationId: 'get-api-v1-livechat-visitor.info',
    },
  })
  .get('/api/v1/livechat/visitor/:token/room', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatVisitorTokenRoomParams,
    headers: ApiModel.getApiV1LivechatVisitorTokenRoomHeaders,
    response: {
      200: ApiModel.getApiV1LivechatVisitorTokenRoomResponse200,
      401: ApiModel.getApiV1LivechatVisitorTokenRoomResponse401,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Get Open Conversation of a Visitor',
      description: 'Retrieve open conversations associated with a particular visitor.',
      operationId: 'get-api-v1-livechat-visitor-token-room',
    },
  })
  .get('/api/v1/livechat/visitors.search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatVisitorsSearchQuery,
    headers: ApiModel.getApiV1LivechatVisitorsSearchHeaders,
    response: {
      200: ApiModel.getApiV1LivechatVisitorsSearchResponse200,
      400: ApiModel.getApiV1LivechatVisitorsSearchResponse400,
      401: ApiModel.getApiV1LivechatVisitorsSearchResponse401,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Search Visitors by Term',
      description: 'Search Livechat visitors using a specific term.',
      operationId: 'get-api-v1-livechat-visitors-search',
    },
  })
  .get('/api/v1/livechat/visitors.pagesVisited/:roomId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatVisitorsPagesVisitedRoomIdParams,
    headers: ApiModel.getApiV1LivechatVisitorsPagesVisitedRoomIdHeaders,
    response: {
      200: ApiModel.getApiV1LivechatVisitorsPagesVisitedRoomIdResponse200,
      401: ApiModel.getApiV1LivechatVisitorsPagesVisitedRoomIdResponse401,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Get Pages Visited by Livechat Visitor',
      operationId: 'get-api-v1-livechat-visitors.pagesVisited-roomId',
    },
  })
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdParams,
      query: ApiModel.getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQuery,
      headers: ApiModel.getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHeaders,
      response: {
        200: ApiModel.getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdResponse200,
        401: ApiModel.getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdResponse401,
      },
      detail: {
        tags: ['Omnichannel Visitors'],
        summary: 'Get Livechat Visitor Chat History',
        description:
          'Get the chat history of a Livechat visitor. The response does not include the visitor `token` in the `v` and `lastMessage` objects.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `lastMessage`. |',
        operationId: 'get-api-v1-livechat-visitors.chatHistory-room-roomId-visitor-visitorId',
      },
    },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdParams,
      query: ApiModel.getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQuery,
      headers: ApiModel.getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHeaders,
      response: {
        200: ApiModel.getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdResponse200,
        401: ApiModel.getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdResponse401,
      },
      detail: {
        tags: ['Omnichannel Visitors'],
        summary: 'Search Visitor Chat',
        description:
          'Get the Livechat chats for a visitor. Set `closedChatsOnly` to `true` to return closed chats, and `servedChatsOnly` to `true` to return chats joined by an agent.\n\nThe response omits the visitor `token` from `v` and from `closingMessage`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `closingMessage`. |',
        operationId: 'get-api-v1-livechat-visitors.searchChats-room-roomId-visitor-visitorId',
      },
    },
  )
  .get('/api/v1/livechat/visitors.autocomplete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1LivechatVisitorsAutocompleteQuery,
    headers: ApiModel.getApiV1LivechatVisitorsAutocompleteHeaders,
    response: {
      200: ApiModel.getApiV1LivechatVisitorsAutocompleteResponse200,
      400: ApiModel.getApiV1LivechatVisitorsAutocompleteResponse400,
      401: ApiModel.getApiV1LivechatVisitorsAutocompleteResponse401,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: 'Autocomplete Visitors',
      description:
        'Search for visitors by name.\n\nPermission required: `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
      operationId: 'get-api-v1-livechat-visitors.autocomplete',
    },
  })
  .post('/api/v1/livechat/visitor.status', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatVisitorsStatusBody,
    response: {
      200: ApiModel.postApiV1LivechatVisitorsStatusResponse200,
      400: ApiModel.postApiV1LivechatVisitorsStatusResponse400,
    },
    detail: {
      tags: ['Omnichannel Visitors'],
      summary: "Set Visitor's Status",
      description:
        "Update an Omnichannel visitor's status in their conversations. The new status appears on all of the visitor's conversations, including conversations waiting in the queue. The status saved on the visitor's record doesn't change.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 0.74.0  | Added       |",
      operationId: 'post-api-v1-livechat-visitors.status',
    },
  })
  .get('/api/v1/canned-responses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CannedResponsesQuery,
    headers: ApiModel.getApiV1CannedResponsesHeaders,
    response: {
      200: ApiModel.getApiV1CannedResponsesResponse200,
      401: ApiModel.getApiV1CannedResponsesResponse401,
      403: ApiModel.getApiV1CannedResponsesResponse403,
    },
    detail: {
      tags: ['Canned Responses'],
      summary: 'List All Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace.\n\nPermissions required:\n- `view-canned-responses`\n- `view-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |\n|1.0.0            | Added       |',
      operationId: 'get-api-v1-canned-responses',
    },
  })
  .post('/api/v1/canned-responses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CannedResponsesHeaders,
    body: ApiModel.postApiV1CannedResponsesBody,
    response: {
      200: ApiModel.postApiV1CannedResponsesResponse200,
      400: ApiModel.postApiV1CannedResponsesResponse400,
      401: ApiModel.postApiV1CannedResponsesResponse401,
      403: ApiModel.postApiV1CannedResponsesResponse403,
    },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Create or Update a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTo create and update <a href=\'https://docs.rocket.chat/docs/canned-responses\' target=\'_blank\'>canned responses</a>, the following permissions are required:\n* `save-canned-responses`\n* `save-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
      operationId: 'post-api-v1-canned-responses',
    },
  })
  .get('/api/v1/canned-responses.get', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1CannedResponsesGetHeaders,
    response: {
      200: ApiModel.getApiV1CannedResponsesGetResponse200,
      401: ApiModel.getApiV1CannedResponsesGetResponse401,
      403: ApiModel.getApiV1CannedResponsesGetResponse403,
    },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Get User Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace that belong to the current user scope.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
      operationId: 'get-api-v1-canned-responses.get',
    },
  })
  .get('/api/v1/canned-responses/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1CannedResponsesIdParams,
    headers: ApiModel.getApiV1CannedResponsesIdHeaders,
    response: {
      200: ApiModel.getApiV1CannedResponsesIdResponse200,
      401: ApiModel.getApiV1CannedResponsesIdResponse401,
      403: ApiModel.getApiV1CannedResponsesIdResponse403,
    },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Get a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a specific canned response.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0            | Added       |',
      operationId: 'get-api-v1-canned-responses-_id',
    },
  })
  .delete('/api/v1/canned-responses/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1CannedResponsesIdParams,
    headers: ApiModel.deleteApiV1CannedResponsesIdHeaders,
    response: {
      200: ApiModel.deleteApiV1CannedResponsesIdResponse200,
      401: ApiModel.deleteApiV1CannedResponsesIdResponse401,
    },
    detail: {
      tags: ['Canned Responses'],
      summary: 'Delete a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to delete a canned response. Permission required: `remove-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
      operationId: 'delete-api-v1-canned-responses-_id',
    },
  })
  .post('/api/v1/livechat/message', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatMessageBody,
    response: {
      200: ApiModel.postApiV1LivechatMessageResponse200,
      400: ApiModel.postApiV1LivechatMessageResponse400,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Send New Livechat Message',
      description: 'Send a new message in a Livechat room.',
      operationId: 'post-api-v1-livechat-message',
    },
  })
  .post('/api/v1/livechat/messages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatMessagesHeaders,
    body: ApiModel.postApiV1LivechatMessagesBody,
    response: {
      200: ApiModel.postApiV1LivechatMessagesResponse200,
      400: ApiModel.postApiV1LivechatMessagesResponse400,
      401: ApiModel.postApiV1LivechatMessagesResponse401,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Send Array of Messages',
      description: 'Send an array of messsages in a Livechat room.',
      operationId: 'post-api-v1-livechat-messages',
    },
  })
  .get('/api/v1/livechat/message/:_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatMessageIdParams,
    query: ApiModel.getApiV1LivechatMessageIdQuery,
    response: {
      200: ApiModel.getApiV1LivechatMessageIdResponse200,
      400: ApiModel.getApiV1LivechatMessageIdResponse400,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Get a Livechat Message',
      description: 'Retrieve specific livechat message information.',
      operationId: 'get-api-v1-livechat-message-_id',
    },
  })
  .put('/api/v1/livechat/message/:_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1LivechatMessageIdParams,
    body: ApiModel.putApiV1LivechatMessageIdBody,
    response: { 200: ApiModel.putApiV1LivechatMessageIdResponse200 },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Update Livechat Message',
      description: 'Update a specific livechat message.',
      operationId: 'put-api-v1-livechat-message-_id',
    },
  })
  .delete('/api/v1/livechat/message/:_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1LivechatMessageIdParams,
    body: ApiModel.deleteApiV1LivechatMessageIdBody,
    response: {
      200: ApiModel.deleteApiV1LivechatMessageIdResponse200,
      400: ApiModel.deleteApiV1LivechatMessageIdResponse400,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Delete Livechat Message',
      description:
        'Remove a specific livechat message. You can only delete your messages if the **Allow Message Deleting** setting is enabled in the Rocket.Chat workspace.\n',
      operationId: 'delete-api-v1-livechat-message-_id',
    },
  })
  .get('/api/v1/livechat/messages.history/:rid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatMessagesHistoryRidParams,
    query: ApiModel.getApiV1LivechatMessagesHistoryRidQuery,
    response: {
      200: ApiModel.getApiV1LivechatMessagesHistoryRidResponse200,
      400: ApiModel.getApiV1LivechatMessagesHistoryRidResponse400,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Get Livechat Message History',
      description: 'Get the entire message history of a conversation.',
      operationId: 'get-api-v1-livechat-messages.history-rid',
    },
  })
  .post('/api/v1/livechat/offline.message', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LivechatOfflineMessageBody,
    response: {
      200: ApiModel.postApiV1LivechatOfflineMessageResponse200,
      400: ApiModel.postApiV1LivechatOfflineMessageResponse400,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Send Offline Livechat Message',
      description:
        'Send the offline message when no agent is available to attend the omnichannel conversation.',
      operationId: 'post-api-v1-livechat-offline.message',
    },
  })
  .get('/api/v1/livechat/:rid/messages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1LivechatRidMessagesParams,
    query: ApiModel.getApiV1LivechatRidMessagesQuery,
    headers: ApiModel.getApiV1LivechatRidMessagesHeaders,
    response: {
      200: ApiModel.getApiV1LivechatRidMessagesResponse200,
      400: ApiModel.getApiV1LivechatRidMessagesResponse400,
      401: ApiModel.getApiV1LivechatRidMessagesResponse401,
    },
    detail: {
      tags: ['Livechat Messages'],
      summary: 'Get Livechat Messages',
      description:
        'View the messages of a specific Livechat room.\n\nPermission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-:rid-messages',
    },
  })
  .post('/api/v1/omnichannel/integrations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OmnichannelIntegrationsHeaders,
    body: ApiModel.postApiV1OmnichannelIntegrationsBody,
    response: { 200: ApiModel.postApiV1OmnichannelIntegrationsResponse200 },
    detail: {
      tags: ['Omnichannel Webhooks'],
      summary: 'Set up Omnichannel webhook',
      description:
        'Set up a [webhook](https://docs.rocket.chat/docs/webhooks) to easily integrate Omnichannel with your CRM. Permission required: `view-livechat-manager`.',
      operationId: 'post-api-v1-omnichannel-integrations',
    },
  })
  .post('/api/v1/livechat/webhook.test', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LivechatWebhookTestHeaders,
    response: { 200: ApiModel.postApiV1LivechatWebhookTestResponse200 },
    detail: {
      tags: ['Omnichannel Webhooks'],
      summary: 'Test the Webhook Integration',
      description:
        'This endpoint sends sample data to test whether the [configured webhook URL](https://docs.rocket.chat/docs/webhooks) is functioning correctly. Permission required: `view-livechat-webhooks`.\n\nThe data you can expect on your webhook for this test follows this format:\n```\n{\n  "type": "LivechatSession",\n  "_id": "fasd6f5a4sd6f8a4sdf",\n  "label": "title",\n  "topic": "asiodojf",\n  "createdAt": "2024-09-18T12:22:02.975Z",\n  "lastMessageAt": "2024-09-18T12:22:02.975Z",\n  "tags": [\n    "tag1",\n    "tag2",\n    "tag3"\n  ],\n  "customFields": {\n    "productId": "123456"\n  },\n  "visitor": {\n    "_id": "",\n    "name": "visitor name",\n    "username": "visitor-username",\n    "department": "department",\n    "email": "email@address.com",\n    "phone": "192873192873",\n    "ip": "123.456.7.89",\n    "browser": "Chrome",\n    "os": "Linux",\n    "customFields": {\n      "customerId": "123456"\n    }\n  },\n  "agent": {\n    "_id": "asdf89as6df8",\n    "username": "agent.username",\n    "name": "Agent Name",\n    "email": "agent@email.com"\n  },\n  "messages": [\n    {\n      "username": "visitor-username",\n      "msg": "message content",\n      "ts": "2024-09-18T12:22:02.975Z"\n    },\n    {\n      "username": "agent.username",\n      "agentId": "asdf89as6df8",\n      "msg": "message content from agent",\n      "ts": "2024-09-18T12:22:02.975Z"\n    }\n  ]\n}\n```',
      operationId: 'post-api-v1-livechat-webhook.test',
    },
  })
