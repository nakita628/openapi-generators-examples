import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StartParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const DepartmentIdParamsSchema = type('string')
export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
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
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'onlyAvailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIdleAgents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeId?': 'string',
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'statusLivechat?': 'string',
          'name?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'livechat?': 'string',
          'departments?': 'string[]',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postApiV1LivechatUsersTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      username: type('string').describe('The user name that you want to register.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({ '_id?': 'string', 'username?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: { '~standard': type({ type: 'string', _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'username?': 'string',
        'name?': 'string',
        'status?': 'string',
        'statusLivechat?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'string' })).array(),
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: { '~standard': type({ type: 'string', _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatAgentInfoRidTokenHandler = defineHandler({
  param: { '~standard': type({ rid: 'string', token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agent?': type({
        '_id?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'status?': 'string',
        'name?': 'string',
        'username?': 'string',
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAgentNextTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agent?': type({
        '_id?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'name?': 'string',
        'username?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatAgentsSaveInfoHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      agentId: type('string').describe("Enter the agent's ID."),
      agentData: type({}).describe('Enter the agent data that you want to update.'),
      agentDepartments: type('string[]').describe(
        "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatAgentStatusHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'agentId?': type('string').describe(
        'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'status?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1OmnichannelContactHandler = defineHandler({
  query: { '~standard': type({ contactId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'contact?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'ts?': 'string',
          '_updatedAt?': 'string',
          'department?': 'string',
          'name?': 'string',
          'visitorEmails?': type(type({ 'address?': 'string' })).array(),
          'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
          'livechatData?': type({}),
        }),
      ).or('null'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OmnichannelContactHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      token: type('string').describe(
        'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
      ),
      name: type('string').describe('The contact name.'),
      'email?': type('string').describe('The contact email.'),
      'phone?': type('string').describe('The contact phone number.'),
      'contactManager?': type({ 'username?': 'string' }).describe(
        "The contact manager's user name.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'contact?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1OmnichannelContactSearchHandler = defineHandler({
  query: {
    '~standard': type({ 'email?': 'string', 'phone?': 'string', 'custom?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'contact?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'department?': 'string',
        'name?': 'string',
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'livechatData?': type({ 'hobby?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OmnichannelContactsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe("The contact's name."),
      phones: type('string[]').describe("An array of the contact's phone number(s)."),
      emails: type('string[]').describe("An array of the contact's email address(es)."),
      'customFields?': type({}).describe('The custom fields.'),
      'contactManager?': type('string').describe("The contact manager's ID."),
    })['~standard'],
  },
  response: { '~standard': type({ 'contactId?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1OmnichannelContactsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'contact?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'emails?': type(type({ 'address?': 'string' })).array(),
        'phones?': type(type({ 'phoneNumber?': 'string' })).array(),
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          }),
        ).array(),
        'customFields?': type({}),
        'unknown?': 'boolean',
        'preRegistration?': 'boolean',
        '_updatedAt?': 'string',
        'conflictingFields?': type(type({})).array(),
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'contactManager?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OmnichannelContactsConflictsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      contactId: type('string').describe("The contact's ID."),
      'name?': type('string').describe("The contact's name."),
      'customFields?': type({ 'field1?': 'string', 'field2?': 'string' }).describe(
        'You can enter custom fields if you have created any.',
      ),
      'contactManager?': type('string').describe("The contact's assigned agent or manager."),
      'wipeConflicts?': type('boolean').describe(
        'To overwrite the old data with the new details, enter `true`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            'field?': 'string',
            'value?': 'string',
            'verifiedAt?': 'string',
          }),
        ).array(),
        'customFields?': type({ 'field1?': 'string', 'field2?': 'string' }),
        'unknown?': 'boolean',
        'preRegistration?': 'boolean',
        '_updatedAt?': 'string',
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'activity?': 'string[]',
        'emails?': type(type({ 'address?': 'string' })).array(),
        'phones?': type(type({})).array(),
        'conflictingFields?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OmnichannelContactsGetHandler = defineHandler({
  query: { '~standard': type({ contactId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'contact?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'name?': 'string',
        'channels?': type(
          type({
            'name?': 'string',
            'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
            'blocked?': 'boolean',
            'verified?': 'boolean',
            'details?': type({ 'type?': 'string', 'destination?': 'string' }),
            'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            'field?': 'string',
            'value?': 'string',
            'verifiedAt?': 'string',
          }),
        ).array(),
        'customFields?': type({
          'social-number?': 'string',
          'address?': 'string',
          'zip-code?': 'string',
        }),
        'unknown?': 'boolean',
        '_updatedAt?': 'string',
        'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        'conflictingFields?': type(type({})).array(),
        'emails?': type(type({ 'address?': 'string' })).array(),
        'contactManager?': 'string',
        'phones?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OmnichannelContactsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'searchText?': 'string',
      'unknown?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'contacts?': type(
        type({
          '_id?': 'string',
          'createdAt?': 'string',
          'name?': 'string',
          'emails?': type(type({ 'address?': 'string' })).array(),
          'phones?': type(type({})).array(),
          'channels?': type(
            type({
              'name?': 'string',
              'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
              'blocked?': 'boolean',
              'verified?': 'boolean',
              'details?': type({ 'type?': 'string', 'destination?': 'string' }),
              'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
            }),
          ).array(),
          'customFields?': type({ 'social-number?': 'string' }),
          'unknown?': 'boolean',
          '_updatedAt?': 'string',
          'conflictingFields?': type(type({})).array(),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          'contactManager?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OmnichannelContactsChannelsHandler = defineHandler({
  query: { '~standard': type({ contactId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channels?': type(
        type({
          'name?': 'string',
          'visitor?': type({ 'visitorId?': 'string', 'source?': type({ 'type?': 'string' }) }),
          'blocked?': 'boolean',
          'verified?': 'boolean',
          'details?': type({ 'type?': 'string', 'destination?': 'string' }),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
          'field?': 'string',
          'value?': 'string',
          'verifiedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OmnichannelContactsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      contactId: 'string',
      'source?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1OmnichannelContactsCheckExistenceHandler = defineHandler({
  query: {
    '~standard': type({ 'contactId?': 'string', 'email?': 'string', 'phone?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'exists?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1OmnichannelContactsBlockHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      visitor: type({
        visitorId: type('string').describe(
          "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
        ),
        source: type({
          type: type('string').describe(
            'Enter the type of channel from which you want to block the contact.',
          ),
        }).describe(
          "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
        ),
      }).describe('The visitor object contains the details of the contact that you want to block.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1OmnichannelContactsUnblockHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      visitor: type({
        visitorId: type('string').describe(
          'Enter the visitor ID of the contact that you want to unblock.',
        ),
        source: type({
          type: type('string').describe(
            'Enter the type of channel from which you want to unblock the contact.',
          ),
        }).describe(
          'The source object contains the channels from which you want to unblock the contact.',
        ),
      }).describe(
        'The visitor object contains the details of the contact that you want to unblock.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatAnalyticsAgentOverviewHandler = defineHandler({
  query: {
    '~standard': type({ name: 'string', from: 'string', to: 'string', 'departmentId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'head?': type(type({ 'name?': 'string' })).array(),
      'data?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsOverviewHandler = defineHandler({
  query: {
    '~standard': type({ name: 'string', from: 'string', to: 'string', 'departmentId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'title?': 'string', 'value?': 'string | number.integer' })).array()[
      '~standard'
    ],
  },
})

export const getApiV1LivechatConfigHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string', 'department?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'config?': type({
        'enabled?': 'boolean',
        'settings?': type({
          'registrationForm?': 'boolean',
          'allowSwitchingDepartments?': 'boolean',
          'nameFieldRegistrationForm?': 'boolean',
          'emailFieldRegistrationForm?': 'boolean',
          'displayOfflineForm?': 'boolean',
          'videoCall?': 'boolean',
          'fileUpload?': 'boolean',
          'language?': 'string',
          'transcript?': 'boolean',
          'historyMonitorType?': 'string',
          'forceAcceptDataProcessingConsent?': 'boolean',
          'showConnecting?': 'boolean',
          'agentHiddenInfo?': 'boolean',
          'clearLocalStorageWhenChatEnded?': 'boolean',
          'limitTextLength?': 'boolean',
        }),
        'theme?': type({
          'title?': 'string',
          'color?': 'string',
          'offlineTitle?': 'string',
          'offlineColor?': 'string',
          'actionLinks?': type(
            type({
              'icon?': 'string',
              'i18nLabel?': 'string',
              'method_id?': 'string',
              'params?': 'string',
            }),
          ).array(),
        }),
        'messages?': type({
          'offlineMessage?': 'string',
          'offlineSuccessMessage?': 'string',
          'offlineUnavailableMessage?': 'string',
          'conversationFinishedMessage?': 'string',
          'transcriptMessage?': 'string',
        }),
        'survey?': type({ 'items?': 'string[]', 'values?': 'string[]' }),
        'departments?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'showOnRegistration?': 'boolean',
            'showOnOfflineForm?': 'boolean',
            'departmentsAllowedToForward?': 'string[]',
          }),
        ).array(),
        'online?': 'boolean',
        'guest?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'name?': 'string',
        }),
        'room?': type({
          '_id?': 'string',
          'servedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'open?': 'boolean',
        }),
        'agent?': type({
          '_id?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'name?': 'string',
          'username?': 'string',
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatRoomsHandler = defineHandler({
  query: {
    '~standard': type({
      'agents?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'departmentId?': 'string',
      'open?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAt?': 'string',
      'closedAt?': 'string',
      'tags?': 'string',
      'customFields?': 'string',
      'roomName?': 'string',
      'onhold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'queued?': 'string',
      'units?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'lm?': 'string',
          'fname?': 'string',
          't?': 'string',
          'ts?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'token?': 'string',
            'status?': 'string',
          }),
          'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
          'cl?': 'boolean',
          'open?': 'boolean',
          'waitingResponse?': 'boolean',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'token?': 'string',
            'alias?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'newRoom?': 'boolean',
            'showConnecting?': 'boolean',
          }),
          'metrics?': type({ 'v?': type({ 'lq?': 'string' }) }),
          'livechatData?': type({ 'docId?': 'string' }),
          'tags?': 'string[]',
          'name?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatRoomHandler = defineHandler({
  query: {
    '~standard': type({ token: 'string', 'rid?': 'string', 'agentId?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        't?': 'string',
        'v?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'status?': 'string',
          'lastMessageTs?': 'string',
        }),
        'departmentId?': 'string',
        'default?': 'boolean',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        'open?': 'boolean',
        'msgs?': 'number.integer',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'customFields?': type({ 'salesforceCrmContactId?': 'string' }),
        'usersCount?': 'number.integer',
        'cl?': 'boolean',
        'departmentAncestors?': 'string[]',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'token?': 'string',
          'alias?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'newRoom?': 'boolean',
          'showConnecting?': 'boolean',
        }),
        'metrics?': type({
          'reaction?': type({ 'fd?': 'string', 'ft?': 'number', 'tt?': 'number' }),
          'response?': type({
            'avg?': 'number',
            'fd?': 'string',
            'ft?': 'number',
            'total?': 'number.integer',
            'tt?': 'number',
          }),
          'v?': type({ 'lq?': 'string' }),
          'servedBy?': type({ 'lr?': 'string' }),
        }),
        'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
        'waitingResponse?': 'boolean',
      }),
      'newRoom?': 'boolean',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatRoomCloseHandler = defineHandler({
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'rid?': 'string', 'comment?': 'string', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const postApiV1LivechatRoomCloseByUserHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('Enter the room ID.'),
      'comment?': type('string').describe(
        'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
      ),
      'forceClose?': type('boolean').describe(
        'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
      ),
      'tags?': type('string[]').describe('Add [tags](https://docs.rocket.chat/docs/tags).'),
      'generateTranscriptPdf?': type('boolean').describe(
        'Enter whether you want to generate a conversation transcript PDF.',
      ),
      'transcriptEmail?': type({
        'sendToVisitor?': type('boolean').describe(
          'Enter whether you want to send the transcript to the visitor.',
        ),
        'requestData?': type({
          'email?': type('string').describe(
            "Enter the visitor's email ID to whom you want to send the transcript.",
          ),
          'subject?': type('string').describe('Enter a subject for the email.'),
        }),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatRoomJoinHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatRoomSaveInfoHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'guestData?': type({
        _id: type('string').describe('The guest ID.'),
        'name?': type('string').describe('The name  of the guest.'),
        'email?': type('string').describe('The email of the guest.'),
        'phone?': type('string').describe('The contact of the guest. '),
        'livechatData?': type({}).describe('Custom fields information.'),
      }),
      'roomData?': type({
        _id: type('string').describe('The room ID.'),
        'topic?': type('string').describe('The topic of the room.'),
        'tags?': type('string[]').describe('An array of tags to be associated with the room.'),
        'priorityId?': type('string').describe('The priority ID of the room.'),
        'slaId?': type('string').describe('The SLA priority ID of the room.'),
        'livechatData?': type({}).describe('Custom fields information.'),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatRoomForwardHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID.'),
      'userId?': type('string').describe('The new agent ID.'),
      'departmentId?': type('string').describe('The new department ID.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatTransferHistoryRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'history?': type(type({})).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'data?': type({
        'history?': type(
          type({
            'transferredBy?': type({
              '_id?': 'string',
              'username?': 'string',
              'name?': 'string',
              'type?': 'string',
            }),
            'ts?': 'string',
            'scope?': 'string',
            'previousDepartment?': 'string',
            'nextDepartment?': type({ '_id?': 'string', 'name?': 'string' }),
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatRoomSurveyHandler = defineHandler({
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
      data: type(type({ 'name?': 'string', 'value?': 'string' }))
        .array()
        .describe('An array of object with `name` and `value` to provide feedback.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rid?': 'string',
      'data?': type({ 'additionalFeedback?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatRoomOnHoldHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ roomId: type('string').describe('Active Omnichannel room ID.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatUploadRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-visitor-token': 'string' })['~standard'] },
  form: {
    '~standard': type({
      file: type('string').describe('The file to be uploaded.'),
      'description?': type('string').describe('The file description.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_id?': 'string',
      'rid?': 'string',
      'msg?': 'string',
      'token?': 'string',
      'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
      'attachments?': type(
        type({
          'ts?': 'string',
          'title?': 'string',
          'title_link?': 'string',
          'title_link_download?': 'boolean',
          'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          'image_preview?': 'string',
          'image_url?': 'string',
          'image_type?': 'string',
          'image_size?': 'number.integer',
          'type?': 'string',
          'description?': 'string',
          'descriptionMd?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
      ).array(),
      'alias?': 'string',
      'ts?': 'string',
      'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      '_updatedAt?': 'string',
      'urls?': type(type({})).array(),
      'mentions?': type(type({})).array(),
      'channels?': type(type({})).array(),
      'newRoom?': 'boolean',
      'showConnecting?': 'boolean',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ priorityId: type('string').describe('The ID of the priority to set.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatRoomsRemoveAllClosedRoomsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'removedRooms?': 'number.integer', 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1LivechatRoomsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        'Enter the ID of the closed livechat room that you want to delete.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatRoomResumeOnHoldHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('Enter the Omnichannel room ID that you want to resume.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatRoomsFiltersHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'filters?': type(
        type({
          'type?': 'string',
          'id?': 'string',
          'alias?': 'string',
          'sidebarIcon?': 'string',
          'defaultIcon?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatVisitorDepartmentTransferHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('Enter the visitor token.'),
      rid: type('string').describe('Enter the room ID.'),
      department: type('string').describe(
        'Enter the department ID to which you want to transfer the chat.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatDepartmentHandler = defineHandler({
  query: {
    '~standard': type({
      'text?': 'string',
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeDepartmentId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': type(type({})).array(),
          'fallbackForwardDepartment?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'type?': 'string',
          'businessHourId?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatDepartmentHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      department: type({
        enabled: type('boolean').describe(
          'Whether you want to enable the department. The value can be boolean true or false.',
        ),
        showOnRegistration: type('boolean').describe(
          'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
        ),
        name: type('string').describe('The name of the department you are creating.'),
        email: type('string').describe('The email ID associated with the department.'),
        showOnOfflineForm: type('boolean').describe(
          'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        ),
        'description?': type('string').describe('A description of your department.'),
      }).describe('The object which takes the department details.'),
      'agents?': type(
        type({
          'agentId?': type('string').describe(
            'The agent ID that you want to assign to the department.',
          ),
          'order?': type('number.integer').describe(
            'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
          ),
        }),
      )
        .array()
        .describe('The object with the agent details that you want to add to the department.'),
      'departmentUnit?': type({
        '_id?': type('string').describe('The id of the unit to assign the department.'),
      }).describe(
        'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'department?': type({
        'enabled?': 'boolean',
        'name?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'agents?': type(
        type({ 'agentId?': 'string', 'count?': 'number.integer', 'order?': 'number.integer' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeAgents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'department?': type({
        '_id?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'description?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          'username?': 'string',
          'count?': 'number.integer',
          'order?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1LivechatDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      department: type({
        enabled: type('boolean').describe(
          'Whether you want to enable the department. The value can be boolean true or false.',
        ),
        showOnRegistration: type('boolean').describe(
          'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
        ),
        name: type('string').describe('The name of the department you are creating.'),
        email: type('string').describe('The email ID associated with the department.'),
        showOnOfflineForm: type('boolean').describe(
          'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        ),
        'description?': type('string').describe('A description of your department.'),
      }).describe('The object which takes the department details.'),
      'agents?': type(
        type({
          'agentId?': type('string').describe(
            'The agent ID that you want to assign to the department.',
          ),
          'count?': 'string',
          'order?': 'string',
        }),
      ).array(),
      'departmentUnit?': type({
        '_id?': type('string').describe('The id of the unit to assign the department.'),
      }).describe(
        'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'department?': type({
        '_id?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'description?': 'string',
        'numAgents?': 'number.integer',
        'showOnRegistration?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          'username?': 'string',
          'count?': 'number.integer',
          'order?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatDepartmentAutocompleteHandler = defineHandler({
  query: {
    '~standard': type({
      selector: 'string',
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(type({ '_id?': 'string', 'name?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agents?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'count?': 'number.integer',
          'departmentEnabled?': 'boolean',
          'order?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      upsert: type(
        type({
          agentId: type('string').describe('The agent ID.'),
          username: type('string').describe('The user name of the agent.'),
        }),
      )
        .array()
        .describe('The object that contains the agent details.'),
      remove: type(type({}))
        .array()
        .describe('The object containing the details of the agent that you want to remove.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatDepartmentListByIdsHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'maxNumberSimultaneousChat?': 'string',
          'type?': 'string',
          'visitorInactivityTimeoutInSeconds?': 'string',
          'parentId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start: 'string',
      end: 'string',
      'answered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(type({ 'rooms?': 'number.integer', '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({ '_id?': 'string', 'averageServiceTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({ '_id?': 'string', 'averageChatDurationTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'chats?': 'number.integer',
          'serviceTimeDuration?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({ '_id?': 'string', 'averageWaitingTimeInSeconds?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({ 'numberOfTransferredRooms?': 'number.integer', '_id?': 'string' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(type({ 'abandonedRooms?': 'number.integer', '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({ '_id?': 'string', 'percentageOfAbandonedChats?': 'number.integer' }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatDepartmentsArchivedHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'showOnRegistration?': 'boolean',
          'name?': 'string',
          'email?': 'string',
          'showOnOfflineForm?': 'boolean',
          'type?': 'string',
          '_updatedAt?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'allowReceiveForwardOffline?': 'boolean',
          'chatClosingTags?': type(type({})).array(),
          'departmentsAllowedToForward?': type(type({})).array(),
          'description?': 'string',
          'fallbackForwardDepartment?': 'string',
          'offlineMessageChannelName?': 'string',
          'requestTagBeforeClosingChat?': 'boolean',
          'waitingQueueMessage?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'parentId?': 'string',
          'archived?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatDepartmentIdArchiveHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatDepartmentIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'isDepartmentCreationAvailable?': 'boolean', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const postApiV1LivechatCustomFieldsSaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'customFieldId?': type('string').describe(
        'If you want to update an existing custom field, enter the `field` value.',
      ),
      customFieldData: type({
        'field?': type('string').describe('Enter a value for the field.'),
        'label?': type('string').describe('Enter a label for the field.'),
        'visibility?': type('string').describe(
          'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
        ),
        'scope?': type('string').describe(
          'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
        ),
        'type?': type('string').describe(
          'Set the input type of this field. The options are: `input` and `select`.',
        ),
        'searchable?': type('boolean').describe(
          'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
        ),
        'regexp?': type('string').describe(
          'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
        ),
        'required?': type('boolean').describe('Set whether or not this field should be mandatory.'),
        'defaultValue?': type('string').describe('Enter a default value for the field.'),
        'options?': type('string').describe(
          'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
        ),
        'public?': type('boolean').describe(
          'If enabled, the custom field will be displayed in external applications, such as Livechat.',
        ),
      }).describe('In this object, provide the custom field data.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'customField?': type({
        'label?': 'string',
        'scope?': 'string',
        'visibility?': 'string',
        'type?': 'string',
        'searchable?': 'boolean',
        'regexp?': 'string',
        'required?': 'boolean',
        'defaultValue?': 'string',
        'options?': 'string',
        'public?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatCustomFieldHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The visitor token.'),
      key: type('string').describe('The custom field.'),
      value: type('string').describe('The value you want to set for the custom field.'),
      overwrite: type('boolean').describe('Overwrite the value of the custom field.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'field?': type({ 'key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatCustomFieldsHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The visitor token.'),
      customFields: type(
        type({
          key: type('string').describe('The custom field.'),
          value: type('string').describe('The value you want to set for the custom field.'),
          overwrite: type('boolean').describe('Overwrite the value of the custom field.'),
        }),
      )
        .array()
        .describe('The object in which you must enter the custom field information.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'fields?': type(
        type({ 'Key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatCustomFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'customFields?': type(
        type({
          '_id?': 'string',
          'label?': 'string',
          'scope?': 'string',
          'visibility?': 'string',
          'regexp?': 'string',
          'searchable?': 'boolean',
          'type?': 'string',
          'required?': 'boolean',
          'defaultValue?': 'string',
          'options?': 'string',
          'public?': 'boolean',
          '_updatedAt?': 'string',
          'id?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatCustomFieldsIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'customField?': type({
        '_id?': 'string',
        'label?': 'string',
        'scope?': 'string',
        'visibility?': 'string',
        'regexp?': 'string',
        'searchable?': 'boolean',
        'type?': 'string',
        'required?': 'boolean',
        'defaultValue?': 'string',
        'options?': 'string',
        'public?': 'boolean',
        '_updatedAt?': 'string',
        'id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatCustomFieldsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      customFieldId: type('string').describe(
        'Enter the custom field name that you want to delete.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatPageVisitedHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('Enter the visitor token.'),
      'rid?': type('string').describe('Enter the room ID.'),
      pageInfo: type({
        change: 'string',
        title: 'string',
        location: type({ href: 'string' }),
      }).describe('Enter the page information'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': type({
        'msg?': 'string',
        'navigation?': type({
          'page?': type({
            'change?': 'string',
            'title?': 'string',
            'location?': type({ 'href?': 'string' }),
          }),
          'token?': 'string',
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatTranscriptHandler = defineHandler({
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      token: type('string').describe('The visitor token.'),
      email: type('string').describe("The visitor's email ID where the transcript should be sent."),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatTranscriptRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      email: type('string').describe('The email address where the transcript should be sent.'),
      subject: type('string').describe('The subject of the email.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteApiV1LivechatTranscriptRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1OmnichannelRidRequestTranscriptHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatAgentsAgentIdDepartmentsHandler = defineHandler({
  param: { '~standard': type({ agentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'agentId?': 'string',
          'departmentId?': 'string',
          '_updatedAt?': 'string',
          'count?': 'number.integer',
          'departmentEnabled?': 'boolean',
          'order?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agents?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'averageServiceTimeInSeconds?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agents?': type(
        type({
          'chats?': 'number.integer',
          '_id?': 'string',
          'username?': 'string',
          'serviceTimeDuration?': 'number.integer',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'fullReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'agents?': type(
        type({
          'serviceHistory?': type(type({ 'startedAt?': 'string', 'stoppedAt?': 'string' })).array(),
          'availableTimeInSeconds?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAppearanceHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'appearance?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'group?': 'string',
          'public?': 'boolean',
          'i18nLabel?': 'string',
          'packageValue?': 'boolean',
          'valueSource?': 'string',
          'hidden?': 'boolean',
          'blocked?': 'boolean',
          'sorter?': 'number.integer',
          'i18nDescription?': 'string',
          'autocomplete?': 'boolean',
          'ts?': 'string',
          '_updatedAt?': 'string',
          'createdAt?': 'string',
          'value?': 'boolean',
          'secret?': 'boolean',
          'section?': 'string',
          'enterprise?': 'boolean',
          'requiredOnWizard?': 'boolean',
          'env?': 'boolean',
          'enableQuery?': 'string',
          'editor?': 'string',
          'packageEditor?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatAppearanceHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type(type({ _id: 'string', value: 'boolean' })).array()['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatBusinessHoursHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'businessHours?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'active?': 'boolean',
          'type?': 'string',
          'ts?': 'string',
          'workHours?': type(
            type({
              'day?': 'string',
              'start?': type({
                'time?': 'string',
                'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
                'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              }),
              'finish?': type({
                'time?': 'string',
                'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
                'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              }),
              'open?': 'boolean',
            }),
          ).array(),
          'timezone?': type({ 'name?': 'string', 'utc?': 'string' }),
          '_updatedAt?': 'string',
          'departmentsToApplyBusinessHour?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatBusinessHourHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'businessHour?': type({
        '_id?': 'string',
        'name?': 'string',
        'active?': 'boolean',
        'type?': 'string',
        'ts?': 'string',
        'workHours?': type(
          type({
            'day?': 'string',
            'start?': type({
              'time?': 'string',
              'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
            }),
            'finish?': type({
              'time?': 'string',
              'utc?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
              'cron?': type({ 'dayOfWeek?': 'string', 'time?': 'string' }),
            }),
            'code?': 'number.integer',
            'open?': 'boolean',
          }),
        ).array(),
        'timezone?': type({ 'name?': 'string', 'utc?': 'string' }),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatBusinessHoursRemoveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      _id: type('string').describe('Enter the business hour ID that you want to delete.'),
      type: type('string').describe(
        'Enter the type of the business hour. It can be `default` or `custom`.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatBusinessHoursSaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Enter a name for the business hour.'),
      timezoneName: type('string').describe(
        'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
      ),
      daysOpen: type('string[]').describe(
        'Enter the days of the week that the business hour will apply to.',
      ),
      departmentsToApplyBusinessHour: type('string').describe(
        'Enter the department ID to which the business hour must be applied.',
      ),
      active: type('boolean').describe(
        'Enter whether or not the business hour must be active as soon as it is created.',
      ),
      type: type('string').describe(
        'Enter the type of the business hour. It can be `default` or `custom`.',
      ),
      workHours: type(
        type({
          day: type('string').describe('Enter the day of the week.'),
          start: type('string').describe('Enter the start time of the business hour.'),
          finish: type('string').describe('Enter the end time of the business hour.'),
          open: type('boolean').describe(
            'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
          ),
        }),
      )
        .array()
        .describe(
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
        ),
      '_id?': type('string').describe('Use this parameter to update an existing business hour.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'totalizers?': type(type({ 'title?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler = defineHandler(
  {
    query: {
      '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
    },
    header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
    response: {
      '~standard': type({
        'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'success?': 'boolean',
      })['~standard'],
    },
  },
)

export const getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'open?': 'number.integer',
      'closed?': 'number.integer',
      'queued?': 'number.integer',
      'onhold?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'test.cat?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler = defineHandler({
  query: { '~standard': type({ 'departmentId?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'offline?': 'number.integer',
      'away?': 'number.integer',
      'busy?': 'number.integer',
      'available?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Test?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'Sales?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'Finance?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler = defineHandler({
  query: {
    '~standard': type({ start: 'string', end: 'string', 'departmentId?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'response?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'reaction?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'chatDuration?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      chartName: 'string',
      'departmentId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'chartLabel?': 'string',
      'dataLabels?': 'string[]',
      'dataPoints?': 'number.integer[]',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatInquiriesListHandler = defineHandler({
  query: {
    '~standard': type({
      'department?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'inquiries?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'name?': 'string',
          'ts?': 'string',
          'status?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatInquiriesTakeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      inquiryId: type('string').describe('The inquiry ID.'),
      'userId?': type('string').describe(
        "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatInquiriesQueuedForUserHandler = defineHandler({
  query: {
    '~standard': type({
      'department?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'inquiries?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'name?': 'string',
          'ts?': 'string',
          'department?': 'string',
          'message?': 'string',
          'status?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'token?': 'string',
            'status?': 'string',
          }),
          't?': 'string',
          'queueOrder?': 'number.integer',
          'estimatedWaitingTimeQueue?': 'number.integer',
          'estimatedServiceTimeAt?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatInquiriesGetOneHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'inquiry?': type({
        '_id?': 'string',
        'rid?': 'string',
        'name?': 'string',
        'ts?': 'string',
        'message?': 'string',
        'status?': 'string',
        'v?': type({
          '_id?': 'string',
          'username?': 'string',
          'token?': 'string',
          'status?': 'string',
          'activity?': 'string[]',
        }),
        't?': 'string',
        'priorityWeight?': 'number.integer',
        'estimatedWaitingTimeQueue?': 'number.integer',
        'source?': type({ 'type?': 'string' }),
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'takenAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1LivechatInquirySetSLAHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID.'),
      sla: type('string').describe('Name or ID of the SLA policy.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatInquiriesReturnAsInquiryHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('Enter the room ID that you want to return to the queue.'),
      'departmentId?': type('string').describe('Enter the department ID that the chat is part of.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'result?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatIntegrationsSettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'settings?': type(
        type({
          '_id?': 'string',
          '_updatedAt?': 'string',
          'autocomplete?': 'boolean',
          'blocked?': 'boolean',
          'createdAt?': 'string',
          'group?': 'string',
          'hidden?': 'boolean',
          'i18nDescription?': 'string',
          'i18nLabel?': 'string',
          'packageValue?': 'string',
          'secret?': 'boolean',
          'section?': 'string',
          'sorter?': 'number.integer',
          'ts?': 'string',
          'type?': 'string',
          'value?': 'string',
          'valueSource?': 'string',
          'meteorSettingsValue?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatQueueHandler = defineHandler({
  query: {
    '~standard': type({
      'departmentId?': 'string',
      'agentId?': 'string',
      'includeOfflineAgents?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'queue?': type(
        type({
          'chats?': 'number.integer',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'status?': 'string' }),
          'department?': type({ '_id?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatSmsIncomingServiceHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'From?': 'string',
      'To?': 'string',
      'Body?': 'string',
      'ToCountry?': 'string',
      'ToState?': 'string',
      'ToCity?': 'string',
      'ToZip?': 'string',
      'FromCountry?': 'string',
      'FromState?': 'string',
      'FromCity?': 'string',
      'FromZip?': 'string',
    })['~standard'],
  },
})

export const getApiV1LivechatConfigRoutingHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'config?': type({
        'previewRoom?': 'boolean',
        'showConnecting?': 'boolean',
        'showQueue?': 'boolean',
        'showQueueLink?': 'boolean',
        'returnQueue?': 'boolean',
        'enableTriggerAction?': 'boolean',
        'autoAssignAgent?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatTriggersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'triggers?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'description?': 'string',
          'enabled?': 'boolean',
          'runOnce?': 'boolean',
          'conditions?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
          'actions?': type(
            type({ 'name?': 'string', 'params?': type({ 'sender?': 'string', 'msg?': 'string' }) }),
          ).array(),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatTriggersHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      '_id?': type('string').describe('If you want to update a trigger, enter the trigger ID.'),
      name: type('string').describe('Enter a name for the trigger.'),
      description: type('string').describe('Enter a description for the trigger.'),
      enabled: type('boolean').describe('Whether the trigger is enabled for use or not.'),
      runOnce: type('boolean').describe(
        'Whether the trigger will be run only once for each visitor.',
      ),
      conditions: type(
        type({
          'name?': type('string').describe(
            'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
          ),
          'value?': type('number | string').describe(
            'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
          ),
        }),
      )
        .array()
        .describe('Enter the conditions for the trigger to execute.'),
      actions: type(
        type({
          'name?': type('string').describe(
            'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
          ),
          'params?': type({
            'sender?': type('string').describe(
              'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
            ),
            'name?': type('string').describe(
              'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
            ),
            'msg?': type('string').describe(
              'Enter a message for the visitor, if the action `name` is `send-message`.',
            ),
            'serviceUrl?': type('string').describe(
              'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
            ),
            'serviceTimeout?': type('number').describe(
              'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
            ),
            'serviceFallbackMessage?': type('string').describe(
              'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
            ),
          }).describe('Enter the parameter values for the trigger action.'),
        }),
      )
        .array()
        .describe('The actions that take place once the trigger is executed.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatTriggersIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'trigger?': type({
        '_id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'enabled?': 'boolean',
        'runOnce?': 'boolean',
        'conditions?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
        'actions?': type(
          type({ 'name?': 'string', 'params?': type({ 'sender?': 'string', 'msg?': 'string' }) }),
        ).array(),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatTriggersIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatTriggersExternalServiceTestHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      webhookUrl: type('string').describe('Enter the external webhook URL.'),
      timeout: type('string').describe(
        'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
      ),
      fallbackMessage: type('string').describe('Enter the message to send after the timeout ends.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'triggerId?': 'string',
      'response?': type({
        'statusCode?': 'number.integer',
        'contents?': type(type({ 'msg?': 'string', 'order?': 'number.integer' })).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatMonitorsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'monitors?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'status?': 'string',
          'name?': 'string',
          'statusLivechat?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatMonitorsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'username?': 'string',
      'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
      'status?': 'string',
      'name?': 'string',
      'statusLivechat?': 'string',
      'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatMonitorsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      username: type('string').describe(
        'Enter the username that you want to remove as the monitor.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatMonitorsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      username: type('string').describe('Enter the username that you want to add as monitor.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_id?': 'string',
      'username?': 'string',
      'roles?': 'string[]',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatPrioritiesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'priorities?': type(
        type({
          '_id?': 'string',
          'i18n?': 'string',
          'sortItem?': 'number.integer',
          'dirty?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: { '~standard': type({ priorityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'i18n?': 'string',
      'sortItem?': 'number.integer',
      'dirty?': 'boolean',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: { '~standard': type({ priorityId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('The name of the priority.') })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'reset?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'text?': 'string',
      'department?': 'string',
      'viewAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'tags?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'numDepartments?': 'number.integer',
          'departments?': 'string[]',
          '_updatedAt?': 'string',
          'description?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'name?': 'string',
      'numDepartments?': 'number.integer',
      'departments?': 'string[]',
      '_updatedAt?': 'string',
      'description?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatTagsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ id: type('string').describe('Enter the tag ID that you want to delete.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatTagsSaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      tagData: type({
        'name?': type('string').describe('Enter a name for the tag.'),
        'description?': type('string').describe("Enter the tag's description."),
      }),
      'tagDepartments?': type('string[]').describe(
        'Enter the department IDs that can use this tag.',
      ),
      '_id?': type('string').describe('Use this parameter to update an existing tag.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'name?': 'string',
      'description?': 'string',
      'numDepartments?': 'number.integer',
      'departments?': 'string[]',
      '_id?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatUnitsHandler = defineHandler({
  query: {
    '~standard': type({
      'text?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'units?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'visibility?': 'string',
          'type?': 'string',
          'numMonitors?': 'number.integer',
          'numDepartments?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatUnitsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      unitData: type({
        name: type('string').describe('The name of the unit that you are creating.'),
        visibility: type('string').describe(
          'The visibility of the unit. For example, `public` or `private`.',
        ),
      }).describe('The object containing the unit information.'),
      unitMonitors: type(
        type({
          monitorId: type('string').describe('The monitor ID that you want to add to the unit.'),
          username: type('string').describe('The user name of the monitor.'),
        }),
      )
        .array()
        .describe('The object containing the unit monitors information.'),
      unitDepartments: type(
        type({
          departmentId: type('string').describe(
            'The department ID that you want to add to the unit.',
          ),
        }),
      )
        .array()
        .describe('The object containing the department information.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      '_id?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatUnitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatUnitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      unitData: type({
        name: type('string').describe('The name of the unit that you are creating.'),
        visibility: type('string').describe(
          'The visibility of the unit. For example, `public` or `private`.',
        ),
      }).describe('The object containing the unit data.'),
      unitMonitors: type(
        type({
          monitorId: type('string').describe('The monitor ID that you want to add to the unit.'),
          username: type('string').describe('The user name of the monitor.'),
        }),
      )
        .array()
        .describe('The object containing the unit monitors information.'),
      unitDepartments: type(
        type({
          departmentId: type('string').describe(
            'The department ID that you want to add to the unit.',
          ),
        }),
      )
        .array()
        .describe('The object containing the department information.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'name?': 'string',
      'visibility?': 'string',
      'type?': 'string',
      'numMonitors?': 'number.integer',
      'numDepartments?': 'number.integer',
      '_updatedAt?': 'string',
      '_id?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatUnitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatUnitsUnitIdMonitorsHandler = defineHandler({
  param: { '~standard': type({ unitId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'monitors?': type(
        type({
          '_id?': 'string',
          'monitorId?': 'string',
          'unitId?': 'string',
          '_updatedAt?': 'string',
          'username?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler = defineHandler({
  param: { '~standard': type({ unitId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'text?': 'string',
      'onlyMyDepartments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': type(type({})).array(),
          'offlineMessageChannelName?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': type(type({})).array(),
          'fallbackForwardDepartment?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'type?': 'string',
          'ancestors?': 'string[]',
          'parentId?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatUnitsUnitIdDepartmentsHandler = defineHandler({
  param: { '~standard': type({ unitId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'departments?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'name?': 'string',
          'description?': 'string',
          'showOnRegistration?': 'boolean',
          'showOnOfflineForm?': 'boolean',
          'requestTagBeforeClosingChat?': 'boolean',
          'email?': 'string',
          'chatClosingTags?': 'string[]',
          'offlineMessageChannelName?': 'string',
          'maxNumberSimultaneousChat?': 'string',
          'visitorInactivityTimeoutInSeconds?': 'string',
          'abandonedRoomsCloseCustomMessage?': 'string',
          'waitingQueueMessage?': 'string',
          'departmentsAllowedToForward?': 'string',
          '_updatedAt?': 'string',
          'numAgents?': 'number.integer',
          'ancestors?': 'string[]',
          'parentId?': 'string',
          'fallbackForwardDepartment?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string', 'sort?': 'unknown' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'unspecified?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatSlaHandler = defineHandler({
  query: {
    '~standard': type({
      'text?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'sla?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'description?': 'string',
          'dueTimeInMinutes?': 'number.integer',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatSlaHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the SLA policy.'),
      description: type('string').describe('The SLA description.'),
      dueTimeInMinutes: type('number.integer').describe('The SLA due time.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'sla?': type({
        'name?': 'string',
        'description?': 'string',
        'dueTimeInMinutes?': 'number.integer',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: { '~standard': type({ slaId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'name?': 'string',
      'description?': 'string',
      'dueTimeInMinutes?': 'number.integer',
      '_updatedAt?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: { '~standard': type({ slaId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'sla?': type({
        'name?': 'string',
        'description?': 'string',
        'dueTimeInMinutes?': 'number.integer',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: { '~standard': type({ slaId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatVisitorHandler = defineHandler({
  json: {
    '~standard': type({
      visitor: type({
        'name?': type('string').describe("The visitor's name."),
        'email?': type('string').describe("The visitor's email."),
        'department?': type('string').describe(
          'The department that the visitor wants to register to.',
        ),
        token: type('string').describe('Enter a random unique string as the visitor token.'),
        'phone?': type('string').describe("The visitor's phone number."),
        'username?': type('string').describe("The agent's username."),
        'customFields?': type(
          type({ 'key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
        )
          .array()
          .describe(
            'Enter the custom field key, value, and whether you want to overwrite this information.',
          ),
      }).describe('Enter the body parameters in the `visitor` object.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'token?': 'string',
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'department?': 'string',
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        '_updatedAt?': 'string',
        'token?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'name?': 'string',
        'livechatData?': type({ 'address?': 'string' }),
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatVisitorTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'visitor?': type({ '_id?': 'string', 'ts?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsInfoHandler = defineHandler({
  query: { '~standard': type({ visitorId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'visitor?': type({
        '_id?': 'string',
        'username?': 'string',
        'status?': 'string',
        'ts?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        'phone?': type(type({ 'phoneNumber?': 'string' })).array(),
        'visitorEmails?': type(type({ 'address?': 'string' })).array(),
        'department?': 'string',
        'externalIds?': type(
          type({
            'appId?': type('string').describe(
              'ID of the omnichannel app that registered this identifier.',
            ),
            'entityId?': type('string').describe('External identifier value (e.g. Meta BSUID).'),
            'metadata?': type('unknown').describe(
              'Optional app-specific metadata (e.g. WhatsApp username).',
            ),
          }),
        )
          .array()
          .describe(
            "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
          ),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorTokenRoomHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'cl?': 'boolean',
          'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      term: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'visitors?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'visitorEmails?': type(type({ 'address?': 'string' })).array(),
          'lastChat?': type({ '_id?': 'string', 'ts?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsPagesVisitedRoomIdHandler = defineHandler({
  param: { '~standard': type({ roomId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'pages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'navigation?': type({
            'page?': type({
              'change?': 'string',
              'title?': 'string',
              'location?': type({ 'href?': 'string' }),
            }),
            'token?': 'string',
          }),
          'expireAt?': 'number.integer',
          '_updatedAt?': 'string',
          'rid?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: { '~standard': type({ roomId: 'string', visitorId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'history?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'lm?': 'string',
          'fname?': 'string',
          't?': 'string',
          'ts?': 'string',
          'departmentId?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'status?': 'string',
            'lastMessageTs?': 'string',
          }),
          'cl?': 'boolean',
          'open?': 'boolean',
          '_updatedAt?': 'string',
          'departmentAncestors?': 'string[]',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'alias?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'unread?': 'boolean',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            'newRoom?': 'boolean',
            'showConnecting?': 'boolean',
          }),
          'metrics?': type({
            'reaction?': type({ 'fd?': 'string', 'ft?': 'number', 'tt?': 'number' }),
            'response?': type({
              'avg?': 'number',
              'fd?': 'string',
              'ft?': 'number',
              'total?': 'number.integer',
              'tt?': 'number',
            }),
            'v?': type({ 'lq?': 'string' }),
          }),
          'waitingResponse?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: { '~standard': type({ roomId: 'string', visitorId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'searchText?': 'string',
      'closedChatsOnly?': 'string',
      'servedChatsOnly?': 'string',
      'source?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'history?': type(
        type({
          '_id?': 'string',
          'msgs?': 'number.integer',
          'fname?': 'string',
          'ts?': 'string',
          'v?': type({
            '_id?': 'string',
            'username?': 'string',
            'status?': 'string',
            'lastMessageTs?': 'string',
          }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatVisitorsAutocompleteHandler = defineHandler({
  query: { '~standard': type({ selector: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'custom_name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatVisitorStatusHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The visitor token.'),
      status: type('string').describe(
        "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'token?': 'string', 'status?': 'string', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const getApiV1CannedResponsesHandler = defineHandler({
  query: {
    '~standard': type({
      'shortcut?': 'string',
      'text?': 'string',
      'scope?': 'string',
      'tags?': 'string',
      'departmentId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'createdBy?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'cannedResponses?': type(
        type({
          '_id?': 'string',
          'shortcut?': 'string',
          'text?': 'string',
          'scope?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
          'tags?': 'string[]',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1CannedResponsesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      shortcut: type('string').describe('The shortcut to trigger the message snippet.'),
      text: type('string').describe('The message snippet.'),
      scope: type('string').describe(
        'The scope of the canned response. It can either be global, user or department.',
      ),
      'tags?': type('string[]').describe('The tags for your canned response.'),
      'departmentId?': type('string').describe(
        'The departmentId where the canned response belongs to. It is required if the scope is department.',
      ),
      '_id?': type('string').describe("The canned response's ID."),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1CannedResponsesGetHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'responses?': type(
        type({
          '_id?': 'string',
          'shortcut?': 'string',
          'text?': 'string',
          'scope?': 'string',
          'departmentId?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_createdAt?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1CannedResponsesIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'cannedResponse?': type({
        '_id?': 'string',
        'shortcut?': 'string',
        'text?': 'string',
        'scope?': 'string',
        'userId?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1CannedResponsesIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatMessageHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The visitor token.'),
      rid: type('string').describe('The room ID.'),
      msg: type('string').describe('The message to send to the visitor.'),
      '_id?': type('string').describe(
        'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
      ),
      'agent?': type({ 'agentId?': 'string', 'username?': 'string' }).describe(
        'Enter the ID and the username of the agent to whom you want to send the message.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'token?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatMessagesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      visitor: type({ 'token?': 'string' }).describe('The vistor token.'),
      messages: type(type({ 'msg?': 'string' }))
        .array()
        .describe('The array of messages.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messages?': type(type({ 'username?': 'string', 'msg?': 'string', 'ts?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatMessageIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', rid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'token?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'unread?': 'boolean',
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1LivechatMessageIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'token?': type('string').describe('The visitor token.'),
      'rid?': type('string').describe('The room ID.'),
      'msg?': type('string').describe('The updated message that you want to send.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'msg?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ls?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1LivechatMessageIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      token: type('string').describe('The visitor token.'),
      rid: type('string').describe('The room ID.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({ '_id?': 'string', 'ls?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LivechatMessagesHistoryRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      'ls?': 'unknown',
      'end?': 'unknown',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'token?': 'string',
          'alias?': 'string',
          'ls?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          '_updatedAt?': 'string',
          'editedAt?': 'string',
          'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'urls?': type(type({})).array(),
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1LivechatOfflineMessageHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Message name.'),
      email: type('string').describe('The visitor email.'),
      message: type('string').describe('Message text.'),
      department: type('string').describe('The department name.'),
      host: type('string').describe('The username of the agent.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1LivechatRidMessagesHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'searchTerm?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'file?': type({
            '_id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'size?': 'number.integer',
            'format?': 'string',
          }),
          'files?': type(
            type({
              '_id?': 'string',
              'name?': 'string',
              'type?': 'string',
              'size?': 'number.integer',
              'format?': 'string',
            }),
          ).array(),
          'attachments?': type(
            type({
              'title?': 'string',
              'title_link?': 'string',
              'title_link_download?': 'boolean',
              'image_dimensions?': type({
                'width?': 'number.integer',
                'height?': 'number.integer',
              }),
              'image_preview?': 'string',
              'image_url?': 'string',
              'image_type?': 'string',
              'image_size?': 'number.integer',
              'type?': 'string',
              'description?': 'string',
            }),
          ).array(),
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'token?': 'string',
          'alias?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OmnichannelIntegrationsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'LivechatWebhookUrl?': type('string').describe(
        'The destination webhook URL where the data will be sent.',
      ),
      'LivechatSecretToken?': type('string').describe(
        'A secret token that can be used to verify the webhook.',
      ),
      'LivechatHttpTimeout?': type('number.integer').describe('The request timeout value'),
      'LivechatWebhookOnStart?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
      ),
      'LivechatWebhookOnClose?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
      ),
      'LivechatWebhookOnChatTaken?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
      ),
      'LivechatWebhookOnChatQueued?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
      ),
      'LivechatWebhookOnForward?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
      ),
      'LivechatWebhookOnOfflineMsg?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
      ),
      'LivechatWebhookOnVisitorMessage?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
      ),
      'LivechatWebhookOnAgentMessage?': type('boolean').describe(
        'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LivechatWebhookTestHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})
