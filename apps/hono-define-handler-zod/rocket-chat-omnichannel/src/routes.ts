import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StartParamsSchema = z.string()
export const EndParamsSchema = z.string()
export const DepartmentIdParamsSchema = z.string()
export const AuthTokenParamsSchema = z.string()
export const UserIdParamsSchema = z.string()
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CountParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamsSchema = z.any()

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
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
      schema: z.object({
        success: z.boolean().exactOptional(),
        error: z.string().exactOptional(),
        errorType: z.string().exactOptional(),
      }),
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
      schema: z.object({
        success: z.boolean().exactOptional(),
        error: z.string().exactOptional(),
        errorType: z.string().exactOptional(),
      }),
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
  param: z.object({ type: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    onlyAvailable: z.stringbool().exactOptional(),
    showIdleAgents: z.stringbool().exactOptional(),
    excludeId: z.string().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    users: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          status: z.string().exactOptional(),
          statusLivechat: z.string().exactOptional(),
          name: z.string().exactOptional(),
          emails: z
            .array(
              z.object({
                address: z.string().exactOptional(),
                verified: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          livechat: z.string().exactOptional(),
          departments: z.array(z.string()).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiV1LivechatUsersTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    username: z.string().meta({ description: 'The user name that you want to register.' }),
  }),
  response: z.object({
    user: z
      .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: z.object({ type: z.string(), _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    user: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        statusLivechat: z.string().exactOptional(),
        emails: z
          .array(
            z.object({ address: z.string().exactOptional(), verified: z.string().exactOptional() }),
          )
          .exactOptional(),
        livechat: z
          .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: z.object({ type: z.string(), _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatAgentInfoRidTokenHandler = defineHandler({
  param: z.object({ rid: z.string(), token: z.string() }),
  response: z.object({
    agent: z
      .object({
        _id: z.string().exactOptional(),
        emails: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              verified: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
        livechat: z
          .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAgentNextTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: z.object({
    agent: z
      .object({
        _id: z.string().exactOptional(),
        emails: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              verified: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatAgentsSaveInfoHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    agentId: z.string().meta({ description: "Enter the agent's ID." }),
    agentData: z.object({}).meta({ description: 'Enter the agent data that you want to update.' }),
    agentDepartments: z
      .array(z.string())
      .meta({
        description:
          "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatAgentStatusHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    agentId: z
      .string()
      .meta({
        description:
          'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
        examples: ['J6Q87AnWP5aNc9xhx'],
      })
      .exactOptional(),
  }),
  response: z.object({ status: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const getApiV1OmnichannelContactHandler = defineHandler({
  query: z.object({ contactId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    contact: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        department: z.string().exactOptional(),
        name: z.string().exactOptional(),
        visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
        livechatData: z.object({}).exactOptional(),
      })
      .nullable()
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OmnichannelContactHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    token: z
      .string()
      .meta({
        description:
          'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
      }),
    name: z.string().meta({ description: 'The contact name.' }),
    email: z.string().meta({ description: 'The contact email.' }).exactOptional(),
    phone: z.string().meta({ description: 'The contact phone number.' }).exactOptional(),
    contactManager: z
      .object({ username: z.string().exactOptional() })
      .meta({ description: "The contact manager's user name." })
      .exactOptional(),
  }),
  response: z.object({ contact: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const getApiV1OmnichannelContactSearchHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    custom: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    contact: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        department: z.string().exactOptional(),
        name: z.string().exactOptional(),
        visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        lastChat: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        livechatData: z.object({ hobby: z.string().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OmnichannelContactsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z.string().meta({ description: "The contact's name." }),
    phones: z.array(z.string()).meta({ description: "An array of the contact's phone number(s)." }),
    emails: z
      .array(z.string())
      .meta({ description: "An array of the contact's email address(es)." }),
    customFields: z.object({}).meta({ description: 'The custom fields.' }).exactOptional(),
    contactManager: z.string().meta({ description: "The contact manager's ID." }).exactOptional(),
  }),
  response: z.object({
    contactId: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OmnichannelContactsUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({}),
  response: z.object({
    contact: z
      .object({
        _id: z.string().exactOptional(),
        createdAt: z.string().exactOptional(),
        name: z.string().exactOptional(),
        emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        phones: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
        channels: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              visitor: z
                .object({
                  visitorId: z.string().exactOptional(),
                  source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              blocked: z.boolean().exactOptional(),
              verified: z.boolean().exactOptional(),
              details: z
                .object({
                  type: z.string().exactOptional(),
                  destination: z.string().exactOptional(),
                })
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        customFields: z.object({}).exactOptional(),
        unknown: z.boolean().exactOptional(),
        preRegistration: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        conflictingFields: z.array(z.object({})).exactOptional(),
        lastChat: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        contactManager: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OmnichannelContactsConflictsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    contactId: z.string().meta({ description: "The contact's ID." }),
    name: z.string().meta({ description: "The contact's name." }).exactOptional(),
    customFields: z
      .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
      .meta({ description: 'You can enter custom fields if you have created any.' })
      .exactOptional(),
    contactManager: z
      .string()
      .meta({ description: "The contact's assigned agent or manager." })
      .exactOptional(),
    wipeConflicts: z
      .boolean()
      .meta({ description: 'To overwrite the old data with the new details, enter `true`.' })
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        _id: z.string().exactOptional(),
        createdAt: z.string().exactOptional(),
        name: z.string().exactOptional(),
        channels: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              visitor: z
                .object({
                  visitorId: z.string().exactOptional(),
                  source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              blocked: z.boolean().exactOptional(),
              verified: z.boolean().exactOptional(),
              details: z
                .object({
                  type: z.string().exactOptional(),
                  destination: z.string().exactOptional(),
                })
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              field: z.string().exactOptional(),
              value: z.string().exactOptional(),
              verifiedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        customFields: z
          .object({ field1: z.string().exactOptional(), field2: z.string().exactOptional() })
          .exactOptional(),
        unknown: z.boolean().exactOptional(),
        preRegistration: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        lastChat: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        activity: z.array(z.string()).exactOptional(),
        emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        phones: z.array(z.object({})).exactOptional(),
        conflictingFields: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OmnichannelContactsGetHandler = defineHandler({
  query: z.object({ contactId: z.string().meta({ examples: ['673c76df47a6c9b89dd263d8'] }) }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    contact: z
      .object({
        _id: z.string().exactOptional(),
        createdAt: z.string().exactOptional(),
        name: z.string().exactOptional(),
        channels: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              visitor: z
                .object({
                  visitorId: z.string().exactOptional(),
                  source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              blocked: z.boolean().exactOptional(),
              verified: z.boolean().exactOptional(),
              details: z
                .object({
                  type: z.string().exactOptional(),
                  destination: z.string().exactOptional(),
                })
                .exactOptional(),
              lastChat: z
                .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                .exactOptional(),
              field: z.string().exactOptional(),
              value: z.string().exactOptional(),
              verifiedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        customFields: z
          .object({
            'social-number': z.string().exactOptional(),
            address: z.string().exactOptional(),
            'zip-code': z.string().exactOptional(),
          })
          .exactOptional(),
        unknown: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        lastChat: z
          .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
          .exactOptional(),
        conflictingFields: z.array(z.object({})).exactOptional(),
        emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        contactManager: z.string().exactOptional(),
        phones: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OmnichannelContactsSearchHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    searchText: z
      .string()
      .meta({ examples: ['John'] })
      .exactOptional(),
    unknown: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    contacts: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          name: z.string().exactOptional(),
          emails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
          phones: z.array(z.object({})).exactOptional(),
          channels: z
            .array(
              z.object({
                name: z.string().exactOptional(),
                visitor: z
                  .object({
                    visitorId: z.string().exactOptional(),
                    source: z.object({ type: z.string().exactOptional() }).exactOptional(),
                  })
                  .exactOptional(),
                blocked: z.boolean().exactOptional(),
                verified: z.boolean().exactOptional(),
                details: z
                  .object({
                    type: z.string().exactOptional(),
                    destination: z.string().exactOptional(),
                  })
                  .exactOptional(),
                lastChat: z
                  .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          customFields: z.object({ 'social-number': z.string().exactOptional() }).exactOptional(),
          unknown: z.boolean().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          conflictingFields: z.array(z.object({})).exactOptional(),
          lastChat: z
            .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
            .exactOptional(),
          contactManager: z
            .object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OmnichannelContactsChannelsHandler = defineHandler({
  query: z.object({ contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }) }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    channels: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          visitor: z
            .object({
              visitorId: z.string().exactOptional(),
              source: z.object({ type: z.string().exactOptional() }).exactOptional(),
            })
            .exactOptional(),
          blocked: z.boolean().exactOptional(),
          verified: z.boolean().exactOptional(),
          details: z
            .object({ type: z.string().exactOptional(), destination: z.string().exactOptional() })
            .exactOptional(),
          lastChat: z
            .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
            .exactOptional(),
          field: z.string().exactOptional(),
          value: z.string().exactOptional(),
          verifiedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OmnichannelContactsHistoryHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }),
    source: z
      .string()
      .meta({ examples: ['widget'] })
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1OmnichannelContactsCheckExistenceHandler = defineHandler({
  query: z.object({
    contactId: z
      .string()
      .meta({ examples: ['673c76df47a6c9b89dd263d8'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['example@mail.com'] })
      .exactOptional(),
    phone: z
      .string()
      .meta({ examples: ['01234567843'] })
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ exists: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
})

export const postApiV1OmnichannelContactsBlockHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    visitor: z
      .object({
        visitorId: z
          .string()
          .meta({
            description:
              "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
            examples: ['68f0d2c201e202fefed83672'],
          }),
        source: z
          .object({
            type: z
              .string()
              .meta({
                description: 'Enter the type of channel from which you want to block the contact.',
                examples: ['widget'],
              }),
          })
          .meta({
            description:
              "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
          }),
      })
      .meta({
        description:
          'The visitor object contains the details of the contact that you want to block.',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1OmnichannelContactsUnblockHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    visitor: z
      .object({
        visitorId: z
          .string()
          .meta({
            description: 'Enter the visitor ID of the contact that you want to unblock.',
            examples: ['68f0d2c201e202fefed83672'],
          }),
        source: z
          .object({
            type: z
              .string()
              .meta({
                description:
                  'Enter the type of channel from which you want to unblock the contact.',
                examples: ['widget'],
              }),
          })
          .meta({
            description:
              'The source object contains the channels from which you want to unblock the contact.',
          }),
      })
      .meta({
        description:
          'The visitor object contains the details of the contact that you want to unblock.',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatAnalyticsAgentOverviewHandler = defineHandler({
  query: z.object({
    name: z.string(),
    from: z.string(),
    to: z.string(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    head: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
    data: z
      .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsOverviewHandler = defineHandler({
  query: z.object({
    name: z.string(),
    from: z.string(),
    to: z.string(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.array(
    z.object({
      title: z.string().exactOptional(),
      value: z.xor([z.string(), z.int()]).exactOptional(),
    }),
  ),
})

export const getApiV1LivechatConfigHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional(), department: z.string().exactOptional() }),
  response: z.object({
    config: z
      .object({
        enabled: z.boolean().exactOptional(),
        settings: z
          .object({
            registrationForm: z.boolean().exactOptional(),
            allowSwitchingDepartments: z.boolean().exactOptional(),
            nameFieldRegistrationForm: z.boolean().exactOptional(),
            emailFieldRegistrationForm: z.boolean().exactOptional(),
            displayOfflineForm: z.boolean().exactOptional(),
            videoCall: z.boolean().exactOptional(),
            fileUpload: z.boolean().exactOptional(),
            language: z.string().exactOptional(),
            transcript: z.boolean().exactOptional(),
            historyMonitorType: z.string().exactOptional(),
            forceAcceptDataProcessingConsent: z.boolean().exactOptional(),
            showConnecting: z.boolean().exactOptional(),
            agentHiddenInfo: z.boolean().exactOptional(),
            clearLocalStorageWhenChatEnded: z.boolean().exactOptional(),
            limitTextLength: z.boolean().exactOptional(),
          })
          .exactOptional(),
        theme: z
          .object({
            title: z.string().exactOptional(),
            color: z.string().exactOptional(),
            offlineTitle: z.string().exactOptional(),
            offlineColor: z.string().exactOptional(),
            actionLinks: z
              .array(
                z.object({
                  icon: z.string().exactOptional(),
                  i18nLabel: z.string().exactOptional(),
                  method_id: z.string().exactOptional(),
                  params: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        messages: z
          .object({
            offlineMessage: z.string().exactOptional(),
            offlineSuccessMessage: z.string().exactOptional(),
            offlineUnavailableMessage: z.string().exactOptional(),
            conversationFinishedMessage: z.string().exactOptional(),
            transcriptMessage: z.string().exactOptional(),
          })
          .exactOptional(),
        survey: z
          .object({
            items: z.array(z.string()).exactOptional(),
            values: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        departments: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              showOnRegistration: z.boolean().exactOptional(),
              showOnOfflineForm: z.boolean().exactOptional(),
              departmentsAllowedToForward: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        online: z.boolean().exactOptional(),
        guest: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            token: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        room: z
          .object({
            _id: z.string().exactOptional(),
            servedBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            open: z.boolean().exactOptional(),
          })
          .exactOptional(),
        agent: z
          .object({
            _id: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            name: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatRoomsHandler = defineHandler({
  query: z.object({
    agents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
    open: z.stringbool().exactOptional(),
    createdAt: z.string().exactOptional(),
    closedAt: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    customFields: z.string().exactOptional(),
    roomName: z.string().exactOptional(),
    onhold: z.stringbool().exactOptional(),
    queued: z.string().exactOptional(),
    units: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    rooms: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          msgs: z.int().exactOptional(),
          usersCount: z.int().exactOptional(),
          lm: z.string().exactOptional(),
          fname: z.string().exactOptional(),
          t: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          v: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              token: z.string().exactOptional(),
              status: z.string().exactOptional(),
            })
            .exactOptional(),
          servedBy: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              ts: z.string().exactOptional(),
            })
            .exactOptional(),
          cl: z.boolean().exactOptional(),
          open: z.boolean().exactOptional(),
          waitingResponse: z.boolean().exactOptional(),
          departmentId: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          lastMessage: z
            .object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              token: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              newRoom: z.boolean().exactOptional(),
              showConnecting: z.boolean().exactOptional(),
            })
            .exactOptional(),
          metrics: z
            .object({ v: z.object({ lq: z.string().exactOptional() }).exactOptional() })
            .exactOptional(),
          livechatData: z.object({ docId: z.string().exactOptional() }).exactOptional(),
          tags: z.array(z.string()).exactOptional(),
          name: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatRoomHandler = defineHandler({
  query: z.object({
    token: z.string(),
    rid: z.string().exactOptional(),
    agentId: z.string().exactOptional(),
  }),
  response: z.object({
    room: z
      .object({
        _id: z.string().exactOptional(),
        fname: z.string().exactOptional(),
        t: z.string().exactOptional(),
        v: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            token: z.string().exactOptional(),
            status: z.string().exactOptional(),
            lastMessageTs: z.string().exactOptional(),
          })
          .exactOptional(),
        departmentId: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        ro: z.boolean().exactOptional(),
        sysMes: z.boolean().exactOptional(),
        open: z.boolean().exactOptional(),
        msgs: z.int().exactOptional(),
        ts: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        lm: z.string().exactOptional(),
        customFields: z
          .object({ salesforceCrmContactId: z.string().exactOptional() })
          .exactOptional(),
        usersCount: z.int().exactOptional(),
        cl: z.boolean().exactOptional(),
        departmentAncestors: z.array(z.string()).exactOptional(),
        lastMessage: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            token: z.string().exactOptional(),
            alias: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            md: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  value: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            newRoom: z.boolean().exactOptional(),
            showConnecting: z.boolean().exactOptional(),
          })
          .exactOptional(),
        metrics: z
          .object({
            reaction: z
              .object({
                fd: z.string().exactOptional(),
                ft: z.number().exactOptional(),
                tt: z.number().exactOptional(),
              })
              .exactOptional(),
            response: z
              .object({
                avg: z.number().exactOptional(),
                fd: z.string().exactOptional(),
                ft: z.number().exactOptional(),
                total: z.int().exactOptional(),
                tt: z.number().exactOptional(),
              })
              .exactOptional(),
            v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
            servedBy: z.object({ lr: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        servedBy: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            ts: z.string().exactOptional(),
          })
          .exactOptional(),
        waitingResponse: z.boolean().exactOptional(),
      })
      .exactOptional(),
    newRoom: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomCloseHandler = defineHandler({
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.', examples: ['XFzMqgn33DcsQkpJp'] }),
    token: z.string().meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
  }),
  response: z.object({
    rid: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomCloseByUserHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    rid: z.string().meta({ description: 'Enter the room ID.', examples: ['8ceKgWvo5qT5TrCRN'] }),
    comment: z
      .string()
      .meta({
        description:
          'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
      })
      .exactOptional(),
    forceClose: z
      .boolean()
      .meta({
        description:
          'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Add [tags](https://docs.rocket.chat/docs/tags).' })
      .exactOptional(),
    generateTranscriptPdf: z
      .boolean()
      .meta({ description: 'Enter whether you want to generate a conversation transcript PDF.' })
      .exactOptional(),
    transcriptEmail: z
      .object({
        sendToVisitor: z
          .boolean()
          .meta({ description: 'Enter whether you want to send the transcript to the visitor.' })
          .exactOptional(),
        requestData: z
          .object({
            email: z
              .string()
              .meta({
                description:
                  "Enter the visitor's email ID to whom you want to send the transcript.",
              })
              .exactOptional(),
            subject: z
              .string()
              .meta({ description: 'Enter a subject for the email.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatRoomJoinHandler = defineHandler({
  query: z.object({ roomId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatRoomSaveInfoHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    guestData: z
      .object({
        _id: z.string().meta({ description: 'The guest ID.' }),
        name: z.string().meta({ description: 'The name  of the guest.' }).exactOptional(),
        email: z.string().meta({ description: 'The email of the guest.' }).exactOptional(),
        phone: z.string().meta({ description: 'The contact of the guest. ' }).exactOptional(),
        livechatData: z
          .object({})
          .meta({ description: 'Custom fields information.' })
          .exactOptional(),
      })
      .exactOptional(),
    roomData: z
      .object({
        _id: z.string().meta({ description: 'The room ID.' }),
        topic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'An array of tags to be associated with the room.' })
          .exactOptional(),
        priorityId: z
          .string()
          .meta({ description: 'The priority ID of the room.' })
          .exactOptional(),
        slaId: z.string().meta({ description: 'The SLA priority ID of the room.' }).exactOptional(),
        livechatData: z
          .object({})
          .meta({ description: 'Custom fields information.' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatRoomForwardHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: 'The room ID.' }),
    userId: z.string().meta({ description: 'The new agent ID.' }).exactOptional(),
    departmentId: z.string().meta({ description: 'The new department ID.' }).exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatTransferHistoryRidHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    history: z.array(z.object({})).exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    data: z
      .object({
        history: z
          .array(
            z.object({
              transferredBy: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                })
                .exactOptional(),
              ts: z.string().exactOptional(),
              scope: z.string().exactOptional(),
              previousDepartment: z.string().exactOptional(),
              nextDepartment: z
                .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      })
      .exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomSurveyHandler = defineHandler({
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.' }),
    token: z.string().meta({ description: 'The visitor token.' }),
    data: z
      .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
      .meta({ description: 'An array of object with `name` and `value` to provide feedback.' }),
  }),
  response: z.object({
    rid: z.string().exactOptional(),
    data: z.object({ additionalFeedback: z.string().exactOptional() }).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomOnHoldHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({ roomId: z.string().meta({ description: 'Active Omnichannel room ID.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatUploadRidHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-visitor-token': z.string() }),
  form: z.object({
    file: z.string().meta({ description: 'The file to be uploaded.' }),
    description: z.string().meta({ description: 'The file description.' }).exactOptional(),
  }),
  response: z.object({
    _id: z.string().exactOptional(),
    rid: z.string().exactOptional(),
    msg: z.string().exactOptional(),
    token: z.string().exactOptional(),
    file: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
    attachments: z
      .array(
        z.object({
          ts: z.string().exactOptional(),
          title: z.string().exactOptional(),
          title_link: z.string().exactOptional(),
          title_link_download: z.boolean().exactOptional(),
          image_dimensions: z
            .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
            .exactOptional(),
          image_preview: z.string().exactOptional(),
          image_url: z.string().exactOptional(),
          image_type: z.string().exactOptional(),
          image_size: z.int().exactOptional(),
          type: z.string().exactOptional(),
          description: z.string().exactOptional(),
          descriptionMd: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    alias: z.string().exactOptional(),
    ts: z.string().exactOptional(),
    u: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
      })
      .exactOptional(),
    _updatedAt: z.string().exactOptional(),
    urls: z.array(z.object({})).exactOptional(),
    mentions: z.array(z.object({})).exactOptional(),
    channels: z.array(z.object({})).exactOptional(),
    newRoom: z.boolean().exactOptional(),
    showConnecting: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    priorityId: z.string().meta({ description: 'The ID of the priority to set.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const deleteApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatRoomsRemoveAllClosedRoomsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    removedRooms: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatRoomsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z
      .string()
      .meta({
        description: 'Enter the ID of the closed livechat room that you want to delete.',
        examples: ['nXHYnNu38qKRRtZDi'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatRoomResumeOnHoldHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z
      .string()
      .meta({
        description: 'Enter the Omnichannel room ID that you want to resume.',
        examples: ['dCBiZX3XPWyPsa6pt'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatRoomsFiltersHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    filters: z
      .array(
        z.object({
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          alias: z.string().exactOptional(),
          sidebarIcon: z.string().exactOptional(),
          defaultIcon: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatVisitorDepartmentTransferHandler = defineHandler({
  json: z.object({
    token: z
      .string()
      .meta({
        description: 'Enter the visitor token.',
        examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
      }),
    rid: z.string().meta({ description: 'Enter the room ID.', examples: ['dCBiZX3XPWyPsa6pt'] }),
    department: z
      .string()
      .meta({
        description: 'Enter the department ID to which you want to transfer the chat.',
        examples: ['68304887113ac52640bc1ca6'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatDepartmentHandler = defineHandler({
  query: z.object({
    text: z.string().exactOptional(),
    enabled: z.stringbool().exactOptional(),
    showArchived: z.stringbool().exactOptional(),
    onlyMyDepartments: z.stringbool().exactOptional(),
    excludeDepartmentId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          showOnRegistration: z.boolean().exactOptional(),
          showOnOfflineForm: z.boolean().exactOptional(),
          requestTagBeforeClosingChat: z.boolean().exactOptional(),
          email: z.string().exactOptional(),
          chatClosingTags: z.array(z.object({})).exactOptional(),
          offlineMessageChannelName: z.string().exactOptional(),
          abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
          waitingQueueMessage: z.string().exactOptional(),
          departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
          fallbackForwardDepartment: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          numAgents: z.int().exactOptional(),
          type: z.string().exactOptional(),
          businessHourId: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatDepartmentHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    department: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether you want to enable the department. The value can be boolean true or false.',
          }),
        showOnRegistration: z
          .boolean()
          .meta({
            description:
              'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
          }),
        name: z.string().meta({ description: 'The name of the department you are creating.' }),
        email: z.string().meta({ description: 'The email ID associated with the department.' }),
        showOnOfflineForm: z
          .boolean()
          .meta({
            description:
              'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
          }),
        description: z
          .string()
          .meta({ description: 'A description of your department.' })
          .exactOptional(),
      })
      .meta({ description: 'The object which takes the department details.' }),
    agents: z
      .array(
        z.object({
          agentId: z
            .string()
            .meta({ description: 'The agent ID that you want to assign to the department.' })
            .exactOptional(),
          order: z
            .int()
            .meta({
              description:
                'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'The object with the agent details that you want to add to the department.',
      })
      .exactOptional(),
    departmentUnit: z
      .object({
        _id: z
          .string()
          .meta({ description: 'The id of the unit to assign the department.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
      })
      .exactOptional(),
  }),
  response: z.object({
    department: z
      .object({
        enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        numAgents: z.int().exactOptional(),
        showOnRegistration: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    agents: z
      .array(
        z.object({
          agentId: z.string().exactOptional(),
          count: z.int().exactOptional(),
          order: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatDepartmentIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  query: z.object({ includeAgents: z.stringbool().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    department: z
      .object({
        _id: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        numAgents: z.int().exactOptional(),
        showOnRegistration: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    agents: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          agentId: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          username: z.string().exactOptional(),
          count: z.int().exactOptional(),
          order: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1LivechatDepartmentIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    department: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether you want to enable the department. The value can be boolean true or false.',
          }),
        showOnRegistration: z
          .boolean()
          .meta({
            description:
              'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
          }),
        name: z.string().meta({ description: 'The name of the department you are creating.' }),
        email: z.string().meta({ description: 'The email ID associated with the department.' }),
        showOnOfflineForm: z
          .boolean()
          .meta({
            description:
              'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
          }),
        description: z
          .string()
          .meta({ description: 'A description of your department.' })
          .exactOptional(),
      })
      .meta({ description: 'The object which takes the department details.' }),
    agents: z
      .array(
        z.object({
          agentId: z
            .string()
            .meta({ description: 'The agent ID that you want to assign to the department.' })
            .exactOptional(),
          count: z.string().exactOptional(),
          order: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    departmentUnit: z
      .object({
        _id: z
          .string()
          .meta({ description: 'The id of the unit to assign the department.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
      })
      .exactOptional(),
  }),
  response: z.object({
    department: z
      .object({
        _id: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        numAgents: z.int().exactOptional(),
        showOnRegistration: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    agents: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          agentId: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          username: z.string().exactOptional(),
          count: z.int().exactOptional(),
          order: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatDepartmentIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatDepartmentAutocompleteHandler = defineHandler({
  query: z.object({
    selector: z.string(),
    onlyMyDepartments: z.stringbool().exactOptional(),
    showArchived: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    items: z
      .array(z.object({ _id: z.string().exactOptional(), name: z.string().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    agents: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          agentId: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          count: z.int().exactOptional(),
          departmentEnabled: z.boolean().exactOptional(),
          order: z.int().exactOptional(),
          username: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    upsert: z
      .array(
        z.object({
          agentId: z.string().meta({ description: 'The agent ID.' }),
          username: z.string().meta({ description: 'The user name of the agent.' }),
        }),
      )
      .meta({ description: 'The object that contains the agent details.' }),
    remove: z
      .array(z.object({}))
      .meta({
        description: 'The object containing the details of the agent that you want to remove.',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatDepartmentListByIdsHandler = defineHandler({
  query: z.object({ ids: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          showOnRegistration: z.boolean().exactOptional(),
          showOnOfflineForm: z.boolean().exactOptional(),
          requestTagBeforeClosingChat: z.boolean().exactOptional(),
          email: z.string().exactOptional(),
          chatClosingTags: z.array(z.object({})).exactOptional(),
          offlineMessageChannelName: z.string().exactOptional(),
          abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
          waitingQueueMessage: z.string().exactOptional(),
          departmentsAllowedToForward: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          numAgents: z.int().exactOptional(),
          ancestors: z.array(z.string()).exactOptional(),
          maxNumberSimultaneousChat: z.string().exactOptional(),
          type: z.string().exactOptional(),
          visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
          parentId: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    start: z.string(),
    end: z.string(),
    answered: z.stringbool().exactOptional(),
    departmentId: z
      .string()
      .meta({ examples: ['64181a0728384134ed600dcc'] })
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(z.object({ rooms: z.int().exactOptional(), _id: z.string().exactOptional() }))
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          averageServiceTimeInSeconds: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          averageChatDurationTimeInSeconds: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          chats: z.int().exactOptional(),
          serviceTimeDuration: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          averageWaitingTimeInSeconds: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          numberOfTransferredRooms: z.int().exactOptional(),
          _id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(z.object({ abandonedRooms: z.int().exactOptional(), _id: z.string().exactOptional() }))
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    departmentId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          percentageOfAbandonedChats: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatDepartmentsArchivedHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          showOnRegistration: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          email: z.string().exactOptional(),
          showOnOfflineForm: z.boolean().exactOptional(),
          type: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
          allowReceiveForwardOffline: z.boolean().exactOptional(),
          chatClosingTags: z.array(z.object({})).exactOptional(),
          departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
          description: z.string().exactOptional(),
          fallbackForwardDepartment: z.string().exactOptional(),
          offlineMessageChannelName: z.string().exactOptional(),
          requestTagBeforeClosingChat: z.boolean().exactOptional(),
          waitingQueueMessage: z.string().exactOptional(),
          numAgents: z.int().exactOptional(),
          ancestors: z.array(z.string()).exactOptional(),
          parentId: z.string().exactOptional(),
          archived: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatDepartmentIdArchiveHandler = defineHandler({
  param: z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatDepartmentIdUnarchiveHandler = defineHandler({
  param: z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    isDepartmentCreationAvailable: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatCustomFieldsSaveHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    customFieldId: z
      .string()
      .meta({
        description: 'If you want to update an existing custom field, enter the `field` value.',
        examples: ['address'],
      })
      .exactOptional(),
    customFieldData: z
      .object({
        field: z
          .string()
          .meta({ description: 'Enter a value for the field.', examples: ['address'] })
          .exactOptional(),
        label: z
          .string()
          .meta({ description: 'Enter a label for the field.', examples: ['address-line'] })
          .exactOptional(),
        visibility: z
          .string()
          .meta({
            description:
              'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
            examples: ['visitor'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'Set the input type of this field. The options are: `input` and `select`.',
            examples: ['input'],
          })
          .exactOptional(),
        searchable: z
          .boolean()
          .meta({
            description:
              'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
          })
          .exactOptional(),
        regexp: z
          .string()
          .meta({
            description:
              'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
            examples: ['[a-z]'],
          })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Set whether or not this field should be mandatory.' })
          .exactOptional(),
        defaultValue: z
          .string()
          .meta({ description: 'Enter a default value for the field.', examples: ['default'] })
          .exactOptional(),
        options: z
          .string()
          .meta({
            description:
              'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
            examples: ['optionA, optionB'],
          })
          .exactOptional(),
        public: z
          .boolean()
          .meta({
            description:
              'If enabled, the custom field will be displayed in external applications, such as Livechat.',
          })
          .exactOptional(),
      })
      .meta({ description: 'In this object, provide the custom field data.' }),
  }),
  response: z.object({
    customField: z
      .object({
        label: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        type: z.string().exactOptional(),
        searchable: z.boolean().exactOptional(),
        regexp: z.string().exactOptional(),
        required: z.boolean().exactOptional(),
        defaultValue: z.string().exactOptional(),
        options: z.string().exactOptional(),
        public: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatCustomFieldHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The visitor token.' }),
    key: z.string().meta({ description: 'The custom field.' }),
    value: z.string().meta({ description: 'The value you want to set for the custom field.' }),
    overwrite: z.boolean().meta({ description: 'Overwrite the value of the custom field.' }),
  }),
  response: z.object({
    field: z
      .object({
        key: z.string().exactOptional(),
        value: z.string().exactOptional(),
        overwrite: z.boolean().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatCustomFieldsHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The visitor token.' }),
    customFields: z
      .array(
        z.object({
          key: z.string().meta({ description: 'The custom field.' }),
          value: z
            .string()
            .meta({ description: 'The value you want to set for the custom field.' }),
          overwrite: z.boolean().meta({ description: 'Overwrite the value of the custom field.' }),
        }),
      )
      .meta({ description: 'The object in which you must enter the custom field information.' }),
  }),
  response: z.object({
    fields: z
      .array(
        z.object({
          Key: z.string().exactOptional(),
          value: z.string().exactOptional(),
          overwrite: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatCustomFieldsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    customFields: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          label: z.string().exactOptional(),
          scope: z.string().exactOptional(),
          visibility: z.string().exactOptional(),
          regexp: z.string().exactOptional(),
          searchable: z.boolean().exactOptional(),
          type: z.string().exactOptional(),
          required: z.boolean().exactOptional(),
          defaultValue: z.string().exactOptional(),
          options: z.string().exactOptional(),
          public: z.boolean().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatCustomFieldsIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    customField: z
      .object({
        _id: z.string().exactOptional(),
        label: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        visibility: z.string().exactOptional(),
        regexp: z.string().exactOptional(),
        searchable: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        required: z.boolean().exactOptional(),
        defaultValue: z.string().exactOptional(),
        options: z.string().exactOptional(),
        public: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatCustomFieldsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    customFieldId: z
      .string()
      .meta({
        description: 'Enter the custom field name that you want to delete.',
        examples: ['class'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatPageVisitedHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'Enter the visitor token.' }),
    rid: z.string().meta({ description: 'Enter the room ID.' }).exactOptional(),
    pageInfo: z
      .object({ change: z.string(), title: z.string(), location: z.object({ href: z.string() }) })
      .meta({ description: 'Enter the page information' }),
  }),
  response: z.object({
    page: z
      .object({
        msg: z.string().exactOptional(),
        navigation: z
          .object({
            page: z
              .object({
                change: z.string().exactOptional(),
                title: z.string().exactOptional(),
                location: z.object({ href: z.string().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
            token: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatTranscriptHandler = defineHandler({
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.' }),
    token: z.string().meta({ description: 'The visitor token.' }),
    email: z
      .string()
      .meta({ description: "The visitor's email ID where the transcript should be sent." }),
  }),
  response: z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatTranscriptRidHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    email: z
      .string()
      .meta({ description: 'The email address where the transcript should be sent.' }),
    subject: z.string().meta({ description: 'The subject of the email.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const deleteApiV1LivechatTranscriptRidHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1OmnichannelRidRequestTranscriptHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatAgentsAgentIdDepartmentsHandler = defineHandler({
  param: z.object({ agentId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          agentId: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          count: z.int().exactOptional(),
          departmentEnabled: z.boolean().exactOptional(),
          order: z.int().exactOptional(),
          username: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    agents: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          averageServiceTimeInSeconds: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    agents: z
      .array(
        z.object({
          chats: z.int().exactOptional(),
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          serviceTimeDuration: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler = defineHandler({
  query: z.object({
    start: z.string(),
    end: z.string(),
    fullReport: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    agents: z
      .array(
        z.object({
          serviceHistory: z
            .array(
              z.object({
                startedAt: z.string().exactOptional(),
                stoppedAt: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          availableTimeInSeconds: z.int().exactOptional(),
          username: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAppearanceHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    appearance: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          group: z.string().exactOptional(),
          public: z.boolean().exactOptional(),
          i18nLabel: z.string().exactOptional(),
          packageValue: z.boolean().exactOptional(),
          valueSource: z.string().exactOptional(),
          hidden: z.boolean().exactOptional(),
          blocked: z.boolean().exactOptional(),
          sorter: z.int().exactOptional(),
          i18nDescription: z.string().exactOptional(),
          autocomplete: z.boolean().exactOptional(),
          ts: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          value: z.boolean().exactOptional(),
          secret: z.boolean().exactOptional(),
          section: z.string().exactOptional(),
          enterprise: z.boolean().exactOptional(),
          requiredOnWizard: z.boolean().exactOptional(),
          env: z.boolean().exactOptional(),
          enableQuery: z.string().exactOptional(),
          editor: z.string().exactOptional(),
          packageEditor: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatAppearanceHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.array(z.object({ _id: z.string(), value: z.boolean() })),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatBusinessHoursHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    businessHours: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          active: z.boolean().exactOptional(),
          type: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          workHours: z
            .array(
              z.object({
                day: z.string().exactOptional(),
                start: z
                  .object({
                    time: z.string().exactOptional(),
                    utc: z
                      .object({
                        dayOfWeek: z.string().exactOptional(),
                        time: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    cron: z
                      .object({
                        dayOfWeek: z.string().exactOptional(),
                        time: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                finish: z
                  .object({
                    time: z.string().exactOptional(),
                    utc: z
                      .object({
                        dayOfWeek: z.string().exactOptional(),
                        time: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    cron: z
                      .object({
                        dayOfWeek: z.string().exactOptional(),
                        time: z.string().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                open: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          timezone: z
            .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          departmentsToApplyBusinessHour: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatBusinessHourHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    businessHour: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        workHours: z
          .array(
            z.object({
              day: z.string().exactOptional(),
              start: z
                .object({
                  time: z.string().exactOptional(),
                  utc: z
                    .object({
                      dayOfWeek: z.string().exactOptional(),
                      time: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  cron: z
                    .object({
                      dayOfWeek: z.string().exactOptional(),
                      time: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              finish: z
                .object({
                  time: z.string().exactOptional(),
                  utc: z
                    .object({
                      dayOfWeek: z.string().exactOptional(),
                      time: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  cron: z
                    .object({
                      dayOfWeek: z.string().exactOptional(),
                      time: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              code: z.int().exactOptional(),
              open: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        timezone: z
          .object({ name: z.string().exactOptional(), utc: z.string().exactOptional() })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatBusinessHoursRemoveHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    _id: z
      .string()
      .meta({
        description: 'Enter the business hour ID that you want to delete.',
        examples: ['6953aca46ff48667974be88c'],
      }),
    type: z
      .string()
      .meta({
        description: 'Enter the type of the business hour. It can be `default` or `custom`.',
        examples: ['default'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatBusinessHoursSaveHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'Enter a name for the business hour.',
        examples: ['Support Business Hour'],
      }),
    timezoneName: z
      .string()
      .meta({
        description:
          'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
        examples: ['Asia/Bangkok'],
      }),
    daysOpen: z
      .array(z.string().meta({ examples: ['["Monday", "Tuesday", "Wednesday"]'] }))
      .meta({ description: 'Enter the days of the week that the business hour will apply to.' }),
    departmentsToApplyBusinessHour: z
      .string()
      .meta({
        description: 'Enter the department ID to which the business hour must be applied.',
        examples: ['68304887113ac52640bc1ca6'],
      }),
    active: z
      .boolean()
      .meta({
        description:
          'Enter whether or not the business hour must be active as soon as it is created.',
      }),
    type: z
      .string()
      .meta({
        description: 'Enter the type of the business hour. It can be `default` or `custom`.',
      }),
    workHours: z
      .array(
        z.object({
          day: z.string().meta({ description: 'Enter the day of the week.', examples: ['Monday'] }),
          start: z
            .string()
            .meta({
              description: 'Enter the start time of the business hour.',
              examples: ['08:00:00'],
            }),
          finish: z
            .string()
            .meta({
              description: 'Enter the end time of the business hour.',
              examples: ['16:00:00'],
            }),
          open: z
            .boolean()
            .default(true)
            .meta({
              description:
                'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
            }),
        }),
      )
      .meta({
        description:
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
      }),
    _id: z
      .string()
      .meta({
        description: 'Use this parameter to update an existing business hour.',
        examples: ['668c72e86dfe572b40b90e30'],
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    totalizers: z
      .array(z.object({ title: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler = defineHandler(
  {
    query: z.object({
      start: z.string(),
      end: z.string(),
      departmentId: z.string().exactOptional(),
    }),
    header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
    response: z.object({
      totalizers: z
        .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
        .exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  },
)

export const getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({}),
})

export const getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    totalizers: z
      .array(z.object({ title: z.string().exactOptional(), value: z.string().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    open: z.int().exactOptional(),
    closed: z.int().exactOptional(),
    queued: z.int().exactOptional(),
    onhold: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    'test.cat': z
      .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler = defineHandler({
  query: z.object({ departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    offline: z.int().exactOptional(),
    away: z.int().exactOptional(),
    busy: z.int().exactOptional(),
    available: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    Test: z
      .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
      .exactOptional(),
    Sales: z
      .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
      .exactOptional(),
    Finance: z
      .object({ open: z.int().exactOptional(), closed: z.int().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    response: z
      .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
      .exactOptional(),
    reaction: z
      .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
      .exactOptional(),
    chatDuration: z
      .object({ avg: z.int().exactOptional(), longest: z.int().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler = defineHandler({
  query: z.object({
    start: z.string().meta({ examples: ['2025-01-01'] }),
    end: z.string().meta({ examples: ['2025-10-01'] }),
    chartName: z.string().meta({ examples: ['Total_conversations'] }),
    departmentId: z
      .string()
      .meta({ examples: ['64181a0728384134ed600dcc'] })
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    chartLabel: z.string().exactOptional(),
    dataLabels: z.array(z.string()).exactOptional(),
    dataPoints: z.array(z.int()).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatInquiriesListHandler = defineHandler({
  query: z.object({
    department: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    inquiries: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          name: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          status: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatInquiriesTakeHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    inquiryId: z.string().meta({ description: 'The inquiry ID.' }),
    userId: z
      .string()
      .meta({
        description:
          "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatInquiriesQueuedForUserHandler = defineHandler({
  query: z.object({
    department: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    inquiries: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          name: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          department: z.string().exactOptional(),
          message: z.string().exactOptional(),
          status: z.string().exactOptional(),
          v: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              token: z.string().exactOptional(),
              status: z.string().exactOptional(),
            })
            .exactOptional(),
          t: z.string().exactOptional(),
          queueOrder: z.int().exactOptional(),
          estimatedWaitingTimeQueue: z.int().exactOptional(),
          estimatedServiceTimeAt: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatInquiriesGetOneHandler = defineHandler({
  query: z.object({ roomId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    inquiry: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        message: z.string().exactOptional(),
        status: z.string().exactOptional(),
        v: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            token: z.string().exactOptional(),
            status: z.string().exactOptional(),
            activity: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        t: z.string().exactOptional(),
        priorityWeight: z.int().exactOptional(),
        estimatedWaitingTimeQueue: z.int().exactOptional(),
        source: z.object({ type: z.string().exactOptional() }).exactOptional(),
        _updatedAt: z.string().exactOptional(),
        lastMessage: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            md: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  value: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        takenAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1LivechatInquirySetSLAHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: 'The room ID.' }),
    sla: z.string().meta({ description: 'Name or ID of the SLA policy.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatInquiriesReturnAsInquiryHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z
      .string()
      .meta({ description: 'Enter the room ID that you want to return to the queue.' }),
    departmentId: z
      .string()
      .meta({ description: 'Enter the department ID that the chat is part of.' })
      .exactOptional(),
  }),
  response: z.object({ result: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatIntegrationsSettingsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    settings: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          autocomplete: z.boolean().exactOptional(),
          blocked: z.boolean().exactOptional(),
          createdAt: z.string().exactOptional(),
          group: z.string().exactOptional(),
          hidden: z.boolean().exactOptional(),
          i18nDescription: z.string().exactOptional(),
          i18nLabel: z.string().exactOptional(),
          packageValue: z.string().exactOptional(),
          secret: z.boolean().exactOptional(),
          section: z.string().exactOptional(),
          sorter: z.int().exactOptional(),
          ts: z.string().exactOptional(),
          type: z.string().exactOptional(),
          value: z.string().exactOptional(),
          valueSource: z.string().exactOptional(),
          meteorSettingsValue: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatQueueHandler = defineHandler({
  query: z.object({
    departmentId: z.string().exactOptional(),
    agentId: z.string().exactOptional(),
    includeOfflineAgents: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    queue: z
      .array(
        z.object({
          chats: z.int().exactOptional(),
          user: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
            })
            .exactOptional(),
          department: z
            .object({ _id: z.string().exactOptional(), name: z.string().exactOptional() })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatSmsIncomingServiceHandler = defineHandler({
  param: z.object({ service: z.string() }),
  json: z.object({
    From: z.string().exactOptional(),
    To: z.string().exactOptional(),
    Body: z.string().exactOptional(),
    ToCountry: z.string().exactOptional(),
    ToState: z.string().exactOptional(),
    ToCity: z.string().exactOptional(),
    ToZip: z.string().exactOptional(),
    FromCountry: z.string().exactOptional(),
    FromState: z.string().exactOptional(),
    FromCity: z.string().exactOptional(),
    FromZip: z.string().exactOptional(),
  }),
})

export const getApiV1LivechatConfigRoutingHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    config: z
      .object({
        previewRoom: z.boolean().exactOptional(),
        showConnecting: z.boolean().exactOptional(),
        showQueue: z.boolean().exactOptional(),
        showQueueLink: z.boolean().exactOptional(),
        returnQueue: z.boolean().exactOptional(),
        enableTriggerAction: z.boolean().exactOptional(),
        autoAssignAgent: z.boolean().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatTriggersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    triggers: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          runOnce: z.boolean().exactOptional(),
          conditions: z
            .array(
              z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }),
            )
            .exactOptional(),
          actions: z
            .array(
              z.object({
                name: z.string().exactOptional(),
                params: z
                  .object({ sender: z.string().exactOptional(), msg: z.string().exactOptional() })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatTriggersHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    _id: z
      .string()
      .meta({
        description: 'If you want to update a trigger, enter the trigger ID.',
        examples: ['65fa8f42482d68e364'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Enter a name for the trigger.', examples: ['test-trigger'] }),
    description: z
      .string()
      .meta({
        description: 'Enter a description for the trigger.',
        examples: ['Test trigger with the endpoint.'],
      }),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the trigger is enabled for use or not.' }),
    runOnce: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the trigger will be run only once for each visitor.' }),
    conditions: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
            })
            .exactOptional(),
          value: z
            .xor([z.number(), z.string()])
            .meta({
              description:
                'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Enter the conditions for the trigger to execute.' }),
    actions: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
            })
            .exactOptional(),
          params: z
            .object({
              sender: z
                .string()
                .meta({
                  description:
                    'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                })
                .exactOptional(),
              msg: z
                .string()
                .meta({
                  description:
                    'Enter a message for the visitor, if the action `name` is `send-message`.',
                })
                .exactOptional(),
              serviceUrl: z
                .string()
                .meta({
                  description:
                    'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                  examples: ['http://localhost:3000/api/vX'],
                })
                .exactOptional(),
              serviceTimeout: z
                .number()
                .meta({
                  description:
                    'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                  examples: [5000],
                })
                .exactOptional(),
              serviceFallbackMessage: z
                .string()
                .meta({
                  description:
                    'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                  examples: ['Were sorry, we cannot complete your request'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Enter the parameter values for the trigger action.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The actions that take place once the trigger is executed.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatTriggersIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    trigger: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        runOnce: z.boolean().exactOptional(),
        conditions: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .exactOptional(),
        actions: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              params: z
                .object({ sender: z.string().exactOptional(), msg: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatTriggersIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatTriggersExternalServiceTestHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    webhookUrl: z
      .string()
      .meta({
        description: 'Enter the external webhook URL.',
        examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
      }),
    timeout: z
      .string()
      .meta({
        description:
          'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
        examples: ['10000'],
      }),
    fallbackMessage: z
      .string()
      .default('Request timeout')
      .meta({ description: 'Enter the message to send after the timeout ends.' }),
  }),
  response: z.object({
    triggerId: z.string().exactOptional(),
    response: z
      .object({
        statusCode: z.int().exactOptional(),
        contents: z
          .array(z.object({ msg: z.string().exactOptional(), order: z.int().exactOptional() }))
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatMonitorsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    monitors: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          emails: z
            .array(
              z.object({
                address: z.string().exactOptional(),
                verified: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          status: z.string().exactOptional(),
          name: z.string().exactOptional(),
          statusLivechat: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatMonitorsUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    emails: z
      .array(
        z.object({ address: z.string().exactOptional(), verified: z.boolean().exactOptional() }),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    name: z.string().exactOptional(),
    statusLivechat: z.string().exactOptional(),
    livechat: z.object({ maxNumberSimultaneousChat: z.string().exactOptional() }).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatMonitorsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    username: z
      .string()
      .meta({
        description: 'Enter the username that you want to remove as the monitor.',
        examples: ['test.user'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatMonitorsCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    username: z
      .string()
      .meta({
        description: 'Enter the username that you want to add as monitor.',
        examples: ['test.user'],
      }),
  }),
  response: z.object({
    _id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    roles: z.array(z.string()).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatPrioritiesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    priorities: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          i18n: z.string().exactOptional(),
          sortItem: z.int().exactOptional(),
          dirty: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: z.object({ priorityId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    i18n: z.string().exactOptional(),
    sortItem: z.int().exactOptional(),
    dirty: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: z.object({ priorityId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ name: z.string().meta({ description: 'The name of the priority.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ reset: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatTagsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    text: z.string().exactOptional(),
    department: z.string().exactOptional(),
    viewAll: z.stringbool().exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    tags: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          numDepartments: z.int().exactOptional(),
          departments: z.array(z.string()).exactOptional(),
          _updatedAt: z.string().exactOptional(),
          description: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatTagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    numDepartments: z.int().exactOptional(),
    departments: z.array(z.string()).exactOptional(),
    _updatedAt: z.string().exactOptional(),
    description: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatTagsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    id: z
      .string()
      .meta({
        description: 'Enter the tag ID that you want to delete.',
        examples: ['682223ba30c9c71254e46012'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatTagsSaveHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    tagData: z.object({
      name: z
        .string()
        .meta({ description: 'Enter a name for the tag.', examples: ['Support'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: "Enter the tag's description.", examples: ['Tag for support team'] })
        .exactOptional(),
    }),
    tagDepartments: z
      .array(z.string().meta({ examples: ['["68304887113ac52640bc1ca6"]'] }))
      .meta({ description: 'Enter the department IDs that can use this tag.' })
      .exactOptional(),
    _id: z
      .string()
      .meta({
        description: 'Use this parameter to update an existing tag.',
        examples: ['69536b596ff48667974be868'],
      })
      .exactOptional(),
  }),
  response: z.object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    numDepartments: z.int().exactOptional(),
    departments: z.array(z.string()).exactOptional(),
    _id: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatUnitsHandler = defineHandler({
  query: z.object({
    text: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    units: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          visibility: z.string().exactOptional(),
          type: z.string().exactOptional(),
          numMonitors: z.int().exactOptional(),
          numDepartments: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatUnitsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    unitData: z
      .object({
        name: z
          .string()
          .meta({
            description: 'The name of the unit that you are creating.',
            examples: ['unitxx2'],
          }),
        visibility: z
          .string()
          .meta({ description: 'The visibility of the unit. For example, `public` or `private`.' }),
      })
      .meta({ description: 'The object containing the unit information.' }),
    unitMonitors: z
      .array(
        z.object({
          monitorId: z
            .string()
            .meta({
              description: 'The monitor ID that you want to add to the unit.',
              examples: ['GT67Tv6x5p5y5xZWN'],
            }),
          username: z
            .string()
            .meta({ description: 'The user name of the monitor.', examples: ['testerio'] }),
        }),
      )
      .meta({ description: 'The object containing the unit monitors information.' }),
    unitDepartments: z
      .array(
        z.object({
          departmentId: z
            .string()
            .meta({
              description: 'The department ID that you want to add to the unit.',
              examples: ['CgM4vfNNtj8t4QEMd'],
            }),
        }),
      )
      .meta({ description: 'The object containing the department information.' }),
  }),
  response: z.object({
    name: z.string().exactOptional(),
    visibility: z.string().exactOptional(),
    type: z.string().exactOptional(),
    numMonitors: z.int().exactOptional(),
    numDepartments: z.int().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    _id: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatUnitsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    visibility: z.string().exactOptional(),
    type: z.string().exactOptional(),
    numMonitors: z.int().exactOptional(),
    numDepartments: z.int().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatUnitsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    unitData: z
      .object({
        name: z.string().meta({ description: 'The name of the unit that you are creating.' }),
        visibility: z
          .string()
          .meta({ description: 'The visibility of the unit. For example, `public` or `private`.' }),
      })
      .meta({ description: 'The object containing the unit data.' }),
    unitMonitors: z
      .array(
        z.object({
          monitorId: z
            .string()
            .meta({ description: 'The monitor ID that you want to add to the unit.' }),
          username: z.string().meta({ description: 'The user name of the monitor.' }),
        }),
      )
      .meta({ description: 'The object containing the unit monitors information.' }),
    unitDepartments: z
      .array(
        z.object({
          departmentId: z
            .string()
            .meta({ description: 'The department ID that you want to add to the unit.' }),
        }),
      )
      .meta({ description: 'The object containing the department information.' }),
  }),
  response: z.object({
    name: z.string().exactOptional(),
    visibility: z.string().exactOptional(),
    type: z.string().exactOptional(),
    numMonitors: z.int().exactOptional(),
    numDepartments: z.int().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    _id: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatUnitsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatUnitsUnitIdMonitorsHandler = defineHandler({
  param: z.object({ unitId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    monitors: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          monitorId: z.string().exactOptional(),
          unitId: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          username: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler = defineHandler({
  param: z.object({ unitId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    text: z.string().exactOptional(),
    onlyMyDepartments: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          showOnRegistration: z.boolean().exactOptional(),
          showOnOfflineForm: z.boolean().exactOptional(),
          requestTagBeforeClosingChat: z.boolean().exactOptional(),
          email: z.string().exactOptional(),
          chatClosingTags: z.array(z.object({})).exactOptional(),
          offlineMessageChannelName: z.string().exactOptional(),
          abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
          waitingQueueMessage: z.string().exactOptional(),
          departmentsAllowedToForward: z.array(z.object({})).exactOptional(),
          fallbackForwardDepartment: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          numAgents: z.int().exactOptional(),
          type: z.string().exactOptional(),
          ancestors: z.array(z.string()).exactOptional(),
          parentId: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsHandler = defineHandler({
  param: z.object({ unitId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    departments: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          showOnRegistration: z.boolean().exactOptional(),
          showOnOfflineForm: z.boolean().exactOptional(),
          requestTagBeforeClosingChat: z.boolean().exactOptional(),
          email: z.string().exactOptional(),
          chatClosingTags: z.array(z.string()).exactOptional(),
          offlineMessageChannelName: z.string().exactOptional(),
          maxNumberSimultaneousChat: z.string().exactOptional(),
          visitorInactivityTimeoutInSeconds: z.string().exactOptional(),
          abandonedRoomsCloseCustomMessage: z.string().exactOptional(),
          waitingQueueMessage: z.string().exactOptional(),
          departmentsAllowedToForward: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          numAgents: z.int().exactOptional(),
          ancestors: z.array(z.string()).exactOptional(),
          parentId: z.string().exactOptional(),
          fallbackForwardDepartment: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    total: z.int().exactOptional(),
    data: z
      .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string(), sort: z.any().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    total: z.int().exactOptional(),
    data: z
      .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    unspecified: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    total: z.int().exactOptional(),
    data: z
      .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    unspecified: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler = defineHandler({
  query: z.object({ start: z.string(), end: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    total: z.int().exactOptional(),
    data: z
      .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    unspecified: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler = defineHandler({
  query: z.object({
    start: z.string().meta({ examples: ['2025-06-01'] }),
    end: z.string().meta({ examples: ['2025-12-01'] }),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    total: z.int().exactOptional(),
    data: z
      .array(z.object({ label: z.string().exactOptional(), value: z.int().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatSlaHandler = defineHandler({
  query: z.object({
    text: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    sla: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          description: z.string().exactOptional(),
          dueTimeInMinutes: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatSlaHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'The name of the SLA policy.' }),
    description: z.string().meta({ description: 'The SLA description.' }),
    dueTimeInMinutes: z.int().meta({ description: 'The SLA due time.' }),
  }),
  response: z.object({
    sla: z
      .object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        dueTimeInMinutes: z.int().exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: z.object({ slaId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    dueTimeInMinutes: z.int().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: z.object({ slaId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    sla: z
      .object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        dueTimeInMinutes: z.int().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: z.object({ slaId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatVisitorHandler = defineHandler({
  json: z.object({
    visitor: z
      .object({
        name: z.string().meta({ description: "The visitor's name." }).exactOptional(),
        email: z.string().meta({ description: "The visitor's email." }).exactOptional(),
        department: z
          .string()
          .meta({ description: 'The department that the visitor wants to register to.' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'Enter a random unique string as the visitor token.' }),
        phone: z.string().meta({ description: "The visitor's phone number." }).exactOptional(),
        username: z.string().meta({ description: "The agent's username." }).exactOptional(),
        customFields: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['address'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: ['Rocket.Chat street'] })
                .exactOptional(),
              overwrite: z.boolean().exactOptional(),
            }),
          )
          .meta({
            description:
              'Enter the custom field key, value, and whether you want to overwrite this information.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Enter the body parameters in the `visitor` object.' }),
  }),
  response: z.object({
    visitor: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        name: z.string().exactOptional(),
        phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
        token: z.string().exactOptional(),
        visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        department: z.string().exactOptional(),
        externalIds: z
          .array(
            z.object({
              appId: z
                .string()
                .meta({ description: 'ID of the omnichannel app that registered this identifier.' })
                .exactOptional(),
              entityId: z
                .string()
                .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                .exactOptional(),
              metadata: z
                .any()
                .meta({ description: 'Optional app-specific metadata (e.g. WhatsApp username).' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: z.object({
    visitor: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        token: z.string().exactOptional(),
        phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
        visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        name: z.string().exactOptional(),
        livechatData: z.object({ address: z.string().exactOptional() }).exactOptional(),
        externalIds: z
          .array(
            z.object({
              appId: z
                .string()
                .meta({ description: 'ID of the omnichannel app that registered this identifier.' })
                .exactOptional(),
              entityId: z
                .string()
                .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                .exactOptional(),
              metadata: z
                .any()
                .meta({ description: 'Optional app-specific metadata (e.g. WhatsApp username).' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatVisitorTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: z.object({
    visitor: z
      .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsInfoHandler = defineHandler({
  query: z.object({ visitorId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    visitor: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        name: z.string().exactOptional(),
        phone: z.array(z.object({ phoneNumber: z.string().exactOptional() })).exactOptional(),
        visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
        department: z.string().exactOptional(),
        externalIds: z
          .array(
            z.object({
              appId: z
                .string()
                .meta({ description: 'ID of the omnichannel app that registered this identifier.' })
                .exactOptional(),
              entityId: z
                .string()
                .meta({ description: 'External identifier value (e.g. Meta BSUID).' })
                .exactOptional(),
              metadata: z
                .any()
                .meta({ description: 'Optional app-specific metadata (e.g. WhatsApp username).' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorTokenRoomHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    rooms: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          cl: z.boolean().exactOptional(),
          servedBy: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              ts: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsSearchHandler = defineHandler({
  query: z.object({
    term: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    visitors: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          name: z.string().exactOptional(),
          visitorEmails: z.array(z.object({ address: z.string().exactOptional() })).exactOptional(),
          lastChat: z
            .object({ _id: z.string().exactOptional(), ts: z.string().exactOptional() })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsPagesVisitedRoomIdHandler = defineHandler({
  param: z.object({ roomId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    pages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          groupable: z.boolean().exactOptional(),
          navigation: z
            .object({
              page: z
                .object({
                  change: z.string().exactOptional(),
                  title: z.string().exactOptional(),
                  location: z.object({ href: z.string().exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              token: z.string().exactOptional(),
            })
            .exactOptional(),
          expireAt: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          rid: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: z.object({ roomId: z.string(), visitorId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    history: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          msgs: z.int().exactOptional(),
          usersCount: z.int().exactOptional(),
          lm: z.string().exactOptional(),
          fname: z.string().exactOptional(),
          t: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          v: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              lastMessageTs: z.string().exactOptional(),
            })
            .exactOptional(),
          cl: z.boolean().exactOptional(),
          open: z.boolean().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          departmentAncestors: z.array(z.string()).exactOptional(),
          lastMessage: z
            .object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              unread: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              newRoom: z.boolean().exactOptional(),
              showConnecting: z.boolean().exactOptional(),
            })
            .exactOptional(),
          metrics: z
            .object({
              reaction: z
                .object({
                  fd: z.string().exactOptional(),
                  ft: z.number().exactOptional(),
                  tt: z.number().exactOptional(),
                })
                .exactOptional(),
              response: z
                .object({
                  avg: z.number().exactOptional(),
                  fd: z.string().exactOptional(),
                  ft: z.number().exactOptional(),
                  total: z.int().exactOptional(),
                  tt: z.number().exactOptional(),
                })
                .exactOptional(),
              v: z.object({ lq: z.string().exactOptional() }).exactOptional(),
            })
            .exactOptional(),
          waitingResponse: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: z.object({ roomId: z.string(), visitorId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    searchText: z.string().exactOptional(),
    closedChatsOnly: z.string().exactOptional(),
    servedChatsOnly: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    history: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          msgs: z.int().exactOptional(),
          fname: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          v: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              lastMessageTs: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatVisitorsAutocompleteHandler = defineHandler({
  query: z.object({ selector: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    items: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          name: z.string().exactOptional(),
          custom_name: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatVisitorStatusHandler = defineHandler({
  json: z.object({
    token: z
      .string()
      .meta({ description: 'The visitor token.', examples: ['54fc5544030bcecda0533'] }),
    status: z
      .string()
      .meta({
        description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
        examples: ['busy'],
      }),
  }),
  response: z.object({
    token: z.string().exactOptional(),
    status: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1CannedResponsesHandler = defineHandler({
  query: z.object({
    shortcut: z.string().exactOptional(),
    text: z.string().exactOptional(),
    scope: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    departmentId: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    createdBy: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    cannedResponses: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          shortcut: z.string().exactOptional(),
          text: z.string().exactOptional(),
          scope: z.string().exactOptional(),
          createdBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          _createdAt: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          tags: z.array(z.string()).exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CannedResponsesHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    shortcut: z.string().meta({ description: 'The shortcut to trigger the message snippet.' }),
    text: z.string().meta({ description: 'The message snippet.' }),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the canned response. It can either be global, user or department.',
      }),
    tags: z
      .array(z.string())
      .meta({ description: 'The tags for your canned response.' })
      .exactOptional(),
    departmentId: z
      .string()
      .meta({
        description:
          'The departmentId where the canned response belongs to. It is required if the scope is department.',
      })
      .exactOptional(),
    _id: z.string().meta({ description: "The canned response's ID." }).exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1CannedResponsesGetHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    responses: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          shortcut: z.string().exactOptional(),
          text: z.string().exactOptional(),
          scope: z.string().exactOptional(),
          departmentId: z.string().exactOptional(),
          createdBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          _createdAt: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1CannedResponsesIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    cannedResponse: z
      .object({
        _id: z.string().exactOptional(),
        shortcut: z.string().exactOptional(),
        text: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1CannedResponsesIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatMessageHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
    rid: z.string().meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] }),
    msg: z
      .string()
      .meta({ description: 'The message to send to the visitor.', examples: ['Hello World!'] }),
    _id: z
      .string()
      .meta({
        description:
          'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
        examples: ['abcdje928390'],
      })
      .exactOptional(),
    agent: z
      .object({ agentId: z.string().exactOptional(), username: z.string().exactOptional() })
      .meta({
        description:
          'Enter the ID and the username of the agent to whom you want to send the message.',
      })
      .exactOptional(),
  }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        token: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        urls: z.array(z.object({})).exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        md: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              value: z
                .array(
                  z.object({ type: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatMessagesHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    visitor: z
      .object({ token: z.string().exactOptional() })
      .meta({ description: 'The vistor token.' }),
    messages: z
      .array(z.object({ msg: z.string().exactOptional() }))
      .meta({ description: 'The array of messages.' }),
  }),
  response: z.object({
    messages: z
      .array(
        z.object({
          username: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatMessageIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  query: z.object({ token: z.string(), rid: z.string() }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        token: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        unread: z.boolean().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        urls: z.array(z.object({})).exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        md: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              value: z
                .array(
                  z.object({ type: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1LivechatMessageIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  json: z.object({
    token: z
      .string()
      .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] })
      .exactOptional(),
    rid: z
      .string()
      .meta({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] })
      .exactOptional(),
    msg: z
      .string()
      .meta({
        description: 'The updated message that you want to send.',
        examples: ['editing a livechat message...'],
      })
      .exactOptional(),
  }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        ls: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1LivechatMessageIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  json: z.object({
    token: z.string().meta({ description: 'The visitor token.' }),
    rid: z.string().meta({ description: 'The room ID.' }),
  }),
  response: z.object({
    message: z
      .object({ _id: z.string().exactOptional(), ls: z.string().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1LivechatMessagesHistoryRidHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  query: z.object({
    token: z.string(),
    ls: z.any().exactOptional(),
    end: z.any().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          token: z.string().exactOptional(),
          alias: z.string().exactOptional(),
          ls: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          _updatedAt: z.string().exactOptional(),
          editedAt: z.string().exactOptional(),
          editedBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1LivechatOfflineMessageHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Message name.' }),
    email: z.string().meta({ description: 'The visitor email.' }),
    message: z.string().meta({ description: 'Message text.' }),
    department: z.string().meta({ description: 'The department name.' }),
    host: z.string().meta({ description: 'The username of the agent.' }),
  }),
  response: z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const getApiV1LivechatRidMessagesHandler = defineHandler({
  param: z.object({ rid: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    searchTerm: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          groupable: z.boolean().exactOptional(),
          file: z
            .object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.string().exactOptional(),
              size: z.int().exactOptional(),
              format: z.string().exactOptional(),
            })
            .exactOptional(),
          files: z
            .array(
              z.object({
                _id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                type: z.string().exactOptional(),
                size: z.int().exactOptional(),
                format: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                title: z.string().exactOptional(),
                title_link: z.string().exactOptional(),
                title_link_download: z.boolean().exactOptional(),
                image_dimensions: z
                  .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                  .exactOptional(),
                image_preview: z.string().exactOptional(),
                image_url: z.string().exactOptional(),
                image_type: z.string().exactOptional(),
                image_size: z.int().exactOptional(),
                type: z.string().exactOptional(),
                description: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          md: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          token: z.string().exactOptional(),
          alias: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OmnichannelIntegrationsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    LivechatWebhookUrl: z
      .string()
      .meta({ description: 'The destination webhook URL where the data will be sent.' })
      .exactOptional(),
    LivechatSecretToken: z
      .string()
      .meta({ description: 'A secret token that can be used to verify the webhook.' })
      .exactOptional(),
    LivechatHttpTimeout: z.int().meta({ description: 'The request timeout value' }).exactOptional(),
    LivechatWebhookOnStart: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
      })
      .exactOptional(),
    LivechatWebhookOnClose: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
      })
      .exactOptional(),
    LivechatWebhookOnChatTaken: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
      })
      .exactOptional(),
    LivechatWebhookOnChatQueued: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
      })
      .exactOptional(),
    LivechatWebhookOnForward: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
      })
      .exactOptional(),
    LivechatWebhookOnOfflineMsg: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
      })
      .exactOptional(),
    LivechatWebhookOnVisitorMessage: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
      })
      .exactOptional(),
    LivechatWebhookOnAgentMessage: z
      .boolean()
      .meta({
        description:
          'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1LivechatWebhookTestHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})
