import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1LivechatUsersTypeParams: t.Object({ type: t.String() }),
  getApiV1LivechatUsersTypeQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    onlyAvailable: t.Optional(t.Boolean()),
    showIdleAgents: t.Optional(t.Boolean()),
    excludeId: t.Optional(t.String()),
    text: t.Optional(t.String()),
  }),
  getApiV1LivechatUsersTypeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUsersTypeResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          statusLivechat: t.Optional(t.String()),
          name: t.Optional(t.String()),
          emails: t.Optional(
            t.Array(
              t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
            ),
          ),
          livechat: t.Optional(t.String()),
          departments: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
  }),
  getApiV1LivechatUsersTypeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUsersTypeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUsersTypeParams: t.Object({ type: t.String() }),
  postApiV1LivechatUsersTypeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatUsersTypeBody: t.Object({
    username: t.String({ description: 'The user name that you want to register.' }),
  }),
  postApiV1LivechatUsersTypeResponse200: t.Object({
    user: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatUsersTypeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUsersTypeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatUsersTypeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUsersTypeIdParams: t.Object({ type: t.String(), _id: t.String() }),
  getApiV1LivechatUsersTypeIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUsersTypeIdResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        name: t.Optional(t.String()),
        status: t.Optional(t.String()),
        statusLivechat: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.String()) })),
        ),
        livechat: t.Optional(t.Object({ maxNumberSimultaneousChat: t.Optional(t.String()) })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUsersTypeIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUsersTypeIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatUsersTypeIdParams: t.Object({ type: t.String(), _id: t.String() }),
  deleteApiV1LivechatUsersTypeIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatUsersTypeIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatUsersTypeIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatUsersTypeIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAgentParams: t.Object({ rid: t.String(), token: t.String() }),
  getApiV1LivechatAgentResponse200: t.Object({
    agent: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        status: t.Optional(t.String()),
        name: t.Optional(t.String()),
        username: t.Optional(t.String()),
        livechat: t.Optional(t.Object({ maxNumberSimultaneousChat: t.Optional(t.String()) })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAgentNextParams: t.Object({ token: t.String() }),
  getApiV1LivechatAgentNextResponse200: t.Object({
    agent: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        name: t.Optional(t.String()),
        username: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatAgentsSaveInfoHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatAgentsSaveInfoBody: t.Object({
    agentId: t.String({ description: "Enter the agent's ID." }),
    agentData: t.Object({}, { description: 'Enter the agent data that you want to update.' }),
    agentDepartments: t.Array(t.String(), {
      description:
        "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
    }),
  }),
  postApiV1LivechatAgentsSaveInfoResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatAgentsSaveInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatAgentStatusHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatAgentStatusBody: t.Object({
    agentId: t.Optional(
      t.String({
        example: 'J6Q87AnWP5aNc9xhx',
        description:
          'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
      }),
    ),
  }),
  postApiV1LivechatAgentStatusResponse200: t.Object({
    status: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatAgentStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactQuery: t.Object({ contactId: t.String() }),
  getApiV1OmnichannelContactHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactResponse200: t.Object({
    contact: t.Optional(
      t.Union([
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          department: t.Optional(t.String()),
          name: t.Optional(t.String()),
          visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
          phone: t.Optional(t.Array(t.Object({ phoneNumber: t.Optional(t.String()) }))),
          livechatData: t.Optional(t.Object({})),
        }),
        t.Null(),
      ]),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OmnichannelContactResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactBody: t.Object({
    token: t.String({
      description:
        'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
    }),
    name: t.String({ description: 'The contact name.' }),
    email: t.Optional(t.String({ description: 'The contact email.' })),
    phone: t.Optional(t.String({ description: 'The contact phone number.' })),
    contactManager: t.Optional(
      t.Object(
        { username: t.Optional(t.String()) },
        { description: "The contact manager's user name." },
      ),
    ),
  }),
  postApiV1OmnichannelContactResponse200: t.Object({
    contact: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OmnichannelContactResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ContactSearchQuery: t.Object({
    email: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    custom: t.Optional(t.String()),
  }),
  getApiV1ContactSearchHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ContactSearchResponse200: t.Object({
    contact: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        status: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        department: t.Optional(t.String()),
        name: t.Optional(t.String()),
        visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        lastChat: t.Optional(t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) })),
        livechatData: t.Optional(t.Object({ hobby: t.Optional(t.String()) })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ContactSearchResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ContactSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ContactSearchResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactsBody: t.Object({
    name: t.String({ description: "The contact's name." }),
    phones: t.Array(t.String(), { description: "An array of the contact's phone number(s)." }),
    emails: t.Array(t.String(), { description: "An array of the contact's email address(es)." }),
    customFields: t.Optional(t.Object({}, { description: 'The custom fields.' })),
    contactManager: t.Optional(t.String({ description: "The contact manager's ID." })),
  }),
  postApiV1OmnichannelContactsResponse200: t.Object({
    contactId: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OmnichannelContactsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactsUpdateBody: t.Object({}),
  postApiV1OmnichannelContactsUpdateResponse200: t.Object({
    contact: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        emails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        phones: t.Optional(t.Array(t.Object({ phoneNumber: t.Optional(t.String()) }))),
        channels: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String()),
              visitor: t.Optional(
                t.Object({
                  visitorId: t.Optional(t.String()),
                  source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
                }),
              ),
              blocked: t.Optional(t.Boolean()),
              verified: t.Optional(t.Boolean()),
              details: t.Optional(
                t.Object({ type: t.Optional(t.String()), destination: t.Optional(t.String()) }),
              ),
              lastChat: t.Optional(
                t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
              ),
            }),
          ),
        ),
        customFields: t.Optional(t.Object({})),
        unknown: t.Optional(t.Boolean()),
        preRegistration: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        conflictingFields: t.Optional(t.Array(t.Object({}))),
        lastChat: t.Optional(t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) })),
        contactManager: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OmnichannelContactsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsUpdateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsConflictsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactsConflictsBody: t.Object({
    contactId: t.String({ description: "The contact's ID." }),
    name: t.Optional(t.String({ description: "The contact's name." })),
    customFields: t.Optional(
      t.Object(
        { field1: t.Optional(t.String()), field2: t.Optional(t.String()) },
        { description: 'You can enter custom fields if you have created any.' },
      ),
    ),
    contactManager: t.Optional(
      t.String({ description: "The contact's assigned agent or manager." }),
    ),
    wipeConflicts: t.Optional(
      t.Boolean({ description: 'To overwrite the old data with the new details, enter `true`.' }),
    ),
  }),
  postApiV1OmnichannelContactsConflictsResponse200: t.Object({
    result: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        channels: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String()),
              visitor: t.Optional(
                t.Object({
                  visitorId: t.Optional(t.String()),
                  source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
                }),
              ),
              blocked: t.Optional(t.Boolean()),
              verified: t.Optional(t.Boolean()),
              details: t.Optional(
                t.Object({ type: t.Optional(t.String()), destination: t.Optional(t.String()) }),
              ),
              lastChat: t.Optional(
                t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
              ),
              field: t.Optional(t.String()),
              value: t.Optional(t.String()),
              verifiedAt: t.Optional(t.String()),
            }),
          ),
        ),
        customFields: t.Optional(
          t.Object({ field1: t.Optional(t.String()), field2: t.Optional(t.String()) }),
        ),
        unknown: t.Optional(t.Boolean()),
        preRegistration: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastChat: t.Optional(t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) })),
        activity: t.Optional(t.Array(t.String())),
        emails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        phones: t.Optional(t.Array(t.Object({}))),
        conflictingFields: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OmnichannelContactsConflictsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsConflictsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsConflictsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsGetQuery: t.Object({
    contactId: t.String({ example: '673c76df47a6c9b89dd263d8' }),
  }),
  getApiV1OmnichannelContactsGetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactsGetResponse200: t.Object({
    contact: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        channels: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String()),
              visitor: t.Optional(
                t.Object({
                  visitorId: t.Optional(t.String()),
                  source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
                }),
              ),
              blocked: t.Optional(t.Boolean()),
              verified: t.Optional(t.Boolean()),
              details: t.Optional(
                t.Object({ type: t.Optional(t.String()), destination: t.Optional(t.String()) }),
              ),
              lastChat: t.Optional(
                t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
              ),
              field: t.Optional(t.String()),
              value: t.Optional(t.String()),
              verifiedAt: t.Optional(t.String()),
            }),
          ),
        ),
        customFields: t.Optional(
          t.Object({
            'social-number': t.Optional(t.String()),
            address: t.Optional(t.String()),
            'zip-code': t.Optional(t.String()),
          }),
        ),
        unknown: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastChat: t.Optional(t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) })),
        conflictingFields: t.Optional(t.Array(t.Object({}))),
        emails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        contactManager: t.Optional(t.String()),
        phones: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OmnichannelContactsGetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsGetResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsSearchQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    searchText: t.Optional(t.String({ example: 'John' })),
    unknown: t.Optional(t.Boolean({ example: false })),
  }),
  getApiV1OmnichannelContactsSearchHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactsSearchResponse200: t.Object({
    contacts: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          createdAt: t.Optional(t.String()),
          name: t.Optional(t.String()),
          emails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
          phones: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String()),
                visitor: t.Optional(
                  t.Object({
                    visitorId: t.Optional(t.String()),
                    source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
                  }),
                ),
                blocked: t.Optional(t.Boolean()),
                verified: t.Optional(t.Boolean()),
                details: t.Optional(
                  t.Object({ type: t.Optional(t.String()), destination: t.Optional(t.String()) }),
                ),
                lastChat: t.Optional(
                  t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
                ),
              }),
            ),
          ),
          customFields: t.Optional(t.Object({ 'social-number': t.Optional(t.String()) })),
          unknown: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          conflictingFields: t.Optional(t.Array(t.Object({}))),
          lastChat: t.Optional(
            t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
          ),
          contactManager: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              username: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OmnichannelContactsSearchResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsSearchResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsChannelsQuery: t.Object({
    contactId: t.String({ example: '673653b997f0fbcd657f0ebf' }),
  }),
  getApiV1OmnichannelContactsChannelsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactsChannelsResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          visitor: t.Optional(
            t.Object({
              visitorId: t.Optional(t.String()),
              source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
            }),
          ),
          blocked: t.Optional(t.Boolean()),
          verified: t.Optional(t.Boolean()),
          details: t.Optional(
            t.Object({ type: t.Optional(t.String()), destination: t.Optional(t.String()) }),
          ),
          lastChat: t.Optional(
            t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
          ),
          field: t.Optional(t.String()),
          value: t.Optional(t.String()),
          verifiedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OmnichannelContactsChannelsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsChannelsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsHistoryQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    contactId: t.String({ example: '673653b997f0fbcd657f0ebf' }),
    source: t.Optional(t.String({ example: 'widget' })),
  }),
  getApiV1OmnichannelContactsHistoryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactsHistoryResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1OmnichannelContactsHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsHistoryResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OmnichannelContactsCheckExistenceQuery: t.Object({
    contactId: t.Optional(t.String({ example: '673c76df47a6c9b89dd263d8' })),
    email: t.Optional(t.String({ example: 'example@mail.com' })),
    phone: t.Optional(t.String({ example: '01234567843' })),
  }),
  getApiV1OmnichannelContactsCheckExistenceHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1OmnichannelContactsCheckExistenceResponse200: t.Object({
    exists: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OmnichannelContactsCheckExistenceResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsBlockHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactsBlockBody: t.Object({
    visitor: t.Object(
      {
        visitorId: t.String({
          example: '68f0d2c201e202fefed83672',
          description:
            "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
        }),
        source: t.Object(
          {
            type: t.String({
              example: 'widget',
              description: 'Enter the type of channel from which you want to block the contact.',
            }),
          },
          {
            description:
              "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
          },
        ),
      },
      {
        description:
          'The visitor object contains the details of the contact that you want to block.',
      },
    ),
  }),
  postApiV1OmnichannelContactsBlockResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1OmnichannelContactsBlockResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsBlockResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsUnblockHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelContactsUnblockBody: t.Object({
    visitor: t.Object(
      {
        visitorId: t.String({
          example: '68f0d2c201e202fefed83672',
          description: 'Enter the visitor ID of the contact that you want to unblock.',
        }),
        source: t.Object(
          {
            type: t.String({
              example: 'widget',
              description: 'Enter the type of channel from which you want to unblock the contact.',
            }),
          },
          {
            description:
              'The source object contains the channels from which you want to unblock the contact.',
          },
        ),
      },
      {
        description:
          'The visitor object contains the details of the contact that you want to unblock.',
      },
    ),
  }),
  postApiV1OmnichannelContactsUnblockResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1OmnichannelContactsUnblockResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelContactsUnblockResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentOverviewQuery: t.Object({
    name: t.String(),
    from: t.String(),
    to: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentOverviewHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsAgentOverviewResponse200: t.Object({
    head: t.Optional(t.Array(t.Object({ name: t.Optional(t.String()) }))),
    data: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), value: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsAgentOverviewResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentOverviewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentOverviewResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsOverviewQuery: t.Object({
    name: t.String(),
    from: t.String(),
    to: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsOverviewHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsOverviewResponse200: t.Array(
    t.Object({
      title: t.Optional(t.String()),
      value: t.Optional(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
    }),
  ),
  getApiV1LivechatAnalyticsOverviewResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsOverviewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsOverviewResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatConfigQuery: t.Object({
    token: t.Optional(t.String()),
    department: t.Optional(t.String()),
  }),
  getApiV1LivechatConfigResponse200: t.Object({
    config: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        settings: t.Optional(
          t.Object({
            registrationForm: t.Optional(t.Boolean()),
            allowSwitchingDepartments: t.Optional(t.Boolean()),
            nameFieldRegistrationForm: t.Optional(t.Boolean()),
            emailFieldRegistrationForm: t.Optional(t.Boolean()),
            displayOfflineForm: t.Optional(t.Boolean()),
            videoCall: t.Optional(t.Boolean()),
            fileUpload: t.Optional(t.Boolean()),
            language: t.Optional(t.String()),
            transcript: t.Optional(t.Boolean()),
            historyMonitorType: t.Optional(t.String()),
            forceAcceptDataProcessingConsent: t.Optional(t.Boolean()),
            showConnecting: t.Optional(t.Boolean()),
            agentHiddenInfo: t.Optional(t.Boolean()),
            clearLocalStorageWhenChatEnded: t.Optional(t.Boolean()),
            limitTextLength: t.Optional(t.Boolean()),
          }),
        ),
        theme: t.Optional(
          t.Object({
            title: t.Optional(t.String()),
            color: t.Optional(t.String()),
            offlineTitle: t.Optional(t.String()),
            offlineColor: t.Optional(t.String()),
            actionLinks: t.Optional(
              t.Array(
                t.Object({
                  icon: t.Optional(t.String()),
                  i18nLabel: t.Optional(t.String()),
                  method_id: t.Optional(t.String()),
                  params: t.Optional(t.String()),
                }),
              ),
            ),
          }),
        ),
        messages: t.Optional(
          t.Object({
            offlineMessage: t.Optional(t.String()),
            offlineSuccessMessage: t.Optional(t.String()),
            offlineUnavailableMessage: t.Optional(t.String()),
            conversationFinishedMessage: t.Optional(t.String()),
            transcriptMessage: t.Optional(t.String()),
          }),
        ),
        survey: t.Optional(
          t.Object({
            items: t.Optional(t.Array(t.String())),
            values: t.Optional(t.Array(t.String())),
          }),
        ),
        departments: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              showOnRegistration: t.Optional(t.Boolean()),
              showOnOfflineForm: t.Optional(t.Boolean()),
              departmentsAllowedToForward: t.Optional(t.Array(t.String())),
            }),
          ),
        ),
        online: t.Optional(t.Boolean()),
        guest: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            token: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        room: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            servedBy: t.Optional(
              t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
            ),
            open: t.Optional(t.Boolean()),
          }),
        ),
        agent: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            emails: t.Optional(
              t.Array(
                t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
              ),
            ),
            name: t.Optional(t.String()),
            username: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatRoomsQuery: t.Object({
    agents: t.Optional(t.Array(t.String())),
    departmentId: t.Optional(t.String()),
    open: t.Optional(t.Boolean()),
    createdAt: t.Optional(t.String()),
    closedAt: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    customFields: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    onhold: t.Optional(t.Boolean()),
    queued: t.Optional(t.String()),
    units: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatRoomsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LivechatRoomsResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          lm: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          t: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          v: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              token: t.Optional(t.String()),
              status: t.Optional(t.String()),
            }),
          ),
          servedBy: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              ts: t.Optional(t.String()),
            }),
          ),
          cl: t.Optional(t.Boolean()),
          open: t.Optional(t.Boolean()),
          waitingResponse: t.Optional(t.Boolean()),
          departmentId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              token: t.Optional(t.String()),
              alias: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              _updatedAt: t.Optional(t.String()),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              newRoom: t.Optional(t.Boolean()),
              showConnecting: t.Optional(t.Boolean()),
            }),
          ),
          metrics: t.Optional(
            t.Object({ v: t.Optional(t.Object({ lq: t.Optional(t.String()) })) }),
          ),
          livechatData: t.Optional(t.Object({ docId: t.Optional(t.String()) })),
          tags: t.Optional(t.Array(t.String())),
          name: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomQuery: t.Object({
    token: t.String(),
    rid: t.Optional(t.String()),
    agentId: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        t: t.Optional(t.String()),
        v: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            token: t.Optional(t.String()),
            status: t.Optional(t.String()),
            lastMessageTs: t.Optional(t.String()),
          }),
        ),
        departmentId: t.Optional(t.String()),
        default: t.Optional(t.Boolean()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        open: t.Optional(t.Boolean()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        ts: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        lm: t.Optional(t.String()),
        customFields: t.Optional(t.Object({ salesforceCrmContactId: t.Optional(t.String()) })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        cl: t.Optional(t.Boolean()),
        departmentAncestors: t.Optional(t.Array(t.String())),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            token: t.Optional(t.String()),
            alias: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
            newRoom: t.Optional(t.Boolean()),
            showConnecting: t.Optional(t.Boolean()),
          }),
        ),
        metrics: t.Optional(
          t.Object({
            reaction: t.Optional(
              t.Object({
                fd: t.Optional(t.String()),
                ft: t.Optional(t.Number()),
                tt: t.Optional(t.Number()),
              }),
            ),
            response: t.Optional(
              t.Object({
                avg: t.Optional(t.Number()),
                fd: t.Optional(t.String()),
                ft: t.Optional(t.Number()),
                total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                tt: t.Optional(t.Number()),
              }),
            ),
            v: t.Optional(t.Object({ lq: t.Optional(t.String()) })),
            servedBy: t.Optional(t.Object({ lr: t.Optional(t.String()) })),
          }),
        ),
        servedBy: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            ts: t.Optional(t.String()),
          }),
        ),
        waitingResponse: t.Optional(t.Boolean()),
      }),
    ),
    newRoom: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatRoomResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomCloseBody: t.Object({
    rid: t.String({ example: 'XFzMqgn33DcsQkpJp', description: 'The room ID.' }),
    token: t.String({ example: 'iNKE8a6k6cjbqWhWd', description: 'The visitor token.' }),
  }),
  postApiV1LivechatRoomCloseResponse200: t.Object({
    rid: t.Optional(t.String()),
    comment: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatRoomCloseResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomCloseByUserHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomCloseByUserBody: t.Object({
    rid: t.String({ example: '8ceKgWvo5qT5TrCRN', description: 'Enter the room ID.' }),
    comment: t.Optional(
      t.String({
        description:
          'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
      }),
    ),
    forceClose: t.Optional(
      t.Boolean({
        description:
          'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Add [tags](https://docs.rocket.chat/docs/tags).' }),
    ),
    generateTranscriptPdf: t.Optional(
      t.Boolean({
        description: 'Enter whether you want to generate a conversation transcript PDF.',
      }),
    ),
    transcriptEmail: t.Optional(
      t.Object({
        sendToVisitor: t.Optional(
          t.Boolean({
            description: 'Enter whether you want to send the transcript to the visitor.',
          }),
        ),
        requestData: t.Optional(
          t.Object({
            email: t.Optional(
              t.String({
                description:
                  "Enter the visitor's email ID to whom you want to send the transcript.",
              }),
            ),
            subject: t.Optional(t.String({ description: 'Enter a subject for the email.' })),
          }),
        ),
      }),
    ),
  }),
  postApiV1LivechatRoomCloseByUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomCloseByUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomCloseByUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomJoinQuery: t.Object({ roomId: t.String() }),
  getApiV1LivechatRoomJoinHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatRoomJoinResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1LivechatRoomJoinResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomJoinResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomJoinResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomSaveInfoHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomSaveInfoBody: t.Object({
    guestData: t.Optional(
      t.Object({
        _id: t.String({ description: 'The guest ID.' }),
        name: t.Optional(t.String({ description: 'The name  of the guest.' })),
        email: t.Optional(t.String({ description: 'The email of the guest.' })),
        phone: t.Optional(t.String({ description: 'The contact of the guest. ' })),
        livechatData: t.Optional(t.Object({}, { description: 'Custom fields information.' })),
      }),
    ),
    roomData: t.Optional(
      t.Object({
        _id: t.String({ description: 'The room ID.' }),
        topic: t.Optional(t.String({ description: 'The topic of the room.' })),
        tags: t.Optional(
          t.Array(t.String(), { description: 'An array of tags to be associated with the room.' }),
        ),
        priorityId: t.Optional(t.String({ description: 'The priority ID of the room.' })),
        slaId: t.Optional(t.String({ description: 'The SLA priority ID of the room.' })),
        livechatData: t.Optional(t.Object({}, { description: 'Custom fields information.' })),
      }),
    ),
  }),
  postApiV1LivechatRoomSaveInfoResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomSaveInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomSaveInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomSaveInfoResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomForwardHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomForwardBody: t.Object({
    roomId: t.String({ description: 'The room ID.' }),
    userId: t.Optional(t.String({ description: 'The new agent ID.' })),
    departmentId: t.Optional(t.String({ description: 'The new department ID.' })),
  }),
  postApiV1LivechatRoomForwardResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomForwardResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomForwardResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTransferHistoryRidParams: t.Object({ rid: t.String() }),
  getApiV1LivechatTransferHistoryRidQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatTransferHistoryRidHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatTransferHistoryRidResponse200: t.Object({
    history: t.Optional(t.Array(t.Object({}))),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Object({
        history: t.Optional(
          t.Array(
            t.Object({
              transferredBy: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                }),
              ),
              ts: t.Optional(t.String()),
              scope: t.Optional(t.String()),
              previousDepartment: t.Optional(t.String()),
              nextDepartment: t.Optional(
                t.Object({ _id: t.Optional(t.String()), name: t.Optional(t.String()) }),
              ),
            }),
          ),
        ),
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        success: t.Optional(t.Boolean()),
      }),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatTransferHistoryRidResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTransferHistoryRidResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomSurveyBody: t.Object({
    rid: t.String({ description: 'The room ID.' }),
    token: t.String({ description: 'The visitor token.' }),
    data: t.Array(t.Object({ name: t.Optional(t.String()), value: t.Optional(t.String()) }), {
      description: 'An array of object with `name` and `value` to provide feedback.',
    }),
  }),
  postApiV1LivechatRoomSurveyResponse200: t.Object({
    rid: t.Optional(t.String()),
    data: t.Optional(t.Object({ additionalFeedback: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatRoomSurveyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomOnHoldHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1LivechatRoomOnHoldBody: t.Object({
    roomId: t.String({ description: 'Active Omnichannel room ID.' }),
  }),
  postApiV1LivechatRoomOnHoldResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomOnHoldResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomOnHoldResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatUploadParams: t.Object({ rid: t.String() }),
  postApiV1LivechatUploadHeaders: t.Object({ 'x-visitor-token': t.String() }),
  postApiV1LivechatUploadBody: t.Form({
    file: t.String({ description: 'The file to be uploaded.' }),
    description: t.Optional(t.String({ description: 'The file description.' })),
  }),
  postApiV1LivechatUploadResponse200: t.Object({
    _id: t.Optional(t.String()),
    rid: t.Optional(t.String()),
    msg: t.Optional(t.String()),
    token: t.Optional(t.String()),
    file: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.String()),
      }),
    ),
    attachments: t.Optional(
      t.Array(
        t.Object({
          ts: t.Optional(t.String()),
          title: t.Optional(t.String()),
          title_link: t.Optional(t.String()),
          title_link_download: t.Optional(t.Boolean()),
          image_dimensions: t.Optional(
            t.Object({
              width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          image_preview: t.Optional(t.String()),
          image_url: t.Optional(t.String()),
          image_type: t.Optional(t.String()),
          image_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          description: t.Optional(t.String()),
          descriptionMd: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                value: t.Optional(
                  t.Array(
                    t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    alias: t.Optional(t.String()),
    ts: t.Optional(t.String()),
    u: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        name: t.Optional(t.String()),
      }),
    ),
    _updatedAt: t.Optional(t.String()),
    urls: t.Optional(t.Array(t.Object({}))),
    mentions: t.Optional(t.Array(t.Object({}))),
    channels: t.Optional(t.Array(t.Object({}))),
    newRoom: t.Optional(t.Boolean()),
    showConnecting: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatUploadResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomRidPriorityParams: t.Object({ rid: t.String() }),
  postApiV1LivechatRoomRidPriorityHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomRidPriorityBody: t.Object({
    priorityId: t.String({ description: 'The ID of the priority to set.' }),
  }),
  postApiV1LivechatRoomRidPriorityResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomRidPriorityResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomRidPriorityResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomRidPriorityResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatRoomRidPriorityParams: t.Object({ rid: t.String() }),
  deleteApiV1LivechatRoomRidPriorityHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatRoomRidPriorityResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatRoomRidPriorityResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatRoomRidPriorityResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomsRemoveAllClosedRoomsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomsRemoveAllClosedRoomsResponse200: t.Object({
    removedRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatRoomsRemoveAllClosedRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomsRemoveAllClosedRoomsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomsDeleteBody: t.Object({
    roomId: t.String({
      example: 'nXHYnNu38qKRRtZDi',
      description: 'Enter the ID of the closed livechat room that you want to delete.',
    }),
  }),
  postApiV1LivechatRoomsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomResumeOnHoldHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatRoomResumeOnHoldBody: t.Object({
    roomId: t.String({
      example: 'dCBiZX3XPWyPsa6pt',
      description: 'Enter the Omnichannel room ID that you want to resume.',
    }),
  }),
  postApiV1LivechatRoomResumeOnHoldResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatRoomResumeOnHoldResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatRoomResumeOnHoldResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatRoomsFiltersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatRoomsFiltersResponse200: t.Object({
    filters: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          alias: t.Optional(t.String()),
          sidebarIcon: t.Optional(t.String()),
          defaultIcon: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatRoomsFiltersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatVisitorDepartmentTransferBody: t.Object({
    token: t.String({
      example: '2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9',
      description: 'Enter the visitor token.',
    }),
    rid: t.String({ example: 'dCBiZX3XPWyPsa6pt', description: 'Enter the room ID.' }),
    department: t.String({
      example: '68304887113ac52640bc1ca6',
      description: 'Enter the department ID to which you want to transfer the chat.',
    }),
  }),
  postApiV1LivechatVisitorDepartmentTransferResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatVisitorDepartmentTransferResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentQuery: t.Object({
    text: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    showArchived: t.Optional(t.Boolean()),
    onlyMyDepartments: t.Optional(t.Boolean()),
    excludeDepartmentId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatDepartmentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          showOnRegistration: t.Optional(t.Boolean()),
          showOnOfflineForm: t.Optional(t.Boolean()),
          requestTagBeforeClosingChat: t.Optional(t.Boolean()),
          email: t.Optional(t.String()),
          chatClosingTags: t.Optional(t.Array(t.Object({}))),
          offlineMessageChannelName: t.Optional(t.String()),
          abandonedRoomsCloseCustomMessage: t.Optional(t.String()),
          waitingQueueMessage: t.Optional(t.String()),
          departmentsAllowedToForward: t.Optional(t.Array(t.Object({}))),
          fallbackForwardDepartment: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          businessHourId: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatDepartmentBody: t.Object({
    department: t.Object(
      {
        enabled: t.Boolean({
          description:
            'Whether you want to enable the department. The value can be boolean true or false.',
        }),
        showOnRegistration: t.Boolean({
          description:
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
        }),
        name: t.String({ description: 'The name of the department you are creating.' }),
        email: t.String({ description: 'The email ID associated with the department.' }),
        showOnOfflineForm: t.Boolean({
          description:
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        }),
        description: t.Optional(t.String({ description: 'A description of your department.' })),
      },
      { description: 'The object which takes the department details.' },
    ),
    agents: t.Optional(
      t.Array(
        t.Object({
          agentId: t.Optional(
            t.String({ description: 'The agent ID that you want to assign to the department.' }),
          ),
          order: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
            }),
          ),
        }),
        {
          description: 'The object with the agent details that you want to add to the department.',
        },
      ),
    ),
    departmentUnit: t.Optional(
      t.Object(
        {
          _id: t.Optional(
            t.String({ description: 'The id of the unit to assign the department.' }),
          ),
        },
        {
          description:
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
        },
      ),
    ),
  }),
  postApiV1LivechatDepartmentResponse200: t.Object({
    department: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        showOnRegistration: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        _id: t.Optional(t.String()),
      }),
    ),
    agents: t.Optional(
      t.Array(
        t.Object({
          agentId: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatDepartmentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentIdParams: t.Object({ _id: t.String() }),
  getApiV1LivechatDepartmentIdQuery: t.Object({ includeAgents: t.Optional(t.Boolean()) }),
  getApiV1LivechatDepartmentIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentIdResponse200: t.Object({
    department: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        showOnRegistration: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    agents: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          agentId: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          username: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatDepartmentIdParams: t.Object({ _id: t.String() }),
  putApiV1LivechatDepartmentIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putApiV1LivechatDepartmentIdBody: t.Object({
    department: t.Object(
      {
        enabled: t.Boolean({
          description:
            'Whether you want to enable the department. The value can be boolean true or false.',
        }),
        showOnRegistration: t.Boolean({
          description:
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
        }),
        name: t.String({ description: 'The name of the department you are creating.' }),
        email: t.String({ description: 'The email ID associated with the department.' }),
        showOnOfflineForm: t.Boolean({
          description:
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        }),
        description: t.Optional(t.String({ description: 'A description of your department.' })),
      },
      { description: 'The object which takes the department details.' },
    ),
    agents: t.Optional(
      t.Array(
        t.Object({
          agentId: t.Optional(
            t.String({ description: 'The agent ID that you want to assign to the department.' }),
          ),
          count: t.Optional(t.String()),
          order: t.Optional(t.String()),
        }),
      ),
    ),
    departmentUnit: t.Optional(
      t.Object(
        {
          _id: t.Optional(
            t.String({ description: 'The id of the unit to assign the department.' }),
          ),
        },
        {
          description:
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
        },
      ),
    ),
  }),
  putApiV1LivechatDepartmentIdResponse200: t.Object({
    department: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        showOnRegistration: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    agents: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          agentId: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          username: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  putApiV1LivechatDepartmentIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatDepartmentIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1LivechatDepartmentIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatDepartmentIdParams: t.Object({ _id: t.String() }),
  deleteApiV1LivechatDepartmentIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatDepartmentIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatDepartmentIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatDepartmentIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentAutocompleteQuery: t.Object({
    selector: t.String(),
    onlyMyDepartments: t.Optional(t.Boolean()),
    showArchived: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentAutocompleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentAutocompleteResponse200: t.Object({
    items: t.Optional(
      t.Array(t.Object({ _id: t.Optional(t.String()), name: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentAutocompleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentAutocompleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentIdAgentsParams: t.Object({ _id: t.String() }),
  getApiV1LivechatDepartmentIdAgentsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatDepartmentIdAgentsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentIdAgentsResponse200: t.Object({
    agents: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          agentId: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          departmentEnabled: t.Optional(t.Boolean()),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          username: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentIdAgentsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentIdAgentsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentIdAgentsParams: t.Object({ _id: t.String() }),
  postApiV1LivechatDepartmentIdAgentsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatDepartmentIdAgentsBody: t.Object({
    upsert: t.Array(
      t.Object({
        agentId: t.String({ description: 'The agent ID.' }),
        username: t.String({ description: 'The user name of the agent.' }),
      }),
      { description: 'The object that contains the agent details.' },
    ),
    remove: t.Array(t.Object({}), {
      description: 'The object containing the details of the agent that you want to remove.',
    }),
  }),
  postApiV1LivechatDepartmentIdAgentsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatDepartmentIdAgentsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentIdAgentsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentListByIdsQuery: t.Object({ ids: t.String() }),
  getApiV1LivechatDepartmentListByIdsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentListByIdsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          showOnRegistration: t.Optional(t.Boolean()),
          showOnOfflineForm: t.Optional(t.Boolean()),
          requestTagBeforeClosingChat: t.Optional(t.Boolean()),
          email: t.Optional(t.String()),
          chatClosingTags: t.Optional(t.Array(t.Object({}))),
          offlineMessageChannelName: t.Optional(t.String()),
          abandonedRoomsCloseCustomMessage: t.Optional(t.String()),
          waitingQueueMessage: t.Optional(t.String()),
          departmentsAllowedToForward: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ancestors: t.Optional(t.Array(t.String())),
          maxNumberSimultaneousChat: t.Optional(t.String()),
          type: t.Optional(t.String()),
          visitorInactivityTimeoutInSeconds: t.Optional(t.String()),
          parentId: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentListByIdsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentListByIdsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentListByIdsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    start: t.String(),
    end: t.String(),
    answered: t.Optional(t.Boolean()),
    departmentId: t.Optional(t.String({ example: '64181a0728384134ed600dcc' })),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          rooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _id: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChatsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          averageServiceTimeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          averageChatDurationTimeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse206: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          chats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          serviceTimeDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          averageWaitingTimeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse206: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          numberOfTransferredRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _id: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          abandonedRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _id: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          percentageOfAbandonedChats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentsArchivedHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentsArchivedResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          showOnRegistration: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          email: t.Optional(t.String()),
          showOnOfflineForm: t.Optional(t.Boolean()),
          type: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          abandonedRoomsCloseCustomMessage: t.Optional(t.String()),
          allowReceiveForwardOffline: t.Optional(t.Boolean()),
          chatClosingTags: t.Optional(t.Array(t.Object({}))),
          departmentsAllowedToForward: t.Optional(t.Array(t.Object({}))),
          description: t.Optional(t.String()),
          fallbackForwardDepartment: t.Optional(t.String()),
          offlineMessageChannelName: t.Optional(t.String()),
          requestTagBeforeClosingChat: t.Optional(t.Boolean()),
          waitingQueueMessage: t.Optional(t.String()),
          numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ancestors: t.Optional(t.Array(t.String())),
          parentId: t.Optional(t.String()),
          archived: t.Optional(t.Boolean()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentsArchivedResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentArchiveIdParams: t.Object({
    _id: t.String({ example: '693fc4b0ddfe6ceaf280f7f6' }),
  }),
  postApiV1LivechatDepartmentArchiveIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatDepartmentArchiveIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatDepartmentArchiveIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentArchiveIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentArchiveIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentUnarchiveIdParams: t.Object({
    _id: t.String({ example: '693fc4b0ddfe6ceaf280f7f6' }),
  }),
  postApiV1LivechatDepartmentUnarchiveIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatDepartmentUnarchiveIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatDepartmentUnarchiveIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentUnarchiveIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatDepartmentUnarchiveIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailableHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailableResponse200: t.Object({
    isDepartmentCreationAvailable: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailableResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsSaveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatCustomFieldsSaveBody: t.Object({
    customFieldId: t.Optional(
      t.String({
        example: 'address',
        description: 'If you want to update an existing custom field, enter the `field` value.',
      }),
    ),
    customFieldData: t.Object(
      {
        field: t.Optional(
          t.String({ example: 'address', description: 'Enter a value for the field.' }),
        ),
        label: t.Optional(
          t.String({ example: 'address-line', description: 'Enter a label for the field.' }),
        ),
        visibility: t.Optional(
          t.String({
            description:
              'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
          }),
        ),
        scope: t.Optional(
          t.String({
            example: 'visitor',
            description:
              'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
          }),
        ),
        type: t.Optional(
          t.String({
            example: 'input',
            description: 'Set the input type of this field. The options are: `input` and `select`.',
          }),
        ),
        searchable: t.Optional(
          t.Boolean({
            description:
              'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
          }),
        ),
        regexp: t.Optional(
          t.String({
            example: '[a-z]',
            description:
              'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
          }),
        ),
        required: t.Optional(
          t.Boolean({ description: 'Set whether or not this field should be mandatory.' }),
        ),
        defaultValue: t.Optional(
          t.String({ example: 'default', description: 'Enter a default value for the field.' }),
        ),
        options: t.Optional(
          t.String({
            example: 'optionA, optionB',
            description:
              'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
          }),
        ),
        public: t.Optional(
          t.Boolean({
            description:
              'If enabled, the custom field will be displayed in external applications, such as Livechat.',
          }),
        ),
      },
      { description: 'In this object, provide the custom field data.' },
    ),
  }),
  postApiV1LivechatCustomFieldsSaveResponse200: t.Object({
    customField: t.Optional(
      t.Object({
        label: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        visibility: t.Optional(t.String()),
        type: t.Optional(t.String()),
        searchable: t.Optional(t.Boolean()),
        regexp: t.Optional(t.String()),
        required: t.Optional(t.Boolean()),
        defaultValue: t.Optional(t.String()),
        options: t.Optional(t.String()),
        public: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatCustomFieldsSaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsSaveResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldBody: t.Object({
    token: t.String({ description: 'The visitor token.' }),
    key: t.String({ description: 'The custom field.' }),
    value: t.String({ description: 'The value you want to set for the custom field.' }),
    overwrite: t.Boolean({ description: 'Overwrite the value of the custom field.' }),
  }),
  postApiV1LivechatCustomFieldResponse200: t.Object({
    field: t.Optional(
      t.Object({
        key: t.Optional(t.String()),
        value: t.Optional(t.String()),
        overwrite: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatCustomFieldResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsBody: t.Object({
    token: t.String({ description: 'The visitor token.' }),
    customFields: t.Array(
      t.Object({
        key: t.String({ description: 'The custom field.' }),
        value: t.String({ description: 'The value you want to set for the custom field.' }),
        overwrite: t.Boolean({ description: 'Overwrite the value of the custom field.' }),
      }),
      { description: 'The object in which you must enter the custom field information.' },
    ),
  }),
  postApiV1LivechatCustomFieldsResponse200: t.Object({
    fields: t.Optional(
      t.Array(
        t.Object({
          Key: t.Optional(t.String()),
          value: t.Optional(t.String()),
          overwrite: t.Optional(t.Boolean()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatCustomFieldsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatCustomFieldsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    text: t.Optional(t.String()),
  }),
  getApiV1LivechatCustomFieldsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatCustomFieldsResponse200: t.Object({
    customFields: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          label: t.Optional(t.String()),
          scope: t.Optional(t.String()),
          visibility: t.Optional(t.String()),
          regexp: t.Optional(t.String()),
          searchable: t.Optional(t.Boolean()),
          type: t.Optional(t.String()),
          required: t.Optional(t.Boolean()),
          defaultValue: t.Optional(t.String()),
          options: t.Optional(t.String()),
          public: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          id: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatCustomFieldsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatCustomFieldsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatCustomFieldsIdParams: t.Object({ _id: t.String() }),
  getApiV1LivechatCustomFieldsIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatCustomFieldsIdResponse200: t.Object({
    customField: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        label: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        visibility: t.Optional(t.String()),
        regexp: t.Optional(t.String()),
        searchable: t.Optional(t.Boolean()),
        type: t.Optional(t.String()),
        required: t.Optional(t.Boolean()),
        defaultValue: t.Optional(t.String()),
        options: t.Optional(t.String()),
        public: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatCustomFieldsIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatCustomFieldsIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatCustomFieldsDeleteBody: t.Object({
    customFieldId: t.String({
      example: 'class',
      description: 'Enter the custom field name that you want to delete.',
    }),
  }),
  postApiV1LivechatCustomFieldsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatCustomFieldsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatCustomFieldsDeleteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatPageVisitedBody: t.Object({
    token: t.String({ description: 'Enter the visitor token.' }),
    rid: t.Optional(t.String({ description: 'Enter the room ID.' })),
    pageInfo: t.Object(
      { change: t.String(), title: t.String(), location: t.Object({ href: t.String() }) },
      { description: 'Enter the page information' },
    ),
  }),
  postApiV1LivechatPageVisitedResponse200: t.Object({
    page: t.Optional(
      t.Object({
        msg: t.Optional(t.String()),
        navigation: t.Optional(
          t.Object({
            page: t.Optional(
              t.Object({
                change: t.Optional(t.String()),
                title: t.Optional(t.String()),
                location: t.Optional(t.Object({ href: t.Optional(t.String()) })),
              }),
            ),
            token: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatPageVisitedResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTranscriptBody: t.Object({
    rid: t.String({ description: 'The room ID.' }),
    token: t.String({ description: 'The visitor token.' }),
    email: t.String({ description: "The visitor's email ID where the transcript should be sent." }),
  }),
  postApiV1LivechatTranscriptResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatTranscriptResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTranscriptRidParams: t.Object({ rid: t.String() }),
  postApiV1LivechatTranscriptRidHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatTranscriptRidBody: t.Object({
    email: t.String({ description: 'The email address where the transcript should be sent.' }),
    subject: t.String({ description: 'The subject of the email.' }),
  }),
  postApiV1LivechatTranscriptRidResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatTranscriptRidResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTranscriptRidResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTranscriptRidResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatTranscriptRidParams: t.Object({ rid: t.String() }),
  deleteApiV1LivechatTranscriptRidHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  deleteApiV1LivechatTranscriptRidResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatTranscriptRidResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatTranscriptRidResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OmnichannelRidRequestTranscriptParams: t.Object({ rid: t.String() }),
  postApiV1OmnichannelRidRequestTranscriptHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelRidRequestTranscriptResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OmnichannelRidRequestTranscriptResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelRidRequestTranscriptResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAgentsAgentIdDepartmentsParams: t.Object({ agentId: t.String() }),
  getApiV1LivechatAgentsAgentIdDepartmentsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAgentsAgentIdDepartmentsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          agentId: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          departmentEnabled: t.Optional(t.Boolean()),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          username: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAgentsAgentIdDepartmentsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse200: t.Object({
    agents: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          averageServiceTimeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeQuery: t.Object({
    start: t.String(),
    end: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse200: t.Object({
    agents: t.Optional(
      t.Array(
        t.Object({
          chats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          serviceTimeDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTimeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQuery: t.Object({
    start: t.String(),
    end: t.String(),
    fullReport: t.Optional(t.Boolean()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse200: t.Object({
    agents: t.Optional(
      t.Array(
        t.Object({
          serviceHistory: t.Optional(
            t.Array(
              t.Object({ startedAt: t.Optional(t.String()), stoppedAt: t.Optional(t.String()) }),
            ),
          ),
          availableTimeInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          username: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAppearanceHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAppearanceResponse200: t.Object({
    appearance: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          type: t.Optional(t.String()),
          group: t.Optional(t.String()),
          public: t.Optional(t.Boolean()),
          i18nLabel: t.Optional(t.String()),
          packageValue: t.Optional(t.Boolean()),
          valueSource: t.Optional(t.String()),
          hidden: t.Optional(t.Boolean()),
          blocked: t.Optional(t.Boolean()),
          sorter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          i18nDescription: t.Optional(t.String()),
          autocomplete: t.Optional(t.Boolean()),
          ts: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          createdAt: t.Optional(t.String()),
          value: t.Optional(t.Boolean()),
          secret: t.Optional(t.Boolean()),
          section: t.Optional(t.String()),
          enterprise: t.Optional(t.Boolean()),
          requiredOnWizard: t.Optional(t.Boolean()),
          env: t.Optional(t.Boolean()),
          enableQuery: t.Optional(t.String()),
          editor: t.Optional(t.String()),
          packageEditor: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAppearanceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAppearanceResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatAppearanceHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatAppearanceBody: t.Array(t.Object({ _id: t.String(), value: t.Boolean() })),
  postApiV1LivechatAppearanceResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatAppearanceResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatAppearanceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatAppearanceResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatBusinessHoursQuery: t.Object({
    name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatBusinessHoursHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatBusinessHoursResponse200: t.Object({
    businessHours: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          type: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          workHours: t.Optional(
            t.Array(
              t.Object({
                day: t.Optional(t.String()),
                start: t.Optional(
                  t.Object({
                    time: t.Optional(t.String()),
                    utc: t.Optional(
                      t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                    ),
                    cron: t.Optional(
                      t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                    ),
                  }),
                ),
                finish: t.Optional(
                  t.Object({
                    time: t.Optional(t.String()),
                    utc: t.Optional(
                      t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                    ),
                    cron: t.Optional(
                      t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                    ),
                  }),
                ),
                open: t.Optional(t.Boolean()),
              }),
            ),
          ),
          timezone: t.Optional(
            t.Object({ name: t.Optional(t.String()), utc: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
          departmentsToApplyBusinessHour: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatBusinessHoursResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatBusinessHoursResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatBusinessHourHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatBusinessHourResponse200: t.Object({
    businessHour: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        type: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        workHours: t.Optional(
          t.Array(
            t.Object({
              day: t.Optional(t.String()),
              start: t.Optional(
                t.Object({
                  time: t.Optional(t.String()),
                  utc: t.Optional(
                    t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                  ),
                  cron: t.Optional(
                    t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                  ),
                }),
              ),
              finish: t.Optional(
                t.Object({
                  time: t.Optional(t.String()),
                  utc: t.Optional(
                    t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                  ),
                  cron: t.Optional(
                    t.Object({ dayOfWeek: t.Optional(t.String()), time: t.Optional(t.String()) }),
                  ),
                }),
              ),
              code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              open: t.Optional(t.Boolean()),
            }),
          ),
        ),
        timezone: t.Optional(
          t.Object({ name: t.Optional(t.String()), utc: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatBusinessHourResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatBusinessHourResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatBusinessHoursRemoveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatBusinessHoursRemoveBody: t.Object({
    _id: t.String({
      example: '6953aca46ff48667974be88c',
      description: 'Enter the business hour ID that you want to delete.',
    }),
    type: t.String({
      example: 'default',
      description: 'Enter the type of the business hour. It can be `default` or `custom`.',
    }),
  }),
  postApiV1LivechatBusinessHoursRemoveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatBusinessHoursRemoveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatBusinessHoursRemoveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatBusinessHoursSaveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatBusinessHoursSaveBody: t.Object({
    name: t.String({
      example: 'Support Business Hour',
      description: 'Enter a name for the business hour.',
    }),
    timezoneName: t.String({
      example: 'Asia/Bangkok',
      description:
        'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
    }),
    daysOpen: t.Array(t.String({ example: '["Monday", "Tuesday", "Wednesday"]' }), {
      description: 'Enter the days of the week that the business hour will apply to.',
    }),
    departmentsToApplyBusinessHour: t.String({
      example: '68304887113ac52640bc1ca6',
      description: 'Enter the department ID to which the business hour must be applied.',
    }),
    active: t.Boolean({
      description:
        'Enter whether or not the business hour must be active as soon as it is created.',
    }),
    type: t.String({
      description: 'Enter the type of the business hour. It can be `default` or `custom`.',
    }),
    workHours: t.Array(
      t.Object({
        day: t.String({ example: 'Monday', description: 'Enter the day of the week.' }),
        start: t.String({
          example: '08:00:00',
          description: 'Enter the start time of the business hour.',
        }),
        finish: t.String({
          example: '16:00:00',
          description: 'Enter the end time of the business hour.',
        }),
        open: t.Boolean({
          description:
            'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
          default: true,
        }),
      }),
      {
        description:
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
      },
    ),
    _id: t.Optional(
      t.String({
        example: '668c72e86dfe572b40b90e30',
        description: 'Use this parameter to update an existing business hour.',
      }),
    ),
  }),
  postApiV1LivechatBusinessHoursSaveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatBusinessHoursSaveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatBusinessHoursSaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse200: t.Object({
    totalizers: t.Optional(
      t.Array(
        t.Object({
          title: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse200: t.Object({
    totalizers: t.Optional(
      t.Array(t.Object({ title: t.Optional(t.String()), value: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse200: t.Object({}),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse200: t.Object({
    totalizers: t.Optional(
      t.Array(t.Object({ title: t.Optional(t.String()), value: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsResponse200: t.Object({
    open: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    closed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    queued: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    onhold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse200: t.Object({
    'test.cat': t.Optional(
      t.Object({
        open: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        closed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQuery: t.Object({
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse200: t.Object({
    _id: t.Optional(t.String()),
    offline: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    away: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    busy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    available: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse200: t.Object({
    Test: t.Optional(
      t.Object({
        open: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        closed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    Sales: t.Optional(
      t.Object({
        open: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        closed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    Finance: t.Optional(
      t.Object({
        open: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        closed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsQuery: t.Object({
    start: t.String(),
    end: t.String(),
    departmentId: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse200: t.Object({
    response: t.Optional(
      t.Object({
        avg: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        longest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    reaction: t.Optional(
      t.Object({
        avg: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        longest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    chatDuration: t.Optional(
      t.Object({
        avg: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        longest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsChartsTimingsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQuery: t.Object({
    start: t.String({ example: '2025-01-01' }),
    end: t.String({ example: '2025-10-01' }),
    chartName: t.String({ example: 'Total_conversations' }),
    departmentId: t.Optional(t.String({ example: '64181a0728384134ed600dcc' })),
  }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse200: t.Object({
    chartLabel: t.Optional(t.String()),
    dataLabels: t.Optional(t.Array(t.String())),
    dataPoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsDataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesListQuery: t.Object({
    department: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatInquiriesListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatInquiriesListResponse200: t.Object({
    inquiries: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          name: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          status: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatInquiriesListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatInquiriesTakeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatInquiriesTakeBody: t.Object({
    inquiryId: t.String({ description: 'The inquiry ID.' }),
    userId: t.Optional(
      t.String({
        description:
          "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
      }),
    ),
  }),
  postApiV1LivechatInquiriesTakeResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatInquiriesTakeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatInquiriesTakeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatInquiriesTakeResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesQueuedForUserQuery: t.Object({
    department: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatInquiriesQueuedForUserHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1LivechatInquiriesQueuedForUserResponse200: t.Object({
    inquiries: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          name: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          department: t.Optional(t.String()),
          message: t.Optional(t.String()),
          status: t.Optional(t.String()),
          v: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              token: t.Optional(t.String()),
              status: t.Optional(t.String()),
            }),
          ),
          t: t.Optional(t.String()),
          queueOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          estimatedWaitingTimeQueue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          estimatedServiceTimeAt: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatInquiriesQueuedForUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesQueuedForUserResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesGetOneQuery: t.Object({ roomId: t.String() }),
  getApiV1LivechatInquiriesGetOneHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatInquiriesGetOneResponse200: t.Object({
    inquiry: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        name: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        message: t.Optional(t.String()),
        status: t.Optional(t.String()),
        v: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            token: t.Optional(t.String()),
            status: t.Optional(t.String()),
            activity: t.Optional(t.Array(t.String())),
          }),
        ),
        t: t.Optional(t.String()),
        priorityWeight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        estimatedWaitingTimeQueue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        source: t.Optional(t.Object({ type: t.Optional(t.String()) })),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        takenAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatInquiriesGetOneResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesGetOneResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatInquiriesGetOneResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatInquirySetSLAHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putApiV1LivechatInquirySetSLABody: t.Object({
    roomId: t.String({ description: 'The room ID.' }),
    sla: t.String({ description: 'Name or ID of the SLA policy.' }),
  }),
  putApiV1LivechatInquirySetSLAResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  putApiV1LivechatInquirySetSLAResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1LivechatInquirySetSLAResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1LivechatInquirySetSLAResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatInquiriesReturnAsInquiryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatInquiriesReturnAsInquiryBody: t.Object({
    roomId: t.String({ description: 'Enter the room ID that you want to return to the queue.' }),
    departmentId: t.Optional(
      t.String({ description: 'Enter the department ID that the chat is part of.' }),
    ),
  }),
  postApiV1LivechatInquiriesReturnAsInquiryResponse200: t.Object({
    result: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatInquiriesReturnAsInquiryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatInquiriesReturnAsInquiryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatIntegrationsSettingsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatIntegrationsSettingsResponse200: t.Object({
    settings: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          autocomplete: t.Optional(t.Boolean()),
          blocked: t.Optional(t.Boolean()),
          createdAt: t.Optional(t.String()),
          group: t.Optional(t.String()),
          hidden: t.Optional(t.Boolean()),
          i18nDescription: t.Optional(t.String()),
          i18nLabel: t.Optional(t.String()),
          packageValue: t.Optional(t.String()),
          secret: t.Optional(t.Boolean()),
          section: t.Optional(t.String()),
          sorter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ts: t.Optional(t.String()),
          type: t.Optional(t.String()),
          value: t.Optional(t.String()),
          valueSource: t.Optional(t.String()),
          meteorSettingsValue: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatIntegrationsSettingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatIntegrationsSettingsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatQueueQuery: t.Object({
    departmentId: t.Optional(t.String()),
    agentId: t.Optional(t.String()),
    includeOfflineAgents: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatQueueHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LivechatQueueResponse200: t.Object({
    queue: t.Optional(
      t.Array(
        t.Object({
          chats: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          user: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              status: t.Optional(t.String()),
            }),
          ),
          department: t.Optional(
            t.Object({ _id: t.Optional(t.String()), name: t.Optional(t.String()) }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatQueueResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatQueueResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatSmsIncomingServiceParams: t.Object({ service: t.String() }),
  postApiV1LivechatSmsIncomingServiceBody: t.Object({
    From: t.Optional(t.String()),
    To: t.Optional(t.String()),
    Body: t.Optional(t.String()),
    ToCountry: t.Optional(t.String()),
    ToState: t.Optional(t.String()),
    ToCity: t.Optional(t.String()),
    ToZip: t.Optional(t.String()),
    FromCountry: t.Optional(t.String()),
    FromState: t.Optional(t.String()),
    FromCity: t.Optional(t.String()),
    FromZip: t.Optional(t.String()),
  }),
  getApiV1LivechatConfigRoutingHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatConfigRoutingResponse200: t.Object({
    config: t.Optional(
      t.Object({
        previewRoom: t.Optional(t.Boolean()),
        showConnecting: t.Optional(t.Boolean()),
        showQueue: t.Optional(t.Boolean()),
        showQueueLink: t.Optional(t.Boolean()),
        returnQueue: t.Optional(t.Boolean()),
        enableTriggerAction: t.Optional(t.Boolean()),
        autoAssignAgent: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatConfigRoutingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTriggersQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatTriggersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatTriggersResponse200: t.Object({
    triggers: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          runOnce: t.Optional(t.Boolean()),
          conditions: t.Optional(
            t.Array(t.Object({ name: t.Optional(t.String()), value: t.Optional(t.String()) })),
          ),
          actions: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String()),
                params: t.Optional(
                  t.Object({ sender: t.Optional(t.String()), msg: t.Optional(t.String()) }),
                ),
              }),
            ),
          ),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatTriggersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTriggersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTriggersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatTriggersBody: t.Object({
    _id: t.Optional(
      t.String({
        example: '65fa8f42482d68e364',
        description: 'If you want to update a trigger, enter the trigger ID.',
      }),
    ),
    name: t.String({ example: 'test-trigger', description: 'Enter a name for the trigger.' }),
    description: t.String({
      example: 'Test trigger with the endpoint.',
      description: 'Enter a description for the trigger.',
    }),
    enabled: t.Boolean({
      description: 'Whether the trigger is enabled for use or not.',
      default: true,
    }),
    runOnce: t.Boolean({
      description: 'Whether the trigger will be run only once for each visitor.',
      default: false,
    }),
    conditions: t.Array(
      t.Object({
        name: t.Optional(
          t.String({
            description:
              'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
          }),
        ),
        value: t.Optional(
          t.Union([t.Number(), t.String()], {
            description:
              'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
          }),
        ),
      }),
      { description: 'Enter the conditions for the trigger to execute.' },
    ),
    actions: t.Array(
      t.Object({
        name: t.Optional(
          t.String({
            description:
              'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
          }),
        ),
        params: t.Optional(
          t.Object(
            {
              sender: t.Optional(
                t.String({
                  description:
                    'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                }),
              ),
              name: t.Optional(
                t.String({
                  description:
                    'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                }),
              ),
              msg: t.Optional(
                t.String({
                  description:
                    'Enter a message for the visitor, if the action `name` is `send-message`.',
                }),
              ),
              serviceUrl: t.Optional(
                t.String({
                  example: 'http://localhost:3000/api/vX',
                  description:
                    'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                }),
              ),
              serviceTimeout: t.Optional(
                t.Number({
                  example: 5000,
                  description:
                    'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                }),
              ),
              serviceFallbackMessage: t.Optional(
                t.String({
                  example: 'Were sorry, we cannot complete your request',
                  description:
                    'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                }),
              ),
            },
            { description: 'Enter the parameter values for the trigger action.' },
          ),
        ),
      }),
      { description: 'The actions that take place once the trigger is executed.' },
    ),
  }),
  postApiV1LivechatTriggersResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatTriggersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTriggersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTriggersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatTriggersIdParams: t.Object({ _id: t.String() }),
  getApiV1LivechatTriggersIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatTriggersIdResponse200: t.Object({
    trigger: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        runOnce: t.Optional(t.Boolean()),
        conditions: t.Optional(
          t.Array(t.Object({ name: t.Optional(t.String()), value: t.Optional(t.String()) })),
        ),
        actions: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String()),
              params: t.Optional(
                t.Object({ sender: t.Optional(t.String()), msg: t.Optional(t.String()) }),
              ),
            }),
          ),
        ),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatTriggersIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTriggersIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatTriggersIdParams: t.Object({ _id: t.String() }),
  deleteApiV1LivechatTriggersIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatTriggersIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatTriggersIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatTriggersIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTriggersExternalServiceTestHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatTriggersExternalServiceTestBody: t.Object({
    webhookUrl: t.String({
      example: 'https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23',
      description: 'Enter the external webhook URL.',
    }),
    timeout: t.String({
      example: '10000',
      description:
        'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
    }),
    fallbackMessage: t.String({
      description: 'Enter the message to send after the timeout ends.',
      default: 'Request timeout',
    }),
  }),
  postApiV1LivechatTriggersExternalServiceTestResponse200: t.Object({
    triggerId: t.Optional(t.String()),
    response: t.Optional(
      t.Object({
        statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        contents: t.Optional(
          t.Array(
            t.Object({
              msg: t.Optional(t.String()),
              order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatTriggersExternalServiceTestResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatTriggersExternalServiceTestResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatMonitorsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    text: t.Optional(t.String()),
  }),
  getApiV1LivechatMonitorsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatMonitorsResponse200: t.Object({
    monitors: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          emails: t.Optional(
            t.Array(
              t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
            ),
          ),
          status: t.Optional(t.String()),
          name: t.Optional(t.String()),
          statusLivechat: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatMonitorsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatMonitorsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatMonitorsUsernameParams: t.Object({ username: t.String() }),
  getApiV1LivechatMonitorsUsernameHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatMonitorsUsernameResponse200: t.Object({
    _id: t.Optional(t.String()),
    username: t.Optional(t.String()),
    emails: t.Optional(
      t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
    ),
    status: t.Optional(t.String()),
    name: t.Optional(t.String()),
    statusLivechat: t.Optional(t.String()),
    livechat: t.Optional(t.Object({ maxNumberSimultaneousChat: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatMonitorsUsernameResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatMonitorsUsernameResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatMonitorsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatMonitorsDeleteBody: t.Object({
    username: t.String({
      example: 'test.user',
      description: 'Enter the username that you want to remove as the monitor.',
    }),
  }),
  postApiV1LivechatMonitorsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatMonitorsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatMonitorsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatMonitorsCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatMonitorsCreateBody: t.Object({
    username: t.String({
      example: 'test.user',
      description: 'Enter the username that you want to add as monitor.',
    }),
  }),
  postApiV1LivechatMonitorsCreateResponse200: t.Object({
    _id: t.Optional(t.String()),
    username: t.Optional(t.String()),
    roles: t.Optional(t.Array(t.String())),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatMonitorsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatMonitorsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    text: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatPrioritiesResponse200: t.Object({
    priorities: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          i18n: t.Optional(t.String()),
          sortItem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          dirty: t.Optional(t.Boolean()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatPrioritiesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesPriorityIdParams: t.Object({ priorityId: t.String() }),
  getApiV1LivechatPrioritiesPriorityIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatPrioritiesPriorityIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    i18n: t.Optional(t.String()),
    sortItem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dirty: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatPrioritiesPriorityIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesPriorityIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatPrioritiesPriorityIdParams: t.Object({ priorityId: t.String() }),
  putApiV1LivechatPrioritiesPriorityIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putApiV1LivechatPrioritiesPriorityIdBody: t.Object({
    name: t.String({ description: 'The name of the priority.' }),
  }),
  putApiV1LivechatPrioritiesPriorityIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  putApiV1LivechatPrioritiesPriorityIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatPrioritiesPriorityIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1LivechatPrioritiesPriorityIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatPrioritiesResetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatPrioritiesResetResponse200: t.Object({
    reset: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatPrioritiesResetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postLivechatPrioritiesResetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postLivechatPrioritiesResetResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postLivechatPrioritiesResetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postLivechatPrioritiesResetResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatTagsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    text: t.Optional(t.String()),
    department: t.Optional(t.String()),
    viewAll: t.Optional(t.Boolean()),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatTagsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LivechatTagsResponse200: t.Object({
    tags: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          departments: t.Optional(t.Array(t.String())),
          _updatedAt: t.Optional(t.String()),
          description: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatTagsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTagsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatTagsTagIdParams: t.Object({ tagId: t.String() }),
  getApiV1LivechatTagsTagIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatTagsTagIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departments: t.Optional(t.Array(t.String())),
    _updatedAt: t.Optional(t.String()),
    description: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatTagsTagIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatTagsTagIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatTagsTagIdResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTagsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatTagsDeleteBody: t.Object({
    id: t.String({
      example: '682223ba30c9c71254e46012',
      description: 'Enter the tag ID that you want to delete.',
    }),
  }),
  postApiV1LivechatTagsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatTagsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTagsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTagsSaveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatTagsSaveBody: t.Object({
    tagData: t.Object({
      name: t.Optional(t.String({ example: 'Support', description: 'Enter a name for the tag.' })),
      description: t.Optional(
        t.String({ example: 'Tag for support team', description: "Enter the tag's description." }),
      ),
    }),
    tagDepartments: t.Optional(
      t.Array(t.String({ example: '["68304887113ac52640bc1ca6"]' }), {
        description: 'Enter the department IDs that can use this tag.',
      }),
    ),
    _id: t.Optional(
      t.String({
        example: '69536b596ff48667974be868',
        description: 'Use this parameter to update an existing tag.',
      }),
    ),
  }),
  postApiV1LivechatTagsSaveResponse200: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departments: t.Optional(t.Array(t.String())),
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatTagsSaveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatTagsSaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsQuery: t.Object({
    text: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatUnitsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LivechatUnitsResponse200: t.Object({
    units: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          visibility: t.Optional(t.String()),
          type: t.Optional(t.String()),
          numMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1LivechatUnitsBody: t.Object({
    unitData: t.Object(
      {
        name: t.String({
          example: 'unitxx2',
          description: 'The name of the unit that you are creating.',
        }),
        visibility: t.String({
          description: 'The visibility of the unit. For example, `public` or `private`.',
        }),
      },
      { description: 'The object containing the unit information.' },
    ),
    unitMonitors: t.Array(
      t.Object({
        monitorId: t.String({
          example: 'GT67Tv6x5p5y5xZWN',
          description: 'The monitor ID that you want to add to the unit.',
        }),
        username: t.String({ example: 'testerio', description: 'The user name of the monitor.' }),
      }),
      { description: 'The object containing the unit monitors information.' },
    ),
    unitDepartments: t.Array(
      t.Object({
        departmentId: t.String({
          example: 'CgM4vfNNtj8t4QEMd',
          description: 'The department ID that you want to add to the unit.',
        }),
      }),
      { description: 'The object containing the department information.' },
    ),
  }),
  postApiV1LivechatUnitsResponse200: t.Object({
    name: t.Optional(t.String()),
    visibility: t.Optional(t.String()),
    type: t.Optional(t.String()),
    numMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    _updatedAt: t.Optional(t.String()),
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatUnitsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdParams: t.Object({ unitId: t.String() }),
  getApiV1LivechatUnitsUnitIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUnitsUnitIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    visibility: t.Optional(t.String()),
    type: t.Optional(t.String()),
    numMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    _updatedAt: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsUnitIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsIdParams: t.Object({ unitId: t.String() }),
  postApiV1LivechatUnitsIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatUnitsIdBody: t.Object({
    unitData: t.Object(
      {
        name: t.String({ description: 'The name of the unit that you are creating.' }),
        visibility: t.String({
          description: 'The visibility of the unit. For example, `public` or `private`.',
        }),
      },
      { description: 'The object containing the unit data.' },
    ),
    unitMonitors: t.Array(
      t.Object({
        monitorId: t.String({ description: 'The monitor ID that you want to add to the unit.' }),
        username: t.String({ description: 'The user name of the monitor.' }),
      }),
      { description: 'The object containing the unit monitors information.' },
    ),
    unitDepartments: t.Array(
      t.Object({
        departmentId: t.String({
          description: 'The department ID that you want to add to the unit.',
        }),
      }),
      { description: 'The object containing the department information.' },
    ),
  }),
  postApiV1LivechatUnitsIdResponse200: t.Object({
    name: t.Optional(t.String()),
    visibility: t.Optional(t.String()),
    type: t.Optional(t.String()),
    numMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    numDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    _updatedAt: t.Optional(t.String()),
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatUnitsIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatUnitsIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatUnitsIdParams: t.Object({ unitId: t.String() }),
  deleteApiV1LivechatUnitsIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatUnitsIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatUnitsIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatUnitsIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdMonitorsParams: t.Object({ unitId: t.String() }),
  getApiV1LivechatUnitsUnitIdMonitorsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUnitsUnitIdMonitorsResponse200: t.Object({
    monitors: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          monitorId: t.Optional(t.String()),
          unitId: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          username: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsUnitIdMonitorsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdMonitorsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableParams: t.Object({ unitId: t.String() }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    text: t.Optional(t.String()),
    onlyMyDepartments: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          showOnRegistration: t.Optional(t.Boolean()),
          showOnOfflineForm: t.Optional(t.Boolean()),
          requestTagBeforeClosingChat: t.Optional(t.Boolean()),
          email: t.Optional(t.String()),
          chatClosingTags: t.Optional(t.Array(t.Object({}))),
          offlineMessageChannelName: t.Optional(t.String()),
          abandonedRoomsCloseCustomMessage: t.Optional(t.String()),
          waitingQueueMessage: t.Optional(t.String()),
          departmentsAllowedToForward: t.Optional(t.Array(t.Object({}))),
          fallbackForwardDepartment: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          ancestors: t.Optional(t.Array(t.String())),
          parentId: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailableResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsParams: t.Object({ unitId: t.String() }),
  getApiV1LivechatUnitsUnitIdDepartmentsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsResponse200: t.Object({
    departments: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          showOnRegistration: t.Optional(t.Boolean()),
          showOnOfflineForm: t.Optional(t.Boolean()),
          requestTagBeforeClosingChat: t.Optional(t.Boolean()),
          email: t.Optional(t.String()),
          chatClosingTags: t.Optional(t.Array(t.String())),
          offlineMessageChannelName: t.Optional(t.String()),
          maxNumberSimultaneousChat: t.Optional(t.String()),
          visitorInactivityTimeoutInSeconds: t.Optional(t.String()),
          abandonedRoomsCloseCustomMessage: t.Optional(t.String()),
          waitingQueueMessage: t.Optional(t.String()),
          departmentsAllowedToForward: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          numAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ancestors: t.Optional(t.Array(t.String())),
          parentId: t.Optional(t.String()),
          fallbackForwardDepartment: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatUnitsUnitIdDepartmentsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          label: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatusResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQuery: t.Object({
    start: t.String(),
    end: t.String(),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          label: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    unspecified: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          label: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    unspecified: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTagsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          label: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    unspecified: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceQuery: t.Object({
    start: t.String({ example: '2025-06-01' }),
    end: t.String({ example: '2025-12-01' }),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          label: t.Optional(t.String()),
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySourceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatSlaQuery: t.Object({
    text: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1LivechatSlaHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1LivechatSlaResponse200: t.Object({
    sla: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          description: t.Optional(t.String()),
          dueTimeInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatSlaResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatSlaResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatSlaHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1LivechatSlaBody: t.Object({
    name: t.String({ description: 'The name of the SLA policy.' }),
    description: t.String({ description: 'The SLA description.' }),
    dueTimeInMinutes: t.Integer({ maximum: 9007199254740991, description: 'The SLA due time.' }),
  }),
  postApiV1LivechatSlaResponse200: t.Object({
    sla: t.Optional(
      t.Object({
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        dueTimeInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatSlaResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatSlaResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatSlaResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatSlaSlaIdParams: t.Object({ slaId: t.String() }),
  getApiV1LivechatSlaSlaIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatSlaSlaIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    dueTimeInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    _updatedAt: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatSlaSlaIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatSlaSlaIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatSlaSlaIdParams: t.Object({ slaId: t.String() }),
  putApiV1LivechatSlaSlaIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putApiV1LivechatSlaSlaIdResponse200: t.Object({
    sla: t.Optional(
      t.Object({
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        dueTimeInMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        _updatedAt: t.Optional(t.String()),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  putApiV1LivechatSlaSlaIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatSlaSlaIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1LivechatSlaSlaIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1LivechatSlaSlaIdParams: t.Object({ slaId: t.String() }),
  deleteApiV1LivechatSlaSlaIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1LivechatSlaSlaIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1LivechatSlaSlaIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1LivechatSlaSlaIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatVisitorBody: t.Object({
    visitor: t.Object(
      {
        name: t.Optional(t.String({ description: "The visitor's name." })),
        email: t.Optional(t.String({ description: "The visitor's email." })),
        department: t.Optional(
          t.String({ description: 'The department that the visitor wants to register to.' }),
        ),
        token: t.String({ description: 'Enter a random unique string as the visitor token.' }),
        phone: t.Optional(t.String({ description: "The visitor's phone number." })),
        username: t.Optional(t.String({ description: "The agent's username." })),
        customFields: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(t.String({ example: 'address' })),
              value: t.Optional(t.String({ example: 'Rocket.Chat street' })),
              overwrite: t.Optional(t.Boolean()),
            }),
            {
              description:
                'Enter the custom field key, value, and whether you want to overwrite this information.',
            },
          ),
        ),
      },
      { description: 'Enter the body parameters in the `visitor` object.' },
    ),
  }),
  postApiV1LivechatVisitorResponse200: t.Object({
    visitor: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        status: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        phone: t.Optional(t.Array(t.Object({ phoneNumber: t.Optional(t.String()) }))),
        token: t.Optional(t.String()),
        visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        department: t.Optional(t.String()),
        externalIds: t.Optional(
          t.Array(
            t.Object({
              appId: t.Optional(
                t.String({
                  description: 'ID of the omnichannel app that registered this identifier.',
                }),
              ),
              entityId: t.Optional(
                t.String({ description: 'External identifier value (e.g. Meta BSUID).' }),
              ),
              metadata: t.Optional(
                t.Object(
                  {},
                  { description: 'Optional app-specific metadata (e.g. WhatsApp username).' },
                ),
              ),
            }),
            {
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            },
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatVisitorResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorTokenParams: t.Object({ token: t.String() }),
  getApiV1LivechatVisitorTokenResponse200: t.Object({
    visitor: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        token: t.Optional(t.String()),
        phone: t.Optional(t.Array(t.Object({ phoneNumber: t.Optional(t.String()) }))),
        visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        name: t.Optional(t.String()),
        livechatData: t.Optional(t.Object({ address: t.Optional(t.String()) })),
        externalIds: t.Optional(
          t.Array(
            t.Object({
              appId: t.Optional(
                t.String({
                  description: 'ID of the omnichannel app that registered this identifier.',
                }),
              ),
              entityId: t.Optional(
                t.String({ description: 'External identifier value (e.g. Meta BSUID).' }),
              ),
              metadata: t.Optional(
                t.Object(
                  {},
                  { description: 'Optional app-specific metadata (e.g. WhatsApp username).' },
                ),
              ),
            }),
            {
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            },
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  deleteApiV1LivechatVisitorTokenParams: t.Object({ token: t.String() }),
  deleteApiV1LivechatVisitorTokenResponse200: t.Object({
    visitor: t.Optional(t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorInfoQuery: t.Object({ visitorId: t.String() }),
  getApiV1LivechatVisitorInfoHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorInfoResponse200: t.Object({
    visitor: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        status: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        phone: t.Optional(t.Array(t.Object({ phoneNumber: t.Optional(t.String()) }))),
        visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
        department: t.Optional(t.String()),
        externalIds: t.Optional(
          t.Array(
            t.Object({
              appId: t.Optional(
                t.String({
                  description: 'ID of the omnichannel app that registered this identifier.',
                }),
              ),
              entityId: t.Optional(
                t.String({ description: 'External identifier value (e.g. Meta BSUID).' }),
              ),
              metadata: t.Optional(
                t.Object(
                  {},
                  { description: 'Optional app-specific metadata (e.g. WhatsApp username).' },
                ),
              ),
            }),
            {
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            },
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorInfoResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorTokenRoomParams: t.Object({ token: t.String() }),
  getApiV1LivechatVisitorTokenRoomHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorTokenRoomResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          cl: t.Optional(t.Boolean()),
          servedBy: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              ts: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorTokenRoomResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsSearchQuery: t.Object({
    term: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatVisitorsSearchHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorsSearchResponse200: t.Object({
    visitors: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
          visitorEmails: t.Optional(t.Array(t.Object({ address: t.Optional(t.String()) }))),
          lastChat: t.Optional(
            t.Object({ _id: t.Optional(t.String()), ts: t.Optional(t.String()) }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorsSearchResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsPagesVisitedRoomIdParams: t.Object({ roomId: t.String() }),
  getApiV1LivechatVisitorsPagesVisitedRoomIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorsPagesVisitedRoomIdResponse200: t.Object({
    pages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          groupable: t.Optional(t.Boolean()),
          navigation: t.Optional(
            t.Object({
              page: t.Optional(
                t.Object({
                  change: t.Optional(t.String()),
                  title: t.Optional(t.String()),
                  location: t.Optional(t.Object({ href: t.Optional(t.String()) })),
                }),
              ),
              token: t.Optional(t.String()),
            }),
          ),
          expireAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
          rid: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorsPagesVisitedRoomIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdParams: t.Object({
    roomId: t.String(),
    visitorId: t.String(),
  }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdResponse200: t.Object({
    history: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          lm: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          t: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          v: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              status: t.Optional(t.String()),
              lastMessageTs: t.Optional(t.String()),
            }),
          ),
          cl: t.Optional(t.Boolean()),
          open: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          departmentAncestors: t.Optional(t.Array(t.String())),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              alias: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              unread: t.Optional(t.Boolean()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
              newRoom: t.Optional(t.Boolean()),
              showConnecting: t.Optional(t.Boolean()),
            }),
          ),
          metrics: t.Optional(
            t.Object({
              reaction: t.Optional(
                t.Object({
                  fd: t.Optional(t.String()),
                  ft: t.Optional(t.Number()),
                  tt: t.Optional(t.Number()),
                }),
              ),
              response: t.Optional(
                t.Object({
                  avg: t.Optional(t.Number()),
                  fd: t.Optional(t.String()),
                  ft: t.Optional(t.Number()),
                  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  tt: t.Optional(t.Number()),
                }),
              ),
              v: t.Optional(t.Object({ lq: t.Optional(t.String()) })),
            }),
          ),
          waitingResponse: t.Optional(t.Boolean()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdParams: t.Object({
    roomId: t.String(),
    visitorId: t.String(),
  }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    searchText: t.Optional(t.String()),
    closedChatsOnly: t.Optional(t.String()),
    servedChatsOnly: t.Optional(t.String()),
    source: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdResponse200: t.Object({
    history: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          fname: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          v: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              status: t.Optional(t.String()),
              lastMessageTs: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsAutocompleteQuery: t.Object({ selector: t.String() }),
  getApiV1LivechatVisitorsAutocompleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatVisitorsAutocompleteResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
          custom_name: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatVisitorsAutocompleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatVisitorsAutocompleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatVisitorsStatusBody: t.Object({
    token: t.String({ example: '54fc5544030bcecda0533', description: 'The visitor token.' }),
    status: t.String({
      example: 'busy',
      description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
    }),
  }),
  postApiV1LivechatVisitorsStatusResponse200: t.Object({
    token: t.Optional(t.String()),
    status: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatVisitorsStatusResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesQuery: t.Object({
    shortcut: t.Optional(t.String()),
    text: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    departmentId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    createdBy: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1CannedResponsesResponse200: t.Object({
    cannedResponses: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          shortcut: t.Optional(t.String()),
          text: t.Optional(t.String()),
          scope: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _createdAt: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          tags: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CannedResponsesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CannedResponsesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CannedResponsesBody: t.Object({
    shortcut: t.String({ description: 'The shortcut to trigger the message snippet.' }),
    text: t.String({ description: 'The message snippet.' }),
    scope: t.String({
      description: 'The scope of the canned response. It can either be global, user or department.',
    }),
    tags: t.Optional(t.Array(t.String(), { description: 'The tags for your canned response.' })),
    departmentId: t.Optional(
      t.String({
        description:
          'The departmentId where the canned response belongs to. It is required if the scope is department.',
      }),
    ),
    _id: t.Optional(t.String({ description: "The canned response's ID." })),
  }),
  postApiV1CannedResponsesResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CannedResponsesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CannedResponsesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CannedResponsesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesGetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CannedResponsesGetResponse200: t.Object({
    responses: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          shortcut: t.Optional(t.String()),
          text: t.Optional(t.String()),
          scope: t.Optional(t.String()),
          departmentId: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _createdAt: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CannedResponsesGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesGetResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesIdParams: t.Object({ _id: t.String() }),
  getApiV1CannedResponsesIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CannedResponsesIdResponse200: t.Object({
    cannedResponse: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        shortcut: t.Optional(t.String()),
        text: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _createdAt: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CannedResponsesIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CannedResponsesIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1CannedResponsesIdParams: t.Object({ _id: t.String() }),
  deleteApiV1CannedResponsesIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1CannedResponsesIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1CannedResponsesIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LivechatMessageBody: t.Object({
    token: t.String({ example: 'iNKE8a6k6cjbqWhWd', description: 'The visitor token.' }),
    rid: t.String({ example: 'zRAeTszXor8CCPceB', description: 'The room ID.' }),
    msg: t.String({ example: 'Hello World!', description: 'The message to send to the visitor.' }),
    _id: t.Optional(
      t.String({
        example: 'abcdje928390',
        description:
          'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
      }),
    ),
    agent: t.Optional(
      t.Object(
        { agentId: t.Optional(t.String()), username: t.Optional(t.String()) },
        {
          description:
            'Enter the ID and the username of the agent to whom you want to send the message.',
        },
      ),
    ),
  }),
  postApiV1LivechatMessageResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        token: t.Optional(t.String()),
        alias: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        _updatedAt: t.Optional(t.String()),
        urls: t.Optional(t.Array(t.Object({}))),
        mentions: t.Optional(t.Array(t.Object({}))),
        channels: t.Optional(t.Array(t.Object({}))),
        md: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              value: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) })),
              ),
            }),
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatMessagesBody: t.Object({
    visitor: t.Object({ token: t.Optional(t.String()) }, { description: 'The vistor token.' }),
    messages: t.Array(t.Object({ msg: t.Optional(t.String()) }), {
      description: 'The array of messages.',
    }),
  }),
  postApiV1LivechatMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          username: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatMessageIdParams: t.Object({ _id: t.String() }),
  getApiV1LivechatMessageIdQuery: t.Object({ token: t.String(), rid: t.String() }),
  getApiV1LivechatMessageIdResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        token: t.Optional(t.String()),
        alias: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        unread: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        urls: t.Optional(t.Array(t.Object({}))),
        mentions: t.Optional(t.Array(t.Object({}))),
        channels: t.Optional(t.Array(t.Object({}))),
        md: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              value: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) })),
              ),
            }),
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatMessageIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1LivechatMessageIdParams: t.Object({ _id: t.String() }),
  putApiV1LivechatMessageIdBody: t.Object({
    token: t.Optional(
      t.String({ example: 'iNKE8a6k6cjbqWhWd', description: 'The visitor token.' }),
    ),
    rid: t.Optional(t.String({ example: 'zRAeTszXor8CCPceB', description: 'The room ID.' })),
    msg: t.Optional(
      t.String({
        example: 'editing a livechat message...',
        description: 'The updated message that you want to send.',
      }),
    ),
  }),
  putApiV1LivechatMessageIdResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        ls: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  deleteApiV1LivechatMessageIdParams: t.Object({ _id: t.String() }),
  deleteApiV1LivechatMessageIdBody: t.Object({
    token: t.String({ description: 'The visitor token.' }),
    rid: t.String({ description: 'The room ID.' }),
  }),
  deleteApiV1LivechatMessageIdResponse200: t.Object({
    message: t.Optional(t.Object({ _id: t.Optional(t.String()), ls: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  deleteApiV1LivechatMessageIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatMessagesHistoryRidParams: t.Object({ rid: t.String() }),
  getApiV1LivechatMessagesHistoryRidQuery: t.Object({
    token: t.String(),
    ls: t.Optional(t.Unknown()),
    end: t.Optional(t.Unknown()),
    limit: t.Optional(t.Number()),
  }),
  getApiV1LivechatMessagesHistoryRidResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          token: t.Optional(t.String()),
          alias: t.Optional(t.String()),
          ls: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          _updatedAt: t.Optional(t.String()),
          editedAt: t.Optional(t.String()),
          editedBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          urls: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatMessagesHistoryRidResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LivechatOfflineMessageBody: t.Object({
    name: t.String({ description: 'Message name.' }),
    email: t.String({ description: 'The visitor email.' }),
    message: t.String({ description: 'Message text.' }),
    department: t.String({ description: 'The department name.' }),
    host: t.String({ description: 'The username of the agent.' }),
  }),
  postApiV1LivechatOfflineMessageResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LivechatOfflineMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1LivechatRidMessagesParams: t.Object({ rid: t.String() }),
  getApiV1LivechatRidMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    searchTerm: t.Optional(t.String()),
  }),
  getApiV1LivechatRidMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1LivechatRidMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          groupable: t.Optional(t.Boolean()),
          file: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              type: t.Optional(t.String()),
              size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              format: t.Optional(t.String()),
            }),
          ),
          files: t.Optional(
            t.Array(
              t.Object({
                _id: t.Optional(t.String()),
                name: t.Optional(t.String()),
                type: t.Optional(t.String()),
                size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                format: t.Optional(t.String()),
              }),
            ),
          ),
          attachments: t.Optional(
            t.Array(
              t.Object({
                title: t.Optional(t.String()),
                title_link: t.Optional(t.String()),
                title_link_download: t.Optional(t.Boolean()),
                image_dimensions: t.Optional(
                  t.Object({
                    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  }),
                ),
                image_preview: t.Optional(t.String()),
                image_url: t.Optional(t.String()),
                image_type: t.Optional(t.String()),
                image_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                type: t.Optional(t.String()),
                description: t.Optional(t.String()),
              }),
            ),
          ),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          urls: t.Optional(t.Array(t.Object({}))),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          md: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                value: t.Optional(
                  t.Array(
                    t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                  ),
                ),
              }),
            ),
          ),
          token: t.Optional(t.String()),
          alias: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1LivechatRidMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1LivechatRidMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OmnichannelIntegrationsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OmnichannelIntegrationsBody: t.Object({
    LivechatWebhookUrl: t.Optional(
      t.String({ description: 'The destination webhook URL where the data will be sent.' }),
    ),
    LivechatSecretToken: t.Optional(
      t.String({ description: 'A secret token that can be used to verify the webhook.' }),
    ),
    LivechatHttpTimeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The request timeout value' }),
    ),
    LivechatWebhookOnStart: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
      }),
    ),
    LivechatWebhookOnClose: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
      }),
    ),
    LivechatWebhookOnChatTaken: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
      }),
    ),
    LivechatWebhookOnChatQueued: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
      }),
    ),
    LivechatWebhookOnForward: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
      }),
    ),
    LivechatWebhookOnOfflineMsg: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
      }),
    ),
    LivechatWebhookOnVisitorMessage: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
      }),
    ),
    LivechatWebhookOnAgentMessage: t.Optional(
      t.Boolean({
        description:
          'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
      }),
    ),
  }),
  postApiV1OmnichannelIntegrationsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1LivechatWebhookTestHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LivechatWebhookTestResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
