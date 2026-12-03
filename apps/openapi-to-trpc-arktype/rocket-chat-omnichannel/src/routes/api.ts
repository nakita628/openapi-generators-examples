import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1LivechatUsersType: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        type: 'string',
        'onlyAvailable?': 'boolean',
        'showIdleAgents?': 'boolean',
        'excludeId?': 'string',
        'text?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUsersType: t.procedure
    .input(
      type({
        type: 'string',
        username: type('string').describe('The user name that you want to register.'),
      }),
    )
    .output(
      type({ 'user?': type({ '_id?': 'string', 'username?': 'string' }), 'success?': 'boolean' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUsersTypeId: t.procedure
    .input(type({ type: 'string', _id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatUsersTypeId: t.procedure
    .input(type({ type: 'string', _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentInfoRidToken: t.procedure
    .input(type({ rid: 'string', token: 'string' }))
    .output(
      type({
        'agent?': type({
          '_id?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'status?': 'string',
          'name?': 'string',
          'username?': 'string',
          'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentNextToken: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        'agent?': type({
          '_id?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'name?': 'string',
          'username?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAgentsSaveInfo: t.procedure
    .input(
      type({
        agentId: type('string').describe("Enter the agent's ID."),
        agentData: type({}).describe('Enter the agent data that you want to update.'),
        agentDepartments: type('string[]').describe(
          "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAgentStatus: t.procedure
    .input(
      type({
        'agentId?': type('string').describe(
          'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
        ),
      }),
    )
    .output(type({ 'status?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContact: t.procedure
    .input(type({ contactId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContact: t.procedure
    .input(
      type({
        token: type('string').describe(
          'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
        ),
        name: type('string').describe('The contact name.'),
        'email?': type('string').describe('The contact email.'),
        'phone?': type('string').describe('The contact phone number.'),
        'contactManager?': type({ 'username?': 'string' }).describe(
          "The contact manager's user name.",
        ),
      }),
    )
    .output(type({ 'contact?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactSearch: t.procedure
    .input(type({ 'email?': 'string', 'phone?': 'string', 'custom?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContacts: t.procedure
    .input(
      type({
        name: type('string').describe("The contact's name."),
        phones: type('string[]').describe("An array of the contact's phone number(s)."),
        emails: type('string[]').describe("An array of the contact's email address(es)."),
        'customFields?': type({}).describe('The custom fields.'),
        'contactManager?': type('string').describe("The contact manager's ID."),
      }),
    )
    .output(type({ 'contactId?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsUpdate: t.procedure
    .input(type({}))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsConflicts: t.procedure
    .input(
      type({
        contactId: type('string').describe("The contact's ID."),
        'name?': type('string').describe("The contact's name."),
        'customFields?': type({ 'field1?': 'string', 'field2?': 'string' }).describe(
          'You can enter custom fields if you have created any.',
        ),
        'contactManager?': type('string').describe("The contact's assigned agent or manager."),
        'wipeConflicts?': type('boolean').describe(
          'To overwrite the old data with the new details, enter `true`.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsGet: t.procedure
    .input(type({ contactId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsSearch: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'searchText?': 'string',
        'unknown?': 'boolean',
      }),
    )
    .output(
      type({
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
                'visitor?': type({
                  'visitorId?': 'string',
                  'source?': type({ 'type?': 'string' }),
                }),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsChannels: t.procedure
    .input(type({ contactId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsHistory: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        contactId: 'string',
        'source?': 'string',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OmnichannelContactsCheckExistence: t.procedure
    .input(type({ 'contactId?': 'string', 'email?': 'string', 'phone?': 'string' }))
    .output(type({ 'exists?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsBlock: t.procedure
    .input(
      type({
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
        }).describe(
          'The visitor object contains the details of the contact that you want to block.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelContactsUnblock: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentOverview: t.procedure
    .input(type({ name: 'string', from: 'string', to: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'head?': type(type({ 'name?': 'string' })).array(),
        'data?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsOverview: t.procedure
    .input(type({ name: 'string', from: 'string', to: 'string', 'departmentId?': 'string' }))
    .output(type(type({ 'title?': 'string', 'value?': 'string | number.integer' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatConfig: t.procedure
    .input(type({ 'token?': 'string', 'department?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRooms: t.procedure
    .input(
      type({
        'agents?': 'string[]',
        'departmentId?': 'string',
        'open?': 'boolean',
        'createdAt?': 'string',
        'closedAt?': 'string',
        'tags?': 'string',
        'customFields?': 'string',
        'roomName?': 'string',
        'onhold?': 'boolean',
        'queued?': 'string',
        'units?': 'string[]',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoom: t.procedure
    .input(type({ token: 'string', 'rid?': 'string', 'agentId?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomClose: t.procedure
    .input(
      type({
        rid: type('string').describe('The room ID.'),
        token: type('string').describe('The visitor token.'),
      }),
    )
    .output(type({ 'rid?': 'string', 'comment?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomCloseByUser: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoomJoin: t.procedure
    .input(type({ roomId: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomSaveInfo: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomForward: t.procedure
    .input(
      type({
        roomId: type('string').describe('The room ID.'),
        'userId?': type('string').describe('The new agent ID.'),
        'departmentId?': type('string').describe('The new department ID.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTransferHistoryRid: t.procedure
    .input(
      type({
        rid: 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomSurvey: t.procedure
    .input(
      type({
        rid: type('string').describe('The room ID.'),
        token: type('string').describe('The visitor token.'),
        data: type(type({ 'name?': 'string', 'value?': 'string' }))
          .array()
          .describe('An array of object with `name` and `value` to provide feedback.'),
      }),
    )
    .output(
      type({
        'rid?': 'string',
        'data?': type({ 'additionalFeedback?': 'string' }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomOnHold: t.procedure
    .input(type({ roomId: type('string').describe('Active Omnichannel room ID.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUploadRid: t.procedure
    .input(type({ rid: 'string' }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomRidPriority: t.procedure
    .input(
      type({
        rid: 'string',
        priorityId: type('string').describe('The ID of the priority to set.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatRoomRidPriority: t.procedure
    .input(type({ rid: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomsRemoveAllClosedRooms: t.procedure
    .output(type({ 'removedRooms?': 'number.integer', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomsDelete: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          'Enter the ID of the closed livechat room that you want to delete.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatRoomResumeOnHold: t.procedure
    .input(
      type({
        roomId: type('string').describe('Enter the Omnichannel room ID that you want to resume.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRoomsFilters: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitorDepartmentTransfer: t.procedure
    .input(
      type({
        token: type('string').describe('Enter the visitor token.'),
        rid: type('string').describe('Enter the room ID.'),
        department: type('string').describe(
          'Enter the department ID to which you want to transfer the chat.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartment: t.procedure
    .input(
      type({
        'text?': 'string',
        'enabled?': 'boolean',
        'showArchived?': 'boolean',
        'onlyMyDepartments?': 'boolean',
        'excludeDepartmentId?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartment: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentId: t.procedure
    .input(type({ 'includeAgents?': 'boolean', _id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatDepartmentId: t.procedure
    .input(
      type({
        _id: 'string',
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatDepartmentId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentAutocomplete: t.procedure
    .input(
      type({ selector: 'string', 'onlyMyDepartments?': 'boolean', 'showArchived?': 'boolean' }),
    )
    .output(
      type({
        'items?': type(type({ '_id?': 'string', 'name?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentIdAgents: t.procedure
    .input(
      type({
        _id: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdAgents: t.procedure
    .input(
      type({
        _id: 'string',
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentListByIds: t.procedure
    .input(type({ ids: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAmountOfChats: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        start: 'string',
        end: 'string',
        'answered?': 'boolean',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(type({ 'rooms?': 'number.integer', '_id?': 'string' })).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageServiceTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ '_id?': 'string', 'averageServiceTimeInSeconds?': 'number.integer' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ '_id?': 'string', 'averageChatDurationTimeInSeconds?': 'number.integer' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalServiceTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsAverageWaitingTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ '_id?': 'string', 'averageWaitingTimeInSeconds?': 'number.integer' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalTransferredChats: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ 'numberOfTransferredRooms?': 'number.integer', '_id?': 'string' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ 'abandonedRooms?': 'number.integer', '_id?': 'string' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'departmentId?': 'string',
      }),
    )
    .output(
      type({
        'departments?': type(
          type({ '_id?': 'string', 'percentageOfAbandonedChats?': 'number.integer' }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentsArchived: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdArchive: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatDepartmentIdUnarchive: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatDepartmentIsDepartmentCreationAvailable: t.procedure
    .output(type({ 'isDepartmentCreationAvailable?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFieldsSave: t.procedure
    .input(
      type({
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
          'required?': type('boolean').describe(
            'Set whether or not this field should be mandatory.',
          ),
          'defaultValue?': type('string').describe('Enter a default value for the field.'),
          'options?': type('string').describe(
            'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
          ),
          'public?': type('boolean').describe(
            'If enabled, the custom field will be displayed in external applications, such as Livechat.',
          ),
        }).describe('In this object, provide the custom field data.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomField: t.procedure
    .input(
      type({
        token: type('string').describe('The visitor token.'),
        key: type('string').describe('The custom field.'),
        value: type('string').describe('The value you want to set for the custom field.'),
        overwrite: type('boolean').describe('Overwrite the value of the custom field.'),
      }),
    )
    .output(
      type({
        'field?': type({ 'key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFields: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
        'fields?': type(
          type({ 'Key?': 'string', 'value?': 'string', 'overwrite?': 'boolean' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatCustomFields: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'text?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatCustomFieldsId: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatCustomFieldsDelete: t.procedure
    .input(
      type({
        customFieldId: type('string').describe(
          'Enter the custom field name that you want to delete.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatPageVisited: t.procedure
    .input(
      type({
        token: type('string').describe('Enter the visitor token.'),
        'rid?': type('string').describe('Enter the room ID.'),
        pageInfo: type({
          change: 'string',
          title: 'string',
          location: type({ href: 'string' }),
        }).describe('Enter the page information'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTranscript: t.procedure
    .input(
      type({
        rid: type('string').describe('The room ID.'),
        token: type('string').describe('The visitor token.'),
        email: type('string').describe(
          "The visitor's email ID where the transcript should be sent.",
        ),
      }),
    )
    .output(type({ 'message?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTranscriptRid: t.procedure
    .input(
      type({
        rid: 'string',
        email: type('string').describe('The email address where the transcript should be sent.'),
        subject: type('string').describe('The subject of the email.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatTranscriptRid: t.procedure
    .input(type({ rid: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelRidRequestTranscript: t.procedure
    .input(type({ rid: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAgentsAgentIdDepartments: t.procedure
    .input(type({ agentId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsAverageServiceTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsTotalServiceTime: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsAgentsAvailableForServiceHistory: t.procedure
    .input(
      type({
        start: 'string',
        end: 'string',
        'fullReport?': 'boolean',
        'offset?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
        'agents?': type(
          type({
            'serviceHistory?': type(
              type({ 'startedAt?': 'string', 'stoppedAt?': 'string' }),
            ).array(),
            'availableTimeInSeconds?': 'number.integer',
            'username?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAppearance: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatAppearance: t.procedure
    .input(type(type({ _id: 'string', value: 'boolean' })).array())
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatBusinessHours: t.procedure
    .input(
      type({
        'name?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatBusinessHour: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatBusinessHoursRemove: t.procedure
    .input(
      type({
        _id: type('string').describe('Enter the business hour ID that you want to delete.'),
        type: type('string').describe(
          'Enter the type of the business hour. It can be `default` or `custom`.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatBusinessHoursSave: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationTotalizers: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'totalizers?': type(type({ 'title?': 'string', 'value?': 'number.integer' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChatsTotalizers: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsProductivityTotalizers: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'totalizers?': type(type({ 'title?': 'string', 'value?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChats: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'open?': 'number.integer',
        'closed?': 'number.integer',
        'queued?': 'number.integer',
        'onhold?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'test.cat?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsAgentsStatus: t.procedure
    .input(type({ 'departmentId?': 'string' }))
    .output(
      type({
        '_id?': 'string',
        'offline?': 'number.integer',
        'away?': 'number.integer',
        'busy?': 'number.integer',
        'available?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'Test?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
        'Sales?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
        'Finance?': type({ 'open?': 'number.integer', 'closed?': 'number.integer' }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsChartsTimings: t.procedure
    .input(type({ start: 'string', end: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'response?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
        'reaction?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
        'chatDuration?': type({ 'avg?': 'number.integer', 'longest?': 'number.integer' }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatLivechatAnalyticsDashboardsChartsData: t.procedure
    .input(type({ start: 'string', end: 'string', chartName: 'string', 'departmentId?': 'string' }))
    .output(
      type({
        'chartLabel?': 'string',
        'dataLabels?': 'string[]',
        'dataPoints?': 'number.integer[]',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesList: t.procedure
    .input(
      type({
        'department?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatInquiriesTake: t.procedure
    .input(
      type({
        inquiryId: type('string').describe('The inquiry ID.'),
        'userId?': type('string').describe(
          "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesQueuedForUser: t.procedure
    .input(
      type({
        'department?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatInquiriesGetOne: t.procedure
    .input(type({ roomId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatInquirySetSLA: t.procedure
    .input(
      type({
        roomId: type('string').describe('The room ID.'),
        sla: type('string').describe('Name or ID of the SLA policy.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatInquiriesReturnAsInquiry: t.procedure
    .input(
      type({
        roomId: type('string').describe('Enter the room ID that you want to return to the queue.'),
        'departmentId?': type('string').describe(
          'Enter the department ID that the chat is part of.',
        ),
      }),
    )
    .output(type({ 'result?': 'boolean', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatIntegrationsSettings: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatQueue: t.procedure
    .input(
      type({
        'departmentId?': 'string',
        'agentId?': 'string',
        'includeOfflineAgents?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatSmsIncomingService: t.procedure
    .input(
      type({
        service: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatConfigRouting: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTriggers: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer', 'sort?': 'unknown' }))
    .output(
      type({
        'triggers?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'description?': 'string',
            'enabled?': 'boolean',
            'runOnce?': 'boolean',
            'conditions?': type(type({ 'name?': 'string', 'value?': 'string' })).array(),
            'actions?': type(
              type({
                'name?': 'string',
                'params?': type({ 'sender?': 'string', 'msg?': 'string' }),
              }),
            ).array(),
            '_updatedAt?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTriggers: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTriggersId: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatTriggersId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTriggersExternalServiceTest: t.procedure
    .input(
      type({
        webhookUrl: type('string').describe('Enter the external webhook URL.'),
        timeout: type('string').describe(
          'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
        ),
        fallbackMessage: type('string').describe(
          'Enter the message to send after the timeout ends.',
        ),
      }),
    )
    .output(
      type({
        'triggerId?': 'string',
        'response?': type({
          'statusCode?': 'number.integer',
          'contents?': type(type({ 'msg?': 'string', 'order?': 'number.integer' })).array(),
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMonitors: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'text?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMonitorsUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'status?': 'string',
        'name?': 'string',
        'statusLivechat?': 'string',
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMonitorsDelete: t.procedure
    .input(
      type({
        username: type('string').describe(
          'Enter the username that you want to remove as the monitor.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMonitorsCreate: t.procedure
    .input(
      type({
        username: type('string').describe('Enter the username that you want to add as monitor.'),
      }),
    )
    .output(
      type({
        '_id?': 'string',
        'username?': 'string',
        'roles?': 'string[]',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPriorities: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'text?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPrioritiesPriorityId: t.procedure
    .input(type({ priorityId: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'i18n?': 'string',
        'sortItem?': 'number.integer',
        'dirty?': 'boolean',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatPrioritiesPriorityId: t.procedure
    .input(
      type({ priorityId: 'string', name: type('string').describe('The name of the priority.') }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatPrioritiesReset: t.procedure
    .output(type({ 'reset?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatPrioritiesReset: t.procedure
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTags: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'text?': 'string',
        'department?': 'string',
        'viewAll?': 'boolean',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatTagsTagId: t.procedure
    .input(type({ tagId: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'name?': 'string',
        'numDepartments?': 'number.integer',
        'departments?': 'string[]',
        '_updatedAt?': 'string',
        'description?': 'string',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTagsDelete: t.procedure
    .input(type({ id: type('string').describe('Enter the tag ID that you want to delete.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatTagsSave: t.procedure
    .input(
      type({
        tagData: type({
          'name?': type('string').describe('Enter a name for the tag.'),
          'description?': type('string').describe("Enter the tag's description."),
        }),
        'tagDepartments?': type('string[]').describe(
          'Enter the department IDs that can use this tag.',
        ),
        '_id?': type('string').describe('Use this parameter to update an existing tag.'),
      }),
    )
    .output(
      type({
        'name?': 'string',
        'description?': 'string',
        'numDepartments?': 'number.integer',
        'departments?': 'string[]',
        '_id?': 'string',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnits: t.procedure
    .input(
      type({
        'text?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUnits: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
        'name?': 'string',
        'visibility?': 'string',
        'type?': 'string',
        'numMonitors?': 'number.integer',
        'numDepartments?': 'number.integer',
        '_updatedAt?': 'string',
        '_id?': 'string',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'name?': 'string',
        'visibility?': 'string',
        'type?': 'string',
        'numMonitors?': 'number.integer',
        'numDepartments?': 'number.integer',
        '_updatedAt?': 'string',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatUnitsId: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'name?': 'string',
        'visibility?': 'string',
        'type?': 'string',
        'numMonitors?': 'number.integer',
        'numDepartments?': 'number.integer',
        '_updatedAt?': 'string',
        '_id?': 'string',
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatUnitsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdMonitors: t.procedure
    .input(type({ unitId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdDepartmentsAvailable: t.procedure
    .input(
      type({
        unitId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'text?': 'string',
        'onlyMyDepartments?': 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatUnitsUnitIdDepartments: t.procedure
    .input(type({ unitId: 'string', 'offset?': 'number.integer', 'count?': 'number.integer' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByStatus: t.procedure
    .input(type({ start: 'string', end: 'string' }))
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByDepartment: t.procedure
    .input(type({ start: 'string', end: 'string', 'sort?': 'unknown' }))
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
        'unspecified?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByTags: t.procedure
    .input(type({ start: 'string', end: 'string' }))
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
        'unspecified?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsByAgent: t.procedure
    .input(type({ start: 'string', end: 'string' }))
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
        'unspecified?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatAnalyticsDashboardsConversationsBySource: t.procedure
    .input(type({ start: 'string', end: 'string' }))
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type({ 'label?': 'string', 'value?': 'number.integer' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatSla: t.procedure
    .input(
      type({
        'text?': 'string',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatSla: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the SLA policy.'),
        description: type('string').describe('The SLA description.'),
        dueTimeInMinutes: type('number.integer').describe('The SLA due time.'),
      }),
    )
    .output(
      type({
        'sla?': type({
          'name?': 'string',
          'description?': 'string',
          'dueTimeInMinutes?': 'number.integer',
          '_id?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatSlaSlaId: t.procedure
    .input(type({ slaId: 'string' }))
    .output(
      type({
        '_id?': 'string',
        'name?': 'string',
        'description?': 'string',
        'dueTimeInMinutes?': 'number.integer',
        '_updatedAt?': 'string',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatSlaSlaId: t.procedure
    .input(type({ slaId: 'string' }))
    .output(
      type({
        'sla?': type({
          'name?': 'string',
          'description?': 'string',
          'dueTimeInMinutes?': 'number.integer',
          '_updatedAt?': 'string',
          '_id?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatSlaSlaId: t.procedure
    .input(type({ slaId: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitor: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorToken: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatVisitorToken: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({ 'visitor?': type({ '_id?': 'string', 'ts?': 'string' }), 'success?': 'boolean' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsInfo: t.procedure
    .input(type({ visitorId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorTokenRoom: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type({
        'rooms?': type(
          type({
            '_id?': 'string',
            't?': 'string',
            'cl?': 'boolean',
            'servedBy?': type({ '_id?': 'string', 'username?': 'string', 'ts?': 'string' }),
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsSearch: t.procedure
    .input(
      type({
        term: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsPagesVisitedRoomId: t.procedure
    .input(type({ roomId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId: t.procedure
    .input(
      type({
        roomId: 'string',
        visitorId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId: t.procedure
    .input(
      type({
        roomId: 'string',
        visitorId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'searchText?': 'string',
        'closedChatsOnly?': 'string',
        'servedChatsOnly?': 'string',
        'source?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatVisitorsAutocomplete: t.procedure
    .input(type({ selector: 'string' }))
    .output(
      type({
        'items?': type(
          type({
            '_id?': 'string',
            'username?': 'string',
            'name?': 'string',
            'custom_name?': 'string',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatVisitorStatus: t.procedure
    .input(
      type({
        token: type('string').describe('The visitor token.'),
        status: type('string').describe(
          "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
        ),
      }),
    )
    .output(type({ 'token?': 'string', 'status?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponses: t.procedure
    .input(
      type({
        'shortcut?': 'string',
        'text?': 'string',
        'scope?': 'string',
        'tags?': 'string',
        'departmentId?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'createdBy?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CannedResponses: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponsesGet: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CannedResponsesId: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CannedResponsesId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMessage: t.procedure
    .input(
      type({
        token: type('string').describe('The visitor token.'),
        rid: type('string').describe('The room ID.'),
        msg: type('string').describe('The message to send to the visitor.'),
        '_id?': type('string').describe(
          'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
        ),
        'agent?': type({ 'agentId?': 'string', 'username?': 'string' }).describe(
          'Enter the ID and the username of the agent to whom you want to send the message.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatMessages: t.procedure
    .input(
      type({
        visitor: type({ 'token?': 'string' }).describe('The vistor token.'),
        messages: type(type({ 'msg?': 'string' }))
          .array()
          .describe('The array of messages.'),
      }),
    )
    .output(
      type({
        'messages?': type(
          type({ 'username?': 'string', 'msg?': 'string', 'ts?': 'string' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMessageId: t.procedure
    .input(type({ _id: 'string', token: 'string', rid: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LivechatMessageId: t.procedure
    .input(
      type({
        _id: 'string',
        'token?': type('string').describe('The visitor token.'),
        'rid?': type('string').describe('The room ID.'),
        'msg?': type('string').describe('The updated message that you want to send.'),
      }),
    )
    .output(
      type({
        'message?': type({
          '_id?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'ls?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LivechatMessageId: t.procedure
    .input(
      type({
        _id: 'string',
        token: type('string').describe('The visitor token.'),
        rid: type('string').describe('The room ID.'),
      }),
    )
    .output(
      type({ 'message?': type({ '_id?': 'string', 'ls?': 'string' }), 'success?': 'boolean' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatMessagesHistoryRid: t.procedure
    .input(
      type({
        rid: 'string',
        token: 'string',
        'ls?': 'unknown',
        'end?': 'unknown',
        'limit?': 'number',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatOfflineMessage: t.procedure
    .input(
      type({
        name: type('string').describe('Message name.'),
        email: type('string').describe('The visitor email.'),
        message: type('string').describe('Message text.'),
        department: type('string').describe('The department name.'),
        host: type('string').describe('The username of the agent.'),
      }),
    )
    .output(type({ 'message?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LivechatRidMessages: t.procedure
    .input(
      type({
        rid: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'searchTerm?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OmnichannelIntegrations: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivechatWebhookTest: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
