import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StartParamsSchema = v.string()
export const EndParamsSchema = v.string()
export const DepartmentIdParamsSchema = v.string()
export const AuthTokenParamsSchema = v.string()
export const UserIdParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CountParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SortParamsSchema = v.any()

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const PermissionErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
      ),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
export const StartendErrorResponse = {
  description: 'Bad Request',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
      ),
      examples: {
        'Example 1': {
          value: {
            success: false,
            error: "must have required property 'start' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 2': {
          value: { success: false, error: 'The "start" query parameter must be a valid date.' },
        },
        'Example 3': {
          value: {
            success: false,
            error: "must have required property 'end' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 4': {
          value: { success: false, error: 'The "end" query parameter must be a valid date.' },
        },
      },
    },
  },
}

export const getApiV1LivechatUsersTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      onlyAvailable: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showIdleAgents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      excludeId: v.string(),
      text: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      users: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            status: v.string(),
            statusLivechat: v.string(),
            name: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
            livechat: v.string(),
            departments: v.array(v.string()),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1LivechatUsersTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    username: v.pipe(v.string(), v.description('The user name that you want to register.')),
  }),
  response: v.partial(
    v.object({
      user: v.partial(v.object({ _id: v.string(), username: v.string() })),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: v.object({ type: v.string(), _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      user: v.partial(
        v.object({
          _id: v.string(),
          username: v.string(),
          name: v.string(),
          status: v.string(),
          statusLivechat: v.string(),
          emails: v.array(v.partial(v.object({ address: v.string(), verified: v.string() }))),
          livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: v.object({ type: v.string(), _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatAgentInfoRidTokenHandler = defineHandler({
  param: v.object({ rid: v.string(), token: v.string() }),
  response: v.partial(
    v.object({
      agent: v.partial(
        v.object({
          _id: v.string(),
          emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
          status: v.string(),
          name: v.string(),
          username: v.string(),
          livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAgentNextTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  response: v.partial(
    v.object({
      agent: v.partial(
        v.object({
          _id: v.string(),
          emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
          name: v.string(),
          username: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatAgentsSaveInfoHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    agentId: v.pipe(v.string(), v.description("Enter the agent's ID.")),
    agentData: v.pipe(v.object({}), v.description('Enter the agent data that you want to update.')),
    agentDepartments: v.pipe(
      v.array(v.string()),
      v.description(
        "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatAgentStatusHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.partial(
    v.object({
      agentId: v.pipe(
        v.string(),
        v.description(
          'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
        ),
        v.metadata({ examples: ['J6Q87AnWP5aNc9xhx'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ status: v.string(), success: v.boolean() })),
})

export const getApiV1OmnichannelContactHandler = defineHandler({
  query: v.object({ contactId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      contact: v.nullable(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            status: v.string(),
            ts: v.string(),
            _updatedAt: v.string(),
            department: v.string(),
            name: v.string(),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
            livechatData: v.object({}),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1OmnichannelContactHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    token: v.pipe(
      v.string(),
      v.description(
        'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The contact name.')),
    email: v.optional(v.pipe(v.string(), v.description('The contact email.'))),
    phone: v.optional(v.pipe(v.string(), v.description('The contact phone number.'))),
    contactManager: v.optional(
      v.pipe(
        v.partial(v.object({ username: v.string() })),
        v.description("The contact manager's user name."),
      ),
    ),
  }),
  response: v.partial(v.object({ contact: v.string(), success: v.boolean() })),
})

export const getApiV1OmnichannelContactSearchHandler = defineHandler({
  query: v.partial(v.object({ email: v.string(), phone: v.string(), custom: v.string() })),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      contact: v.partial(
        v.object({
          _id: v.string(),
          username: v.string(),
          status: v.string(),
          ts: v.string(),
          _updatedAt: v.string(),
          department: v.string(),
          name: v.string(),
          visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
          lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
          livechatData: v.partial(v.object({ hobby: v.string() })),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1OmnichannelContactsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description("The contact's name.")),
    phones: v.pipe(
      v.array(v.string()),
      v.description("An array of the contact's phone number(s)."),
    ),
    emails: v.pipe(
      v.array(v.string()),
      v.description("An array of the contact's email address(es)."),
    ),
    customFields: v.optional(v.pipe(v.object({}), v.description('The custom fields.'))),
    contactManager: v.optional(v.pipe(v.string(), v.description("The contact manager's ID."))),
  }),
  response: v.partial(v.object({ contactId: v.string(), success: v.boolean() })),
})

export const postApiV1OmnichannelContactsUpdateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({}),
  response: v.partial(
    v.object({
      contact: v.partial(
        v.object({
          _id: v.string(),
          createdAt: v.string(),
          name: v.string(),
          emails: v.array(v.partial(v.object({ address: v.string() }))),
          phones: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
          channels: v.array(
            v.partial(
              v.object({
                name: v.string(),
                visitor: v.partial(
                  v.object({
                    visitorId: v.string(),
                    source: v.partial(v.object({ type: v.string() })),
                  }),
                ),
                blocked: v.boolean(),
                verified: v.boolean(),
                details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
              }),
            ),
          ),
          customFields: v.partial(v.object({})),
          unknown: v.boolean(),
          preRegistration: v.boolean(),
          _updatedAt: v.string(),
          conflictingFields: v.array(v.partial(v.object({}))),
          lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
          contactManager: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1OmnichannelContactsConflictsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    contactId: v.pipe(v.string(), v.description("The contact's ID.")),
    name: v.optional(v.pipe(v.string(), v.description("The contact's name."))),
    customFields: v.optional(
      v.pipe(
        v.partial(v.object({ field1: v.string(), field2: v.string() })),
        v.description('You can enter custom fields if you have created any.'),
      ),
    ),
    contactManager: v.optional(
      v.pipe(v.string(), v.description("The contact's assigned agent or manager.")),
    ),
    wipeConflicts: v.optional(
      v.pipe(
        v.boolean(),
        v.description('To overwrite the old data with the new details, enter `true`.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          _id: v.string(),
          createdAt: v.string(),
          name: v.string(),
          channels: v.array(
            v.partial(
              v.object({
                name: v.string(),
                visitor: v.partial(
                  v.object({
                    visitorId: v.string(),
                    source: v.partial(v.object({ type: v.string() })),
                  }),
                ),
                blocked: v.boolean(),
                verified: v.boolean(),
                details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                field: v.string(),
                value: v.string(),
                verifiedAt: v.string(),
              }),
            ),
          ),
          customFields: v.partial(v.object({ field1: v.string(), field2: v.string() })),
          unknown: v.boolean(),
          preRegistration: v.boolean(),
          _updatedAt: v.string(),
          lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
          activity: v.array(v.string()),
          emails: v.array(v.partial(v.object({ address: v.string() }))),
          phones: v.array(v.partial(v.object({}))),
          conflictingFields: v.array(v.partial(v.object({}))),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1OmnichannelContactsGetHandler = defineHandler({
  query: v.object({
    contactId: v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      contact: v.partial(
        v.object({
          _id: v.string(),
          createdAt: v.string(),
          name: v.string(),
          channels: v.array(
            v.partial(
              v.object({
                name: v.string(),
                visitor: v.partial(
                  v.object({
                    visitorId: v.string(),
                    source: v.partial(v.object({ type: v.string() })),
                  }),
                ),
                blocked: v.boolean(),
                verified: v.boolean(),
                details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                field: v.string(),
                value: v.string(),
                verifiedAt: v.string(),
              }),
            ),
          ),
          customFields: v.partial(
            v.object({ 'social-number': v.string(), address: v.string(), 'zip-code': v.string() }),
          ),
          unknown: v.boolean(),
          _updatedAt: v.string(),
          lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
          conflictingFields: v.array(v.partial(v.object({}))),
          emails: v.array(v.partial(v.object({ address: v.string() }))),
          contactManager: v.string(),
          phones: v.array(v.partial(v.object({}))),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1OmnichannelContactsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      searchText: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
      unknown: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      contacts: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            createdAt: v.string(),
            name: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string() }))),
            phones: v.array(v.partial(v.object({}))),
            channels: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  visitor: v.partial(
                    v.object({
                      visitorId: v.string(),
                      source: v.partial(v.object({ type: v.string() })),
                    }),
                  ),
                  blocked: v.boolean(),
                  verified: v.boolean(),
                  details: v.partial(v.object({ type: v.string(), destination: v.string() })),
                  lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
                }),
              ),
            ),
            customFields: v.partial(v.object({ 'social-number': v.string() })),
            unknown: v.boolean(),
            _updatedAt: v.string(),
            conflictingFields: v.array(v.partial(v.object({}))),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            contactManager: v.partial(
              v.object({ _id: v.string(), name: v.string(), username: v.string() }),
            ),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1OmnichannelContactsChannelsHandler = defineHandler({
  query: v.object({
    contactId: v.pipe(v.string(), v.metadata({ examples: ['673653b997f0fbcd657f0ebf'] })),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      channels: v.array(
        v.partial(
          v.object({
            name: v.string(),
            visitor: v.partial(
              v.object({
                visitorId: v.string(),
                source: v.partial(v.object({ type: v.string() })),
              }),
            ),
            blocked: v.boolean(),
            verified: v.boolean(),
            details: v.partial(v.object({ type: v.string(), destination: v.string() })),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
            field: v.string(),
            value: v.string(),
            verifiedAt: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1OmnichannelContactsHistoryHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.any()),
    contactId: v.pipe(v.string(), v.metadata({ examples: ['673653b997f0fbcd657f0ebf'] })),
    source: v.optional(v.pipe(v.string(), v.metadata({ examples: ['widget'] }))),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1OmnichannelContactsCheckExistenceHandler = defineHandler({
  query: v.partial(
    v.object({
      contactId: v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
      email: v.pipe(v.string(), v.metadata({ examples: ['example@mail.com'] })),
      phone: v.pipe(v.string(), v.metadata({ examples: ['01234567843'] })),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ exists: v.boolean(), success: v.boolean() })),
})

export const postApiV1OmnichannelContactsBlockHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    visitor: v.pipe(
      v.object({
        visitorId: v.pipe(
          v.string(),
          v.description(
            "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
          ),
          v.metadata({ examples: ['68f0d2c201e202fefed83672'] }),
        ),
        source: v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('Enter the type of channel from which you want to block the contact.'),
              v.metadata({ examples: ['widget'] }),
            ),
          }),
          v.description(
            "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
          ),
        ),
      }),
      v.description(
        'The visitor object contains the details of the contact that you want to block.',
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1OmnichannelContactsUnblockHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    visitor: v.pipe(
      v.object({
        visitorId: v.pipe(
          v.string(),
          v.description('Enter the visitor ID of the contact that you want to unblock.'),
          v.metadata({ examples: ['68f0d2c201e202fefed83672'] }),
        ),
        source: v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description(
                'Enter the type of channel from which you want to unblock the contact.',
              ),
              v.metadata({ examples: ['widget'] }),
            ),
          }),
          v.description(
            'The source object contains the channels from which you want to unblock the contact.',
          ),
        ),
      }),
      v.description(
        'The visitor object contains the details of the contact that you want to unblock.',
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatAnalyticsAgentOverviewHandler = defineHandler({
  query: v.object({
    name: v.string(),
    from: v.string(),
    to: v.string(),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      head: v.array(v.partial(v.object({ name: v.string() }))),
      data: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsOverviewHandler = defineHandler({
  query: v.object({
    name: v.string(),
    from: v.string(),
    to: v.string(),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.array(
    v.partial(
      v.object({
        title: v.string(),
        value: v.union([v.string(), v.pipe(v.number(), v.integer())]),
      }),
    ),
  ),
})

export const getApiV1LivechatConfigHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), department: v.string() })),
  response: v.partial(
    v.object({
      config: v.partial(
        v.object({
          enabled: v.boolean(),
          settings: v.partial(
            v.object({
              registrationForm: v.boolean(),
              allowSwitchingDepartments: v.boolean(),
              nameFieldRegistrationForm: v.boolean(),
              emailFieldRegistrationForm: v.boolean(),
              displayOfflineForm: v.boolean(),
              videoCall: v.boolean(),
              fileUpload: v.boolean(),
              language: v.string(),
              transcript: v.boolean(),
              historyMonitorType: v.string(),
              forceAcceptDataProcessingConsent: v.boolean(),
              showConnecting: v.boolean(),
              agentHiddenInfo: v.boolean(),
              clearLocalStorageWhenChatEnded: v.boolean(),
              limitTextLength: v.boolean(),
            }),
          ),
          theme: v.partial(
            v.object({
              title: v.string(),
              color: v.string(),
              offlineTitle: v.string(),
              offlineColor: v.string(),
              actionLinks: v.array(
                v.partial(
                  v.object({
                    icon: v.string(),
                    i18nLabel: v.string(),
                    method_id: v.string(),
                    params: v.string(),
                  }),
                ),
              ),
            }),
          ),
          messages: v.partial(
            v.object({
              offlineMessage: v.string(),
              offlineSuccessMessage: v.string(),
              offlineUnavailableMessage: v.string(),
              conversationFinishedMessage: v.string(),
              transcriptMessage: v.string(),
            }),
          ),
          survey: v.partial(v.object({ items: v.array(v.string()), values: v.array(v.string()) })),
          departments: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                showOnRegistration: v.boolean(),
                showOnOfflineForm: v.boolean(),
                departmentsAllowedToForward: v.array(v.string()),
              }),
            ),
          ),
          online: v.boolean(),
          guest: v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              token: v.string(),
              name: v.string(),
            }),
          ),
          room: v.partial(
            v.object({
              _id: v.string(),
              servedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              open: v.boolean(),
            }),
          ),
          agent: v.partial(
            v.object({
              _id: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              name: v.string(),
              username: v.string(),
            }),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatRoomsHandler = defineHandler({
  query: v.partial(
    v.object({
      agents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      departmentId: v.string(),
      open: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdAt: v.string(),
      closedAt: v.string(),
      tags: v.string(),
      customFields: v.string(),
      roomName: v.string(),
      onhold: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      queued: v.string(),
      units: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      rooms: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            msgs: v.pipe(v.number(), v.integer()),
            usersCount: v.pipe(v.number(), v.integer()),
            lm: v.string(),
            fname: v.string(),
            t: v.string(),
            ts: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                token: v.string(),
                status: v.string(),
              }),
            ),
            servedBy: v.partial(
              v.object({ _id: v.string(), username: v.string(), ts: v.string() }),
            ),
            cl: v.boolean(),
            open: v.boolean(),
            waitingResponse: v.boolean(),
            departmentId: v.string(),
            _updatedAt: v.string(),
            lastMessage: v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                token: v.string(),
                alias: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                newRoom: v.boolean(),
                showConnecting: v.boolean(),
              }),
            ),
            metrics: v.partial(v.object({ v: v.partial(v.object({ lq: v.string() })) })),
            livechatData: v.partial(v.object({ docId: v.string() })),
            tags: v.array(v.string()),
            name: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatRoomHandler = defineHandler({
  query: v.object({
    token: v.string(),
    rid: v.optional(v.string()),
    agentId: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      room: v.partial(
        v.object({
          _id: v.string(),
          fname: v.string(),
          t: v.string(),
          v: v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              token: v.string(),
              status: v.string(),
              lastMessageTs: v.string(),
            }),
          ),
          departmentId: v.string(),
          default: v.boolean(),
          ro: v.boolean(),
          sysMes: v.boolean(),
          open: v.boolean(),
          msgs: v.pipe(v.number(), v.integer()),
          ts: v.string(),
          _updatedAt: v.string(),
          lm: v.string(),
          customFields: v.partial(v.object({ salesforceCrmContactId: v.string() })),
          usersCount: v.pipe(v.number(), v.integer()),
          cl: v.boolean(),
          departmentAncestors: v.array(v.string()),
          lastMessage: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              token: v.string(),
              alias: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              urls: v.array(v.object({})),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              md: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
              newRoom: v.boolean(),
              showConnecting: v.boolean(),
            }),
          ),
          metrics: v.partial(
            v.object({
              reaction: v.partial(v.object({ fd: v.string(), ft: v.number(), tt: v.number() })),
              response: v.partial(
                v.object({
                  avg: v.number(),
                  fd: v.string(),
                  ft: v.number(),
                  total: v.pipe(v.number(), v.integer()),
                  tt: v.number(),
                }),
              ),
              v: v.partial(v.object({ lq: v.string() })),
              servedBy: v.partial(v.object({ lr: v.string() })),
            }),
          ),
          servedBy: v.partial(v.object({ _id: v.string(), username: v.string(), ts: v.string() })),
          waitingResponse: v.boolean(),
        }),
      ),
      newRoom: v.boolean(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatRoomCloseHandler = defineHandler({
  json: v.object({
    rid: v.pipe(
      v.string(),
      v.description('The room ID.'),
      v.metadata({ examples: ['XFzMqgn33DcsQkpJp'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('The visitor token.'),
      v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
    ),
  }),
  response: v.partial(v.object({ rid: v.string(), comment: v.string(), success: v.boolean() })),
})

export const postApiV1LivechatRoomCloseByUserHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    rid: v.pipe(
      v.string(),
      v.description('Enter the room ID.'),
      v.metadata({ examples: ['8ceKgWvo5qT5TrCRN'] }),
    ),
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
        ),
      ),
    ),
    forceClose: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(v.array(v.string()), v.description('Add [tags](https://docs.rocket.chat/docs/tags).')),
    ),
    generateTranscriptPdf: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Enter whether you want to generate a conversation transcript PDF.'),
      ),
    ),
    transcriptEmail: v.optional(
      v.partial(
        v.object({
          sendToVisitor: v.pipe(
            v.boolean(),
            v.description('Enter whether you want to send the transcript to the visitor.'),
          ),
          requestData: v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  "Enter the visitor's email ID to whom you want to send the transcript.",
                ),
              ),
              subject: v.pipe(v.string(), v.description('Enter a subject for the email.')),
            }),
          ),
        }),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatRoomJoinHandler = defineHandler({
  query: v.object({ roomId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatRoomSaveInfoHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.partial(
    v.object({
      guestData: v.object({
        _id: v.pipe(v.string(), v.description('The guest ID.')),
        name: v.optional(v.pipe(v.string(), v.description('The name  of the guest.'))),
        email: v.optional(v.pipe(v.string(), v.description('The email of the guest.'))),
        phone: v.optional(v.pipe(v.string(), v.description('The contact of the guest. '))),
        livechatData: v.optional(v.pipe(v.object({}), v.description('Custom fields information.'))),
      }),
      roomData: v.object({
        _id: v.pipe(v.string(), v.description('The room ID.')),
        topic: v.optional(v.pipe(v.string(), v.description('The topic of the room.'))),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of tags to be associated with the room.'),
          ),
        ),
        priorityId: v.optional(v.pipe(v.string(), v.description('The priority ID of the room.'))),
        slaId: v.optional(v.pipe(v.string(), v.description('The SLA priority ID of the room.'))),
        livechatData: v.optional(v.pipe(v.object({}), v.description('Custom fields information.'))),
      }),
    }),
  ),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatRoomForwardHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    roomId: v.pipe(v.string(), v.description('The room ID.')),
    userId: v.optional(v.pipe(v.string(), v.description('The new agent ID.'))),
    departmentId: v.optional(v.pipe(v.string(), v.description('The new department ID.'))),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatTransferHistoryRidHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  query: v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      history: v.array(v.object({})),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      data: v.partial(
        v.object({
          history: v.array(
            v.partial(
              v.object({
                transferredBy: v.partial(
                  v.object({
                    _id: v.string(),
                    username: v.string(),
                    name: v.string(),
                    type: v.string(),
                  }),
                ),
                ts: v.string(),
                scope: v.string(),
                previousDepartment: v.string(),
                nextDepartment: v.partial(v.object({ _id: v.string(), name: v.string() })),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatRoomSurveyHandler = defineHandler({
  json: v.object({
    rid: v.pipe(v.string(), v.description('The room ID.')),
    token: v.pipe(v.string(), v.description('The visitor token.')),
    data: v.pipe(
      v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
      v.description('An array of object with `name` and `value` to provide feedback.'),
    ),
  }),
  response: v.partial(
    v.object({
      rid: v.string(),
      data: v.partial(v.object({ additionalFeedback: v.string() })),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatRoomOnHoldHandler = defineHandler({
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  json: v.object({ roomId: v.pipe(v.string(), v.description('Active Omnichannel room ID.')) }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatUploadRidHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-visitor-token': v.string() }),
  form: v.object({
    file: v.pipe(v.string(), v.description('The file to be uploaded.')),
    description: v.optional(v.pipe(v.string(), v.description('The file description.'))),
  }),
  response: v.partial(
    v.object({
      _id: v.string(),
      rid: v.string(),
      msg: v.string(),
      token: v.string(),
      file: v.partial(v.object({ _id: v.string(), name: v.string(), type: v.string() })),
      attachments: v.array(
        v.partial(
          v.object({
            ts: v.string(),
            title: v.string(),
            title_link: v.string(),
            title_link_download: v.boolean(),
            image_dimensions: v.partial(
              v.object({
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
              }),
            ),
            image_preview: v.string(),
            image_url: v.string(),
            image_type: v.string(),
            image_size: v.pipe(v.number(), v.integer()),
            type: v.string(),
            description: v.string(),
            descriptionMd: v.array(
              v.partial(
                v.object({
                  type: v.string(),
                  value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                }),
              ),
            ),
          }),
        ),
      ),
      alias: v.string(),
      ts: v.string(),
      u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
      _updatedAt: v.string(),
      urls: v.array(v.object({})),
      mentions: v.array(v.object({})),
      channels: v.array(v.object({})),
      newRoom: v.boolean(),
      showConnecting: v.boolean(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    priorityId: v.pipe(v.string(), v.description('The ID of the priority to set.')),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const deleteApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatRoomsRemoveAllClosedRoomsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({ removedRooms: v.pipe(v.number(), v.integer()), success: v.boolean() }),
  ),
})

export const postApiV1LivechatRoomsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    roomId: v.pipe(
      v.string(),
      v.description('Enter the ID of the closed livechat room that you want to delete.'),
      v.metadata({ examples: ['nXHYnNu38qKRRtZDi'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatRoomResumeOnHoldHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    roomId: v.pipe(
      v.string(),
      v.description('Enter the Omnichannel room ID that you want to resume.'),
      v.metadata({ examples: ['dCBiZX3XPWyPsa6pt'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatRoomsFiltersHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      filters: v.array(
        v.partial(
          v.object({
            type: v.string(),
            id: v.string(),
            alias: v.string(),
            sidebarIcon: v.string(),
            defaultIcon: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatVisitorDepartmentTransferHandler = defineHandler({
  json: v.object({
    token: v.pipe(
      v.string(),
      v.description('Enter the visitor token.'),
      v.metadata({
        examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
      }),
    ),
    rid: v.pipe(
      v.string(),
      v.description('Enter the room ID.'),
      v.metadata({ examples: ['dCBiZX3XPWyPsa6pt'] }),
    ),
    department: v.pipe(
      v.string(),
      v.description('Enter the department ID to which you want to transfer the chat.'),
      v.metadata({ examples: ['68304887113ac52640bc1ca6'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatDepartmentHandler = defineHandler({
  query: v.partial(
    v.object({
      text: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      showArchived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onlyMyDepartments: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      excludeDepartmentId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            showOnRegistration: v.boolean(),
            showOnOfflineForm: v.boolean(),
            requestTagBeforeClosingChat: v.boolean(),
            email: v.string(),
            chatClosingTags: v.array(v.object({})),
            offlineMessageChannelName: v.string(),
            abandonedRoomsCloseCustomMessage: v.string(),
            waitingQueueMessage: v.string(),
            departmentsAllowedToForward: v.array(v.object({})),
            fallbackForwardDepartment: v.string(),
            _updatedAt: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            type: v.string(),
            businessHourId: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatDepartmentHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    department: v.pipe(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether you want to enable the department. The value can be boolean true or false.',
          ),
        ),
        showOnRegistration: v.pipe(
          v.boolean(),
          v.description(
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the department you are creating.')),
        email: v.pipe(v.string(), v.description('The email ID associated with the department.')),
        showOnOfflineForm: v.pipe(
          v.boolean(),
          v.description(
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of your department.')),
        ),
      }),
      v.description('The object which takes the department details.'),
    ),
    agents: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              agentId: v.pipe(
                v.string(),
                v.description('The agent ID that you want to assign to the department.'),
              ),
              order: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                ),
              ),
            }),
          ),
        ),
        v.description('The object with the agent details that you want to add to the department.'),
      ),
    ),
    departmentUnit: v.optional(
      v.pipe(
        v.partial(
          v.object({
            _id: v.pipe(v.string(), v.description('The id of the unit to assign the department.')),
          }),
        ),
        v.description(
          'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      department: v.partial(
        v.object({
          enabled: v.boolean(),
          name: v.string(),
          numAgents: v.pipe(v.number(), v.integer()),
          showOnRegistration: v.boolean(),
          _updatedAt: v.string(),
          _id: v.string(),
        }),
      ),
      agents: v.array(
        v.partial(
          v.object({
            agentId: v.string(),
            count: v.pipe(v.number(), v.integer()),
            order: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatDepartmentIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  query: v.partial(
    v.object({
      includeAgents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      department: v.partial(
        v.object({
          _id: v.string(),
          enabled: v.boolean(),
          name: v.string(),
          description: v.string(),
          numAgents: v.pipe(v.number(), v.integer()),
          showOnRegistration: v.boolean(),
          _updatedAt: v.string(),
        }),
      ),
      agents: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            agentId: v.string(),
            departmentId: v.string(),
            username: v.string(),
            count: v.pipe(v.number(), v.integer()),
            order: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const putApiV1LivechatDepartmentIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    department: v.pipe(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether you want to enable the department. The value can be boolean true or false.',
          ),
        ),
        showOnRegistration: v.pipe(
          v.boolean(),
          v.description(
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the department you are creating.')),
        email: v.pipe(v.string(), v.description('The email ID associated with the department.')),
        showOnOfflineForm: v.pipe(
          v.boolean(),
          v.description(
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of your department.')),
        ),
      }),
      v.description('The object which takes the department details.'),
    ),
    agents: v.optional(
      v.array(
        v.partial(
          v.object({
            agentId: v.pipe(
              v.string(),
              v.description('The agent ID that you want to assign to the department.'),
            ),
            count: v.string(),
            order: v.string(),
          }),
        ),
      ),
    ),
    departmentUnit: v.optional(
      v.pipe(
        v.partial(
          v.object({
            _id: v.pipe(v.string(), v.description('The id of the unit to assign the department.')),
          }),
        ),
        v.description(
          'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      department: v.partial(
        v.object({
          _id: v.string(),
          enabled: v.boolean(),
          name: v.string(),
          description: v.string(),
          numAgents: v.pipe(v.number(), v.integer()),
          showOnRegistration: v.boolean(),
          _updatedAt: v.string(),
        }),
      ),
      agents: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            agentId: v.string(),
            departmentId: v.string(),
            username: v.string(),
            count: v.pipe(v.number(), v.integer()),
            order: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatDepartmentIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatDepartmentAutocompleteHandler = defineHandler({
  query: v.object({
    selector: v.string(),
    onlyMyDepartments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    showArchived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      items: v.array(v.partial(v.object({ _id: v.string(), name: v.string() }))),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      agents: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            agentId: v.string(),
            departmentId: v.string(),
            _updatedAt: v.string(),
            count: v.pipe(v.number(), v.integer()),
            departmentEnabled: v.boolean(),
            order: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    upsert: v.pipe(
      v.array(
        v.object({
          agentId: v.pipe(v.string(), v.description('The agent ID.')),
          username: v.pipe(v.string(), v.description('The user name of the agent.')),
        }),
      ),
      v.description('The object that contains the agent details.'),
    ),
    remove: v.pipe(
      v.array(v.object({})),
      v.description('The object containing the details of the agent that you want to remove.'),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatDepartmentListByIdsHandler = defineHandler({
  query: v.object({ ids: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            showOnRegistration: v.boolean(),
            showOnOfflineForm: v.boolean(),
            requestTagBeforeClosingChat: v.boolean(),
            email: v.string(),
            chatClosingTags: v.array(v.object({})),
            offlineMessageChannelName: v.string(),
            abandonedRoomsCloseCustomMessage: v.string(),
            waitingQueueMessage: v.string(),
            departmentsAllowedToForward: v.string(),
            _updatedAt: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            ancestors: v.array(v.string()),
            maxNumberSimultaneousChat: v.string(),
            type: v.string(),
            visitorInactivityTimeoutInSeconds: v.string(),
            parentId: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    start: v.string(),
    end: v.string(),
    answered: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    departmentId: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['64181a0728384134ed600dcc'] })),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(v.object({ rooms: v.pipe(v.number(), v.integer()), _id: v.string() })),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            averageServiceTimeInSeconds: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            averageChatDurationTimeInSeconds: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            chats: v.pipe(v.number(), v.integer()),
            serviceTimeDuration: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            averageWaitingTimeInSeconds: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({ numberOfTransferredRooms: v.pipe(v.number(), v.integer()), _id: v.string() }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(v.object({ abandonedRooms: v.pipe(v.number(), v.integer()), _id: v.string() })),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    departmentId: v.optional(v.string()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            percentageOfAbandonedChats: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatDepartmentsArchivedHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            showOnRegistration: v.boolean(),
            name: v.string(),
            email: v.string(),
            showOnOfflineForm: v.boolean(),
            type: v.string(),
            _updatedAt: v.string(),
            abandonedRoomsCloseCustomMessage: v.string(),
            allowReceiveForwardOffline: v.boolean(),
            chatClosingTags: v.array(v.partial(v.object({}))),
            departmentsAllowedToForward: v.array(v.partial(v.object({}))),
            description: v.string(),
            fallbackForwardDepartment: v.string(),
            offlineMessageChannelName: v.string(),
            requestTagBeforeClosingChat: v.boolean(),
            waitingQueueMessage: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            ancestors: v.array(v.string()),
            parentId: v.string(),
            archived: v.boolean(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatDepartmentIdArchiveHandler = defineHandler({
  param: v.object({
    _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatDepartmentIdUnarchiveHandler = defineHandler({
  param: v.object({
    _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({ isDepartmentCreationAvailable: v.boolean(), success: v.boolean() }),
  ),
})

export const postApiV1LivechatCustomFieldsSaveHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    customFieldId: v.optional(
      v.pipe(
        v.string(),
        v.description('If you want to update an existing custom field, enter the `field` value.'),
        v.metadata({ examples: ['address'] }),
      ),
    ),
    customFieldData: v.pipe(
      v.partial(
        v.object({
          field: v.pipe(
            v.string(),
            v.description('Enter a value for the field.'),
            v.metadata({ examples: ['address'] }),
          ),
          label: v.pipe(
            v.string(),
            v.description('Enter a label for the field.'),
            v.metadata({ examples: ['address-line'] }),
          ),
          visibility: v.pipe(
            v.string(),
            v.description(
              'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
            ),
          ),
          scope: v.pipe(
            v.string(),
            v.description(
              'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
            ),
            v.metadata({ examples: ['visitor'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Set the input type of this field. The options are: `input` and `select`.',
            ),
            v.metadata({ examples: ['input'] }),
          ),
          searchable: v.pipe(
            v.boolean(),
            v.description(
              'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
            ),
          ),
          regexp: v.pipe(
            v.string(),
            v.description(
              'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
            ),
            v.metadata({ examples: ['[a-z]'] }),
          ),
          required: v.pipe(
            v.boolean(),
            v.description('Set whether or not this field should be mandatory.'),
          ),
          defaultValue: v.pipe(
            v.string(),
            v.description('Enter a default value for the field.'),
            v.metadata({ examples: ['default'] }),
          ),
          options: v.pipe(
            v.string(),
            v.description(
              'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
            ),
            v.metadata({ examples: ['optionA, optionB'] }),
          ),
          public: v.pipe(
            v.boolean(),
            v.description(
              'If enabled, the custom field will be displayed in external applications, such as Livechat.',
            ),
          ),
        }),
      ),
      v.description('In this object, provide the custom field data.'),
    ),
  }),
  response: v.partial(
    v.object({
      customField: v.partial(
        v.object({
          label: v.string(),
          scope: v.string(),
          visibility: v.string(),
          type: v.string(),
          searchable: v.boolean(),
          regexp: v.string(),
          required: v.boolean(),
          defaultValue: v.string(),
          options: v.string(),
          public: v.boolean(),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatCustomFieldHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('The visitor token.')),
    key: v.pipe(v.string(), v.description('The custom field.')),
    value: v.pipe(v.string(), v.description('The value you want to set for the custom field.')),
    overwrite: v.pipe(v.boolean(), v.description('Overwrite the value of the custom field.')),
  }),
  response: v.partial(
    v.object({
      field: v.partial(v.object({ key: v.string(), value: v.string(), overwrite: v.boolean() })),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatCustomFieldsHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('The visitor token.')),
    customFields: v.pipe(
      v.array(
        v.object({
          key: v.pipe(v.string(), v.description('The custom field.')),
          value: v.pipe(
            v.string(),
            v.description('The value you want to set for the custom field.'),
          ),
          overwrite: v.pipe(v.boolean(), v.description('Overwrite the value of the custom field.')),
        }),
      ),
      v.description('The object in which you must enter the custom field information.'),
    ),
  }),
  response: v.partial(
    v.object({
      fields: v.array(
        v.partial(v.object({ Key: v.string(), value: v.string(), overwrite: v.boolean() })),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatCustomFieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      text: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      customFields: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            label: v.string(),
            scope: v.string(),
            visibility: v.string(),
            regexp: v.string(),
            searchable: v.boolean(),
            type: v.string(),
            required: v.boolean(),
            defaultValue: v.string(),
            options: v.string(),
            public: v.boolean(),
            _updatedAt: v.string(),
            id: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatCustomFieldsIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      customField: v.partial(
        v.object({
          _id: v.string(),
          label: v.string(),
          scope: v.string(),
          visibility: v.string(),
          regexp: v.string(),
          searchable: v.boolean(),
          type: v.string(),
          required: v.boolean(),
          defaultValue: v.string(),
          options: v.string(),
          public: v.boolean(),
          _updatedAt: v.string(),
          id: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatCustomFieldsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    customFieldId: v.pipe(
      v.string(),
      v.description('Enter the custom field name that you want to delete.'),
      v.metadata({ examples: ['class'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatPageVisitedHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('Enter the visitor token.')),
    rid: v.optional(v.pipe(v.string(), v.description('Enter the room ID.'))),
    pageInfo: v.pipe(
      v.object({ change: v.string(), title: v.string(), location: v.object({ href: v.string() }) }),
      v.description('Enter the page information'),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.partial(
        v.object({
          msg: v.string(),
          navigation: v.partial(
            v.object({
              page: v.partial(
                v.object({
                  change: v.string(),
                  title: v.string(),
                  location: v.partial(v.object({ href: v.string() })),
                }),
              ),
              token: v.string(),
            }),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatTranscriptHandler = defineHandler({
  json: v.object({
    rid: v.pipe(v.string(), v.description('The room ID.')),
    token: v.pipe(v.string(), v.description('The visitor token.')),
    email: v.pipe(
      v.string(),
      v.description("The visitor's email ID where the transcript should be sent."),
    ),
  }),
  response: v.partial(v.object({ message: v.string(), success: v.boolean() })),
})

export const postApiV1LivechatTranscriptRidHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address where the transcript should be sent.'),
    ),
    subject: v.pipe(v.string(), v.description('The subject of the email.')),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const deleteApiV1LivechatTranscriptRidHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1OmnichannelRidRequestTranscriptHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatAgentsAgentIdDepartmentsHandler = defineHandler({
  param: v.object({ agentId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            agentId: v.string(),
            departmentId: v.string(),
            _updatedAt: v.string(),
            count: v.pipe(v.number(), v.integer()),
            departmentEnabled: v.boolean(),
            order: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      agents: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            averageServiceTimeInSeconds: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      agents: v.array(
        v.partial(
          v.object({
            chats: v.pipe(v.number(), v.integer()),
            _id: v.string(),
            username: v.string(),
            serviceTimeDuration: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler = defineHandler({
  query: v.object({
    start: v.string(),
    end: v.string(),
    fullReport: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      agents: v.array(
        v.partial(
          v.object({
            serviceHistory: v.array(
              v.partial(v.object({ startedAt: v.string(), stoppedAt: v.string() })),
            ),
            availableTimeInSeconds: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAppearanceHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      appearance: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            type: v.string(),
            group: v.string(),
            public: v.boolean(),
            i18nLabel: v.string(),
            packageValue: v.boolean(),
            valueSource: v.string(),
            hidden: v.boolean(),
            blocked: v.boolean(),
            sorter: v.pipe(v.number(), v.integer()),
            i18nDescription: v.string(),
            autocomplete: v.boolean(),
            ts: v.string(),
            _updatedAt: v.string(),
            createdAt: v.string(),
            value: v.boolean(),
            secret: v.boolean(),
            section: v.string(),
            enterprise: v.boolean(),
            requiredOnWizard: v.boolean(),
            env: v.boolean(),
            enableQuery: v.string(),
            editor: v.string(),
            packageEditor: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatAppearanceHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.array(v.object({ _id: v.string(), value: v.boolean() })),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatBusinessHoursHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      businessHours: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            active: v.boolean(),
            type: v.string(),
            ts: v.string(),
            workHours: v.array(
              v.partial(
                v.object({
                  day: v.string(),
                  start: v.partial(
                    v.object({
                      time: v.string(),
                      utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    }),
                  ),
                  finish: v.partial(
                    v.object({
                      time: v.string(),
                      utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                      cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    }),
                  ),
                  open: v.boolean(),
                }),
              ),
            ),
            timezone: v.partial(v.object({ name: v.string(), utc: v.string() })),
            _updatedAt: v.string(),
            departmentsToApplyBusinessHour: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatBusinessHourHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      businessHour: v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          active: v.boolean(),
          type: v.string(),
          ts: v.string(),
          workHours: v.array(
            v.partial(
              v.object({
                day: v.string(),
                start: v.partial(
                  v.object({
                    time: v.string(),
                    utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                  }),
                ),
                finish: v.partial(
                  v.object({
                    time: v.string(),
                    utc: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                    cron: v.partial(v.object({ dayOfWeek: v.string(), time: v.string() })),
                  }),
                ),
                code: v.pipe(v.number(), v.integer()),
                open: v.boolean(),
              }),
            ),
          ),
          timezone: v.partial(v.object({ name: v.string(), utc: v.string() })),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatBusinessHoursRemoveHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    _id: v.pipe(
      v.string(),
      v.description('Enter the business hour ID that you want to delete.'),
      v.metadata({ examples: ['6953aca46ff48667974be88c'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Enter the type of the business hour. It can be `default` or `custom`.'),
      v.metadata({ examples: ['default'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatBusinessHoursSaveHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Enter a name for the business hour.'),
      v.metadata({ examples: ['Support Business Hour'] }),
    ),
    timezoneName: v.pipe(
      v.string(),
      v.description(
        'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
      ),
      v.metadata({ examples: ['Asia/Bangkok'] }),
    ),
    daysOpen: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['["Monday", "Tuesday", "Wednesday"]'] }))),
      v.description('Enter the days of the week that the business hour will apply to.'),
    ),
    departmentsToApplyBusinessHour: v.pipe(
      v.string(),
      v.description('Enter the department ID to which the business hour must be applied.'),
      v.metadata({ examples: ['68304887113ac52640bc1ca6'] }),
    ),
    active: v.pipe(
      v.boolean(),
      v.description(
        'Enter whether or not the business hour must be active as soon as it is created.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('Enter the type of the business hour. It can be `default` or `custom`.'),
    ),
    workHours: v.pipe(
      v.array(
        v.object({
          day: v.pipe(
            v.string(),
            v.description('Enter the day of the week.'),
            v.metadata({ examples: ['Monday'] }),
          ),
          start: v.pipe(
            v.string(),
            v.description('Enter the start time of the business hour.'),
            v.metadata({ examples: ['08:00:00'] }),
          ),
          finish: v.pipe(
            v.string(),
            v.description('Enter the end time of the business hour.'),
            v.metadata({ examples: ['16:00:00'] }),
          ),
          open: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
            ),
          ),
        }),
      ),
      v.description(
        'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
      ),
    ),
    _id: v.optional(
      v.pipe(
        v.string(),
        v.description('Use this parameter to update an existing business hour.'),
        v.metadata({ examples: ['668c72e86dfe572b40b90e30'] }),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      totalizers: v.array(
        v.partial(v.object({ title: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler = defineHandler(
  {
    query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
    response: v.partial(
      v.object({
        totalizers: v.array(v.partial(v.object({ title: v.string(), value: v.string() }))),
        success: v.boolean(),
      }),
    ),
  },
)

export const getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.object({}),
})

export const getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      totalizers: v.array(v.partial(v.object({ title: v.string(), value: v.string() }))),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      open: v.pipe(v.number(), v.integer()),
      closed: v.pipe(v.number(), v.integer()),
      queued: v.pipe(v.number(), v.integer()),
      onhold: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      'test.cat': v.partial(
        v.object({
          open: v.pipe(v.number(), v.integer()),
          closed: v.pipe(v.number(), v.integer()),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler = defineHandler({
  query: v.partial(v.object({ departmentId: v.string() })),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      offline: v.pipe(v.number(), v.integer()),
      away: v.pipe(v.number(), v.integer()),
      busy: v.pipe(v.number(), v.integer()),
      available: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      Test: v.partial(
        v.object({
          open: v.pipe(v.number(), v.integer()),
          closed: v.pipe(v.number(), v.integer()),
        }),
      ),
      Sales: v.partial(
        v.object({
          open: v.pipe(v.number(), v.integer()),
          closed: v.pipe(v.number(), v.integer()),
        }),
      ),
      Finance: v.partial(
        v.object({
          open: v.pipe(v.number(), v.integer()),
          closed: v.pipe(v.number(), v.integer()),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      response: v.partial(
        v.object({
          avg: v.pipe(v.number(), v.integer()),
          longest: v.pipe(v.number(), v.integer()),
        }),
      ),
      reaction: v.partial(
        v.object({
          avg: v.pipe(v.number(), v.integer()),
          longest: v.pipe(v.number(), v.integer()),
        }),
      ),
      chatDuration: v.partial(
        v.object({
          avg: v.pipe(v.number(), v.integer()),
          longest: v.pipe(v.number(), v.integer()),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler = defineHandler({
  query: v.object({
    start: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })),
    end: v.pipe(v.string(), v.metadata({ examples: ['2025-10-01'] })),
    chartName: v.pipe(v.string(), v.metadata({ examples: ['Total_conversations'] })),
    departmentId: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['64181a0728384134ed600dcc'] })),
    ),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      chartLabel: v.string(),
      dataLabels: v.array(v.string()),
      dataPoints: v.array(v.pipe(v.number(), v.integer())),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatInquiriesListHandler = defineHandler({
  query: v.partial(
    v.object({
      department: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      inquiries: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            name: v.string(),
            ts: v.string(),
            status: v.string(),
          }),
        ),
      ),
      offset: v.pipe(v.number(), v.integer()),
      count: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatInquiriesTakeHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    inquiryId: v.pipe(v.string(), v.description('The inquiry ID.')),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatInquiriesQueuedForUserHandler = defineHandler({
  query: v.partial(
    v.object({
      department: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  response: v.partial(
    v.object({
      inquiries: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            name: v.string(),
            ts: v.string(),
            department: v.string(),
            message: v.string(),
            status: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                token: v.string(),
                status: v.string(),
              }),
            ),
            t: v.string(),
            queueOrder: v.pipe(v.number(), v.integer()),
            estimatedWaitingTimeQueue: v.pipe(v.number(), v.integer()),
            estimatedServiceTimeAt: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatInquiriesGetOneHandler = defineHandler({
  query: v.object({ roomId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      inquiry: v.partial(
        v.object({
          _id: v.string(),
          rid: v.string(),
          name: v.string(),
          ts: v.string(),
          message: v.string(),
          status: v.string(),
          v: v.partial(
            v.object({
              _id: v.string(),
              username: v.string(),
              token: v.string(),
              status: v.string(),
              activity: v.array(v.string()),
            }),
          ),
          t: v.string(),
          priorityWeight: v.pipe(v.number(), v.integer()),
          estimatedWaitingTimeQueue: v.pipe(v.number(), v.integer()),
          source: v.partial(v.object({ type: v.string() })),
          _updatedAt: v.string(),
          lastMessage: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              urls: v.array(v.object({})),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              md: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
            }),
          ),
          takenAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const putApiV1LivechatInquirySetSLAHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    roomId: v.pipe(v.string(), v.description('The room ID.')),
    sla: v.pipe(v.string(), v.description('Name or ID of the SLA policy.')),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatInquiriesReturnAsInquiryHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    roomId: v.pipe(
      v.string(),
      v.description('Enter the room ID that you want to return to the queue.'),
    ),
    departmentId: v.optional(
      v.pipe(v.string(), v.description('Enter the department ID that the chat is part of.')),
    ),
  }),
  response: v.partial(v.object({ result: v.boolean(), success: v.boolean() })),
})

export const getApiV1LivechatIntegrationsSettingsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      settings: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            _updatedAt: v.string(),
            autocomplete: v.boolean(),
            blocked: v.boolean(),
            createdAt: v.string(),
            group: v.string(),
            hidden: v.boolean(),
            i18nDescription: v.string(),
            i18nLabel: v.string(),
            packageValue: v.string(),
            secret: v.boolean(),
            section: v.string(),
            sorter: v.pipe(v.number(), v.integer()),
            ts: v.string(),
            type: v.string(),
            value: v.string(),
            valueSource: v.string(),
            meteorSettingsValue: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatQueueHandler = defineHandler({
  query: v.partial(
    v.object({
      departmentId: v.string(),
      agentId: v.string(),
      includeOfflineAgents: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      queue: v.array(
        v.partial(
          v.object({
            chats: v.pipe(v.number(), v.integer()),
            user: v.partial(
              v.object({ _id: v.string(), username: v.string(), status: v.string() }),
            ),
            department: v.partial(v.object({ _id: v.string(), name: v.string() })),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatSmsIncomingServiceHandler = defineHandler({
  param: v.object({ service: v.string() }),
  json: v.partial(
    v.object({
      From: v.string(),
      To: v.string(),
      Body: v.string(),
      ToCountry: v.string(),
      ToState: v.string(),
      ToCity: v.string(),
      ToZip: v.string(),
      FromCountry: v.string(),
      FromState: v.string(),
      FromCity: v.string(),
      FromZip: v.string(),
    }),
  ),
})

export const getApiV1LivechatConfigRoutingHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      config: v.partial(
        v.object({
          previewRoom: v.boolean(),
          showConnecting: v.boolean(),
          showQueue: v.boolean(),
          showQueueLink: v.boolean(),
          returnQueue: v.boolean(),
          enableTriggerAction: v.boolean(),
          autoAssignAgent: v.boolean(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatTriggersHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      triggers: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            description: v.string(),
            enabled: v.boolean(),
            runOnce: v.boolean(),
            conditions: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
            actions: v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  params: v.partial(v.object({ sender: v.string(), msg: v.string() })),
                }),
              ),
            ),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatTriggersHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    _id: v.optional(
      v.pipe(
        v.string(),
        v.description('If you want to update a trigger, enter the trigger ID.'),
        v.metadata({ examples: ['65fa8f42482d68e364'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Enter a name for the trigger.'),
      v.metadata({ examples: ['test-trigger'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Enter a description for the trigger.'),
      v.metadata({ examples: ['Test trigger with the endpoint.'] }),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the trigger is enabled for use or not.'),
    ),
    runOnce: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the trigger will be run only once for each visitor.'),
    ),
    conditions: v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
              ),
            ),
            value: v.pipe(
              v.union([v.number(), v.string()]),
              v.description(
                'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
              ),
            ),
          }),
        ),
      ),
      v.description('Enter the conditions for the trigger to execute.'),
    ),
    actions: v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
              ),
            ),
            params: v.pipe(
              v.partial(
                v.object({
                  sender: v.pipe(
                    v.string(),
                    v.description(
                      'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    ),
                  ),
                  msg: v.pipe(
                    v.string(),
                    v.description(
                      'Enter a message for the visitor, if the action `name` is `send-message`.',
                    ),
                  ),
                  serviceUrl: v.pipe(
                    v.string(),
                    v.description(
                      'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                    ),
                    v.metadata({ examples: ['http://localhost:3000/api/vX'] }),
                  ),
                  serviceTimeout: v.pipe(
                    v.number(),
                    v.description(
                      'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                    ),
                    v.metadata({ examples: [5000] }),
                  ),
                  serviceFallbackMessage: v.pipe(
                    v.string(),
                    v.description(
                      'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                    ),
                    v.metadata({ examples: ['Were sorry, we cannot complete your request'] }),
                  ),
                }),
              ),
              v.description('Enter the parameter values for the trigger action.'),
            ),
          }),
        ),
      ),
      v.description('The actions that take place once the trigger is executed.'),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatTriggersIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      trigger: v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          description: v.string(),
          enabled: v.boolean(),
          runOnce: v.boolean(),
          conditions: v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
          actions: v.array(
            v.partial(
              v.object({
                name: v.string(),
                params: v.partial(v.object({ sender: v.string(), msg: v.string() })),
              }),
            ),
          ),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatTriggersIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatTriggersExternalServiceTestHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    webhookUrl: v.pipe(
      v.string(),
      v.description('Enter the external webhook URL.'),
      v.metadata({ examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'] }),
    ),
    timeout: v.pipe(
      v.string(),
      v.description(
        'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
      ),
      v.metadata({ examples: ['10000'] }),
    ),
    fallbackMessage: v.pipe(
      v.optional(v.string(), 'Request timeout'),
      v.description('Enter the message to send after the timeout ends.'),
    ),
  }),
  response: v.partial(
    v.object({
      triggerId: v.string(),
      response: v.partial(
        v.object({
          statusCode: v.pipe(v.number(), v.integer()),
          contents: v.array(
            v.partial(v.object({ msg: v.string(), order: v.pipe(v.number(), v.integer()) })),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatMonitorsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      text: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      monitors: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
            status: v.string(),
            name: v.string(),
            statusLivechat: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatMonitorsUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      username: v.string(),
      emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
      status: v.string(),
      name: v.string(),
      statusLivechat: v.string(),
      livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatMonitorsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    username: v.pipe(
      v.string(),
      v.description('Enter the username that you want to remove as the monitor.'),
      v.metadata({ examples: ['test.user'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatMonitorsCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    username: v.pipe(
      v.string(),
      v.description('Enter the username that you want to add as monitor.'),
      v.metadata({ examples: ['test.user'] }),
    ),
  }),
  response: v.partial(
    v.object({
      _id: v.string(),
      username: v.string(),
      roles: v.array(v.string()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatPrioritiesHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      text: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      priorities: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            i18n: v.string(),
            sortItem: v.pipe(v.number(), v.integer()),
            dirty: v.boolean(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: v.object({ priorityId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      i18n: v.string(),
      sortItem: v.pipe(v.number(), v.integer()),
      dirty: v.boolean(),
      success: v.boolean(),
    }),
  ),
})

export const putApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: v.object({ priorityId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({ name: v.pipe(v.string(), v.description('The name of the priority.')) }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ reset: v.boolean(), success: v.boolean() })),
})

export const postApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      text: v.string(),
      department: v.string(),
      viewAll: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      tags: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            numDepartments: v.pipe(v.number(), v.integer()),
            departments: v.array(v.string()),
            _updatedAt: v.string(),
            description: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatTagsTagIdHandler = defineHandler({
  param: v.object({ tagId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      name: v.string(),
      numDepartments: v.pipe(v.number(), v.integer()),
      departments: v.array(v.string()),
      _updatedAt: v.string(),
      description: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatTagsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('Enter the tag ID that you want to delete.'),
      v.metadata({ examples: ['682223ba30c9c71254e46012'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatTagsSaveHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    tagData: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Enter a name for the tag.'),
          v.metadata({ examples: ['Support'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description("Enter the tag's description."),
          v.metadata({ examples: ['Tag for support team'] }),
        ),
      }),
    ),
    tagDepartments: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['["68304887113ac52640bc1ca6"]'] }))),
        v.description('Enter the department IDs that can use this tag.'),
      ),
    ),
    _id: v.optional(
      v.pipe(
        v.string(),
        v.description('Use this parameter to update an existing tag.'),
        v.metadata({ examples: ['69536b596ff48667974be868'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      numDepartments: v.pipe(v.number(), v.integer()),
      departments: v.array(v.string()),
      _id: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatUnitsHandler = defineHandler({
  query: v.partial(
    v.object({
      text: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      units: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            visibility: v.string(),
            type: v.string(),
            numMonitors: v.pipe(v.number(), v.integer()),
            numDepartments: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatUnitsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    unitData: v.pipe(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the unit that you are creating.'),
          v.metadata({ examples: ['unitxx2'] }),
        ),
        visibility: v.pipe(
          v.string(),
          v.description('The visibility of the unit. For example, `public` or `private`.'),
        ),
      }),
      v.description('The object containing the unit information.'),
    ),
    unitMonitors: v.pipe(
      v.array(
        v.object({
          monitorId: v.pipe(
            v.string(),
            v.description('The monitor ID that you want to add to the unit.'),
            v.metadata({ examples: ['GT67Tv6x5p5y5xZWN'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The user name of the monitor.'),
            v.metadata({ examples: ['testerio'] }),
          ),
        }),
      ),
      v.description('The object containing the unit monitors information.'),
    ),
    unitDepartments: v.pipe(
      v.array(
        v.object({
          departmentId: v.pipe(
            v.string(),
            v.description('The department ID that you want to add to the unit.'),
            v.metadata({ examples: ['CgM4vfNNtj8t4QEMd'] }),
          ),
        }),
      ),
      v.description('The object containing the department information.'),
    ),
  }),
  response: v.partial(
    v.object({
      name: v.string(),
      visibility: v.string(),
      type: v.string(),
      numMonitors: v.pipe(v.number(), v.integer()),
      numDepartments: v.pipe(v.number(), v.integer()),
      _updatedAt: v.string(),
      _id: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatUnitsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      name: v.string(),
      visibility: v.string(),
      type: v.string(),
      numMonitors: v.pipe(v.number(), v.integer()),
      numDepartments: v.pipe(v.number(), v.integer()),
      _updatedAt: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatUnitsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    unitData: v.pipe(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the unit that you are creating.')),
        visibility: v.pipe(
          v.string(),
          v.description('The visibility of the unit. For example, `public` or `private`.'),
        ),
      }),
      v.description('The object containing the unit data.'),
    ),
    unitMonitors: v.pipe(
      v.array(
        v.object({
          monitorId: v.pipe(
            v.string(),
            v.description('The monitor ID that you want to add to the unit.'),
          ),
          username: v.pipe(v.string(), v.description('The user name of the monitor.')),
        }),
      ),
      v.description('The object containing the unit monitors information.'),
    ),
    unitDepartments: v.pipe(
      v.array(
        v.object({
          departmentId: v.pipe(
            v.string(),
            v.description('The department ID that you want to add to the unit.'),
          ),
        }),
      ),
      v.description('The object containing the department information.'),
    ),
  }),
  response: v.partial(
    v.object({
      name: v.string(),
      visibility: v.string(),
      type: v.string(),
      numMonitors: v.pipe(v.number(), v.integer()),
      numDepartments: v.pipe(v.number(), v.integer()),
      _updatedAt: v.string(),
      _id: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatUnitsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1LivechatUnitsUnitIdMonitorsHandler = defineHandler({
  param: v.object({ unitId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      monitors: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            monitorId: v.string(),
            unitId: v.string(),
            _updatedAt: v.string(),
            username: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler = defineHandler({
  param: v.object({ unitId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      text: v.string(),
      onlyMyDepartments: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            showOnRegistration: v.boolean(),
            showOnOfflineForm: v.boolean(),
            requestTagBeforeClosingChat: v.boolean(),
            email: v.string(),
            chatClosingTags: v.array(v.partial(v.object({}))),
            offlineMessageChannelName: v.string(),
            abandonedRoomsCloseCustomMessage: v.string(),
            waitingQueueMessage: v.string(),
            departmentsAllowedToForward: v.array(v.partial(v.object({}))),
            fallbackForwardDepartment: v.string(),
            _updatedAt: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            type: v.string(),
            ancestors: v.array(v.string()),
            parentId: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsHandler = defineHandler({
  param: v.object({ unitId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      departments: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            enabled: v.boolean(),
            name: v.string(),
            description: v.string(),
            showOnRegistration: v.boolean(),
            showOnOfflineForm: v.boolean(),
            requestTagBeforeClosingChat: v.boolean(),
            email: v.string(),
            chatClosingTags: v.array(v.string()),
            offlineMessageChannelName: v.string(),
            maxNumberSimultaneousChat: v.string(),
            visitorInactivityTimeoutInSeconds: v.string(),
            abandonedRoomsCloseCustomMessage: v.string(),
            waitingQueueMessage: v.string(),
            departmentsAllowedToForward: v.string(),
            _updatedAt: v.string(),
            numAgents: v.pipe(v.number(), v.integer()),
            ancestors: v.array(v.string()),
            parentId: v.string(),
            fallbackForwardDepartment: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string(), sort: v.optional(v.any()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      unspecified: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      unspecified: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler = defineHandler({
  query: v.object({ start: v.string(), end: v.string() }),
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      unspecified: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler = defineHandler({
  query: v.object({
    start: v.pipe(v.string(), v.metadata({ examples: ['2025-06-01'] })),
    end: v.pipe(v.string(), v.metadata({ examples: ['2025-12-01'] })),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(v.object({ label: v.string(), value: v.pipe(v.number(), v.integer()) })),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatSlaHandler = defineHandler({
  query: v.partial(
    v.object({
      text: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      sla: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            description: v.string(),
            dueTimeInMinutes: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatSlaHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('The name of the SLA policy.')),
    description: v.pipe(v.string(), v.description('The SLA description.')),
    dueTimeInMinutes: v.pipe(v.pipe(v.number(), v.integer()), v.description('The SLA due time.')),
  }),
  response: v.partial(
    v.object({
      sla: v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          dueTimeInMinutes: v.pipe(v.number(), v.integer()),
          _id: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: v.object({ slaId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      name: v.string(),
      description: v.string(),
      dueTimeInMinutes: v.pipe(v.number(), v.integer()),
      _updatedAt: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const putApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: v.object({ slaId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      sla: v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          dueTimeInMinutes: v.pipe(v.number(), v.integer()),
          _updatedAt: v.string(),
          _id: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: v.object({ slaId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatVisitorHandler = defineHandler({
  json: v.object({
    visitor: v.pipe(
      v.object({
        name: v.optional(v.pipe(v.string(), v.description("The visitor's name."))),
        email: v.optional(v.pipe(v.string(), v.description("The visitor's email."))),
        department: v.optional(
          v.pipe(
            v.string(),
            v.description('The department that the visitor wants to register to.'),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description('Enter a random unique string as the visitor token.'),
        ),
        phone: v.optional(v.pipe(v.string(), v.description("The visitor's phone number."))),
        username: v.optional(v.pipe(v.string(), v.description("The agent's username."))),
        customFields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.metadata({ examples: ['address'] })),
                  value: v.pipe(v.string(), v.metadata({ examples: ['Rocket.Chat street'] })),
                  overwrite: v.boolean(),
                }),
              ),
            ),
            v.description(
              'Enter the custom field key, value, and whether you want to overwrite this information.',
            ),
          ),
        ),
      }),
      v.description('Enter the body parameters in the `visitor` object.'),
    ),
  }),
  response: v.partial(
    v.object({
      visitor: v.partial(
        v.object({
          _id: v.string(),
          username: v.string(),
          status: v.string(),
          ts: v.string(),
          _updatedAt: v.string(),
          name: v.string(),
          phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
          token: v.string(),
          visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
          department: v.string(),
          externalIds: v.pipe(
            v.array(
              v.partial(
                v.object({
                  appId: v.pipe(
                    v.string(),
                    v.description('ID of the omnichannel app that registered this identifier.'),
                  ),
                  entityId: v.pipe(
                    v.string(),
                    v.description('External identifier value (e.g. Meta BSUID).'),
                  ),
                  metadata: v.pipe(
                    v.any(),
                    v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                  ),
                }),
              ),
            ),
            v.description(
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  response: v.partial(
    v.object({
      visitor: v.partial(
        v.object({
          _id: v.string(),
          username: v.string(),
          _updatedAt: v.string(),
          token: v.string(),
          phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
          visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
          name: v.string(),
          livechatData: v.partial(v.object({ address: v.string() })),
          externalIds: v.pipe(
            v.array(
              v.partial(
                v.object({
                  appId: v.pipe(
                    v.string(),
                    v.description('ID of the omnichannel app that registered this identifier.'),
                  ),
                  entityId: v.pipe(
                    v.string(),
                    v.description('External identifier value (e.g. Meta BSUID).'),
                  ),
                  metadata: v.pipe(
                    v.any(),
                    v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                  ),
                }),
              ),
            ),
            v.description(
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatVisitorTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  response: v.partial(
    v.object({
      visitor: v.partial(v.object({ _id: v.string(), ts: v.string() })),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsInfoHandler = defineHandler({
  query: v.object({ visitorId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      visitor: v.partial(
        v.object({
          _id: v.string(),
          username: v.string(),
          status: v.string(),
          ts: v.string(),
          _updatedAt: v.string(),
          name: v.string(),
          phone: v.array(v.partial(v.object({ phoneNumber: v.string() }))),
          visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
          department: v.string(),
          externalIds: v.pipe(
            v.array(
              v.partial(
                v.object({
                  appId: v.pipe(
                    v.string(),
                    v.description('ID of the omnichannel app that registered this identifier.'),
                  ),
                  entityId: v.pipe(
                    v.string(),
                    v.description('External identifier value (e.g. Meta BSUID).'),
                  ),
                  metadata: v.pipe(
                    v.any(),
                    v.description('Optional app-specific metadata (e.g. WhatsApp username).'),
                  ),
                }),
              ),
            ),
            v.description(
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorTokenRoomHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      rooms: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            t: v.string(),
            cl: v.boolean(),
            servedBy: v.partial(
              v.object({ _id: v.string(), username: v.string(), ts: v.string() }),
            ),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsSearchHandler = defineHandler({
  query: v.object({
    term: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.any()),
  }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      visitors: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            name: v.string(),
            visitorEmails: v.array(v.partial(v.object({ address: v.string() }))),
            lastChat: v.partial(v.object({ _id: v.string(), ts: v.string() })),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsPagesVisitedRoomIdHandler = defineHandler({
  param: v.object({ roomId: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      pages: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            t: v.string(),
            ts: v.string(),
            msg: v.string(),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            groupable: v.boolean(),
            navigation: v.partial(
              v.object({
                page: v.partial(
                  v.object({
                    change: v.string(),
                    title: v.string(),
                    location: v.partial(v.object({ href: v.string() })),
                  }),
                ),
                token: v.string(),
              }),
            ),
            expireAt: v.pipe(v.number(), v.integer()),
            _updatedAt: v.string(),
            rid: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: v.object({ roomId: v.string(), visitorId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      history: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            msgs: v.pipe(v.number(), v.integer()),
            usersCount: v.pipe(v.number(), v.integer()),
            lm: v.string(),
            fname: v.string(),
            t: v.string(),
            ts: v.string(),
            departmentId: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                lastMessageTs: v.string(),
              }),
            ),
            cl: v.boolean(),
            open: v.boolean(),
            _updatedAt: v.string(),
            departmentAncestors: v.array(v.string()),
            lastMessage: v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                alias: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                unread: v.boolean(),
                _updatedAt: v.string(),
                urls: v.array(v.partial(v.object({}))),
                mentions: v.array(v.partial(v.object({}))),
                channels: v.array(v.partial(v.object({}))),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                newRoom: v.boolean(),
                showConnecting: v.boolean(),
              }),
            ),
            metrics: v.partial(
              v.object({
                reaction: v.partial(v.object({ fd: v.string(), ft: v.number(), tt: v.number() })),
                response: v.partial(
                  v.object({
                    avg: v.number(),
                    fd: v.string(),
                    ft: v.number(),
                    total: v.pipe(v.number(), v.integer()),
                    tt: v.number(),
                  }),
                ),
                v: v.partial(v.object({ lq: v.string() })),
              }),
            ),
            waitingResponse: v.boolean(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: v.object({ roomId: v.string(), visitorId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      searchText: v.string(),
      closedChatsOnly: v.string(),
      servedChatsOnly: v.string(),
      source: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      history: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            msgs: v.pipe(v.number(), v.integer()),
            fname: v.string(),
            ts: v.string(),
            v: v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                lastMessageTs: v.string(),
              }),
            ),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatVisitorsAutocompleteHandler = defineHandler({
  query: v.object({ selector: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      items: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            username: v.string(),
            name: v.string(),
            custom_name: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatVisitorStatusHandler = defineHandler({
  json: v.object({
    token: v.pipe(
      v.string(),
      v.description('The visitor token.'),
      v.metadata({ examples: ['54fc5544030bcecda0533'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description("The visitor's new status. Use `online`, `away`, `busy`, or `offline`."),
      v.metadata({ examples: ['busy'] }),
    ),
  }),
  response: v.partial(v.object({ token: v.string(), status: v.string(), success: v.boolean() })),
})

export const getApiV1CannedResponsesHandler = defineHandler({
  query: v.partial(
    v.object({
      shortcut: v.string(),
      text: v.string(),
      scope: v.string(),
      tags: v.string(),
      departmentId: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      createdBy: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      cannedResponses: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            shortcut: v.string(),
            text: v.string(),
            scope: v.string(),
            createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            _createdAt: v.string(),
            _updatedAt: v.string(),
            tags: v.array(v.string()),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1CannedResponsesHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    shortcut: v.pipe(v.string(), v.description('The shortcut to trigger the message snippet.')),
    text: v.pipe(v.string(), v.description('The message snippet.')),
    scope: v.pipe(
      v.string(),
      v.description(
        'The scope of the canned response. It can either be global, user or department.',
      ),
    ),
    tags: v.optional(
      v.pipe(v.array(v.string()), v.description('The tags for your canned response.')),
    ),
    departmentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The departmentId where the canned response belongs to. It is required if the scope is department.',
        ),
      ),
    ),
    _id: v.optional(v.pipe(v.string(), v.description("The canned response's ID."))),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1CannedResponsesGetHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      responses: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            shortcut: v.string(),
            text: v.string(),
            scope: v.string(),
            departmentId: v.string(),
            createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            _createdAt: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1CannedResponsesIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      cannedResponse: v.partial(
        v.object({
          _id: v.string(),
          shortcut: v.string(),
          text: v.string(),
          scope: v.string(),
          userId: v.string(),
          createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
          _createdAt: v.string(),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1CannedResponsesIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatMessageHandler = defineHandler({
  json: v.object({
    token: v.pipe(
      v.string(),
      v.description('The visitor token.'),
      v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
    ),
    rid: v.pipe(
      v.string(),
      v.description('The room ID.'),
      v.metadata({ examples: ['zRAeTszXor8CCPceB'] }),
    ),
    msg: v.pipe(
      v.string(),
      v.description('The message to send to the visitor.'),
      v.metadata({ examples: ['Hello World!'] }),
    ),
    _id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
        ),
        v.metadata({ examples: ['abcdje928390'] }),
      ),
    ),
    agent: v.optional(
      v.pipe(
        v.partial(v.object({ agentId: v.string(), username: v.string() })),
        v.description(
          'Enter the ID and the username of the agent to whom you want to send the message.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      message: v.partial(
        v.object({
          _id: v.string(),
          rid: v.string(),
          msg: v.string(),
          token: v.string(),
          alias: v.string(),
          ts: v.string(),
          u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
          _updatedAt: v.string(),
          urls: v.array(v.partial(v.object({}))),
          mentions: v.array(v.partial(v.object({}))),
          channels: v.array(v.partial(v.object({}))),
          md: v.array(
            v.partial(
              v.object({
                type: v.string(),
                value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
              }),
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatMessagesHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    visitor: v.pipe(v.partial(v.object({ token: v.string() })), v.description('The vistor token.')),
    messages: v.pipe(
      v.array(v.partial(v.object({ msg: v.string() }))),
      v.description('The array of messages.'),
    ),
  }),
  response: v.partial(
    v.object({
      messages: v.array(
        v.partial(v.object({ username: v.string(), msg: v.string(), ts: v.string() })),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatMessageIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  query: v.object({ token: v.string(), rid: v.string() }),
  response: v.partial(
    v.object({
      message: v.partial(
        v.object({
          _id: v.string(),
          rid: v.string(),
          msg: v.string(),
          token: v.string(),
          alias: v.string(),
          ts: v.string(),
          u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
          unread: v.boolean(),
          _updatedAt: v.string(),
          urls: v.array(v.partial(v.object({}))),
          mentions: v.array(v.partial(v.object({}))),
          channels: v.array(v.partial(v.object({}))),
          md: v.array(
            v.partial(
              v.object({
                type: v.string(),
                value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
              }),
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const putApiV1LivechatMessageIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  json: v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('The visitor token.'),
        v.metadata({ examples: ['iNKE8a6k6cjbqWhWd'] }),
      ),
      rid: v.pipe(
        v.string(),
        v.description('The room ID.'),
        v.metadata({ examples: ['zRAeTszXor8CCPceB'] }),
      ),
      msg: v.pipe(
        v.string(),
        v.description('The updated message that you want to send.'),
        v.metadata({ examples: ['editing a livechat message...'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      message: v.partial(
        v.object({
          _id: v.string(),
          msg: v.string(),
          u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
          ls: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1LivechatMessageIdHandler = defineHandler({
  param: v.object({ _id: v.string() }),
  json: v.object({
    token: v.pipe(v.string(), v.description('The visitor token.')),
    rid: v.pipe(v.string(), v.description('The room ID.')),
  }),
  response: v.partial(
    v.object({
      message: v.partial(v.object({ _id: v.string(), ls: v.string() })),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1LivechatMessagesHistoryRidHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  query: v.object({
    token: v.string(),
    ls: v.optional(v.any()),
    end: v.optional(v.any()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      messages: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            msg: v.string(),
            token: v.string(),
            alias: v.string(),
            ls: v.string(),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            mentions: v.array(v.partial(v.object({}))),
            channels: v.array(v.partial(v.object({}))),
            _updatedAt: v.string(),
            editedAt: v.string(),
            editedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            urls: v.array(v.partial(v.object({}))),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1LivechatOfflineMessageHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('Message name.')),
    email: v.pipe(v.string(), v.description('The visitor email.')),
    message: v.pipe(v.string(), v.description('Message text.')),
    department: v.pipe(v.string(), v.description('The department name.')),
    host: v.pipe(v.string(), v.description('The username of the agent.')),
  }),
  response: v.partial(v.object({ message: v.string(), success: v.boolean() })),
})

export const getApiV1LivechatRidMessagesHandler = defineHandler({
  param: v.object({ rid: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
      searchTerm: v.string(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      messages: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            rid: v.string(),
            ts: v.string(),
            msg: v.string(),
            groupable: v.boolean(),
            file: v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                type: v.string(),
                size: v.pipe(v.number(), v.integer()),
                format: v.string(),
              }),
            ),
            files: v.array(
              v.partial(
                v.object({
                  _id: v.string(),
                  name: v.string(),
                  type: v.string(),
                  size: v.pipe(v.number(), v.integer()),
                  format: v.string(),
                }),
              ),
            ),
            attachments: v.array(
              v.partial(
                v.object({
                  title: v.string(),
                  title_link: v.string(),
                  title_link_download: v.boolean(),
                  image_dimensions: v.partial(
                    v.object({
                      width: v.pipe(v.number(), v.integer()),
                      height: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  image_preview: v.string(),
                  image_url: v.string(),
                  image_type: v.string(),
                  image_size: v.pipe(v.number(), v.integer()),
                  type: v.string(),
                  description: v.string(),
                }),
              ),
            ),
            u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            _updatedAt: v.string(),
            urls: v.array(v.partial(v.object({}))),
            mentions: v.array(v.partial(v.object({}))),
            channels: v.array(v.partial(v.object({}))),
            md: v.array(
              v.partial(
                v.object({
                  type: v.string(),
                  value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                }),
              ),
            ),
            token: v.string(),
            alias: v.string(),
          }),
        ),
      ),
      offset: v.pipe(v.number(), v.integer()),
      count: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1OmnichannelIntegrationsHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.partial(
    v.object({
      LivechatWebhookUrl: v.pipe(
        v.string(),
        v.description('The destination webhook URL where the data will be sent.'),
      ),
      LivechatSecretToken: v.pipe(
        v.string(),
        v.description('A secret token that can be used to verify the webhook.'),
      ),
      LivechatHttpTimeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The request timeout value'),
      ),
      LivechatWebhookOnStart: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
        ),
      ),
      LivechatWebhookOnClose: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
        ),
      ),
      LivechatWebhookOnChatTaken: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
        ),
      ),
      LivechatWebhookOnChatQueued: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
        ),
      ),
      LivechatWebhookOnForward: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
        ),
      ),
      LivechatWebhookOnOfflineMsg: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
        ),
      ),
      LivechatWebhookOnVisitorMessage: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
        ),
      ),
      LivechatWebhookOnAgentMessage: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1LivechatWebhookTestHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})
