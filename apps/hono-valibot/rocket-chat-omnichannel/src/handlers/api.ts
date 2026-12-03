import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/users/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.description('The user name that you want to register.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    sValidator('param', v.object({ type: v.string(), _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    sValidator('param', v.object({ type: v.string(), _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    sValidator('param', v.object({ rid: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        agentId: v.pipe(v.string(), v.description("Enter the agent's ID.")),
        agentData: v.pipe(
          v.object({}),
          v.description('Enter the agent data that you want to update.'),
        ),
        agentDepartments: v.pipe(
          v.array(v.string()),
          v.description(
            "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agent.status',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact',
    sValidator('query', v.object({ contactId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contact',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    sValidator(
      'query',
      v.partial(v.object({ email: v.string(), phone: v.string(), custom: v.string() })),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    sValidator(
      'query',
      v.object({
        contactId: v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    sValidator(
      'query',
      v.object({
        contactId: v.pipe(v.string(), v.metadata({ examples: ['673653b997f0fbcd657f0ebf'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    sValidator(
      'query',
      v.partial(
        v.object({
          contactId: v.pipe(v.string(), v.metadata({ examples: ['673c76df47a6c9b89dd263d8'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['example@mail.com'] })),
          phone: v.pipe(v.string(), v.metadata({ examples: ['01234567843'] })),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
                  v.description(
                    'Enter the type of channel from which you want to block the contact.',
                  ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    sValidator(
      'query',
      v.object({
        name: v.string(),
        from: v.string(),
        to: v.string(),
        departmentId: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    sValidator(
      'query',
      v.object({
        name: v.string(),
        from: v.string(),
        to: v.string(),
        departmentId: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config',
    sValidator('query', v.partial(v.object({ token: v.string(), department: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room',
    sValidator(
      'query',
      v.object({ token: v.string(), rid: v.optional(v.string()), agentId: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.close',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
          v.pipe(
            v.array(v.string()),
            v.description('Add [tags](https://docs.rocket.chat/docs/tags).'),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room.join',
    sValidator('query', v.object({ roomId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          guestData: v.object({
            _id: v.pipe(v.string(), v.description('The guest ID.')),
            name: v.optional(v.pipe(v.string(), v.description('The name  of the guest.'))),
            email: v.optional(v.pipe(v.string(), v.description('The email of the guest.'))),
            phone: v.optional(v.pipe(v.string(), v.description('The contact of the guest. '))),
            livechatData: v.optional(
              v.pipe(v.object({}), v.description('Custom fields information.')),
            ),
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
            priorityId: v.optional(
              v.pipe(v.string(), v.description('The priority ID of the room.')),
            ),
            slaId: v.optional(
              v.pipe(v.string(), v.description('The SLA priority ID of the room.')),
            ),
            livechatData: v.optional(
              v.pipe(v.object({}), v.description('Custom fields information.')),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.forward',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID.')),
        userId: v.optional(v.pipe(v.string(), v.description('The new agent ID.'))),
        departmentId: v.optional(v.pipe(v.string(), v.description('The new department ID.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.survey',
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        token: v.pipe(v.string(), v.description('The visitor token.')),
        data: v.pipe(
          v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
          v.description('An array of object with `name` and `value` to provide feedback.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.onHold',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({ roomId: v.pipe(v.string(), v.description('Active Omnichannel room ID.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-visitor-token': v.string() })),
    sValidator(
      'form',
      v.object({
        file: v.pipe(v.string(), v.description('The file to be uploaded.')),
        description: v.optional(v.pipe(v.string(), v.description('The file description.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ priorityId: v.pipe(v.string(), v.description('The ID of the priority to set.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the ID of the closed livechat room that you want to delete.'),
          v.metadata({ examples: ['nXHYnNu38qKRRtZDi'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the Omnichannel room ID that you want to resume.'),
          v.metadata({ examples: ['dCBiZX3XPWyPsa6pt'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
            email: v.pipe(
              v.string(),
              v.description('The email ID associated with the department.'),
            ),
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
            v.description(
              'The object with the agent details that you want to add to the department.',
            ),
          ),
        ),
        departmentUnit: v.optional(
          v.pipe(
            v.partial(
              v.object({
                _id: v.pipe(
                  v.string(),
                  v.description('The id of the unit to assign the department.'),
                ),
              }),
            ),
            v.description(
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeAgents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/department/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
            email: v.pipe(
              v.string(),
              v.description('The email ID associated with the department.'),
            ),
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
                _id: v.pipe(
                  v.string(),
                  v.description('The id of the unit to assign the department.'),
                ),
              }),
            ),
            v.description(
              'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    sValidator('query', v.object({ ids: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/departments/archived',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    sValidator(
      'param',
      v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    sValidator(
      'param',
      v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['693fc4b0ddfe6ceaf280f7f6'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        customFieldId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If you want to update an existing custom field, enter the `field` value.',
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.field',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The visitor token.')),
        key: v.pipe(v.string(), v.description('The custom field.')),
        value: v.pipe(v.string(), v.description('The value you want to set for the custom field.')),
        overwrite: v.pipe(v.boolean(), v.description('Overwrite the value of the custom field.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.fields',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The visitor token.')),
        customFields: v.pipe(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.description('The custom field.')),
              value: v.pipe(
                v.string(),
                v.description('The value you want to set for the custom field.'),
              ),
              overwrite: v.pipe(
                v.boolean(),
                v.description('Overwrite the value of the custom field.'),
              ),
            }),
          ),
          v.description('The object in which you must enter the custom field information.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        customFieldId: v.pipe(
          v.string(),
          v.description('Enter the custom field name that you want to delete.'),
          v.metadata({ examples: ['class'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/page.visited',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('Enter the visitor token.')),
        rid: v.optional(v.pipe(v.string(), v.description('Enter the room ID.'))),
        pageInfo: v.pipe(
          v.object({
            change: v.string(),
            title: v.string(),
            location: v.object({ href: v.string() }),
          }),
          v.description('Enter the page information'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript',
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        token: v.pipe(v.string(), v.description('The visitor token.')),
        email: v.pipe(
          v.string(),
          v.description("The visitor's email ID where the transcript should be sent."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The email address where the transcript should be sent.'),
        ),
        subject: v.pipe(v.string(), v.description('The subject of the email.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    sValidator('param', v.object({ agentId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/appearance',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/appearance',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.array(v.object({ _id: v.string(), value: v.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hours',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hour',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['["Monday", "Tuesday", "Wednesday"]'] })),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    sValidator('query', v.partial(v.object({ departmentId: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), departmentId: v.optional(v.string()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    sValidator(
      'query',
      v.object({
        start: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2025-10-01'] })),
        chartName: v.pipe(v.string(), v.metadata({ examples: ['Total_conversations'] })),
        departmentId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['64181a0728384134ed600dcc'] })),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    sValidator('query', v.object({ roomId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID.')),
        sla: v.pipe(v.string(), v.description('Name or ID of the SLA policy.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the room ID that you want to return to the queue.'),
        ),
        departmentId: v.optional(
          v.pipe(v.string(), v.description('Enter the department ID that the chat is part of.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/queue',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    sValidator('param', v.object({ service: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config/routing',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        username: v.pipe(
          v.string(),
          v.description('Enter the username that you want to remove as the monitor.'),
          v.metadata({ examples: ['test.user'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        username: v.pipe(
          v.string(),
          v.description('Enter the username that you want to add as monitor.'),
          v.metadata({ examples: ['test.user'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', v.object({ priorityId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', v.object({ priorityId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('The name of the priority.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    sValidator('param', v.object({ tagId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Enter the tag ID that you want to delete.'),
          v.metadata({ examples: ['682223ba30c9c71254e46012'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.save',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/units/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    sValidator('param', v.object({ unitId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    sValidator('param', v.object({ unitId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    sValidator('param', v.object({ unitId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    sValidator(
      'query',
      v.object({ start: v.string(), end: v.string(), sort: v.optional(v.any()) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    sValidator(
      'query',
      v.object({
        start: v.pipe(v.string(), v.metadata({ examples: ['2025-06-01'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2025-12-01'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sla',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the SLA policy.')),
        description: v.pipe(v.string(), v.description('The SLA description.')),
        dueTimeInMinutes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The SLA due time.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', v.object({ slaId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', v.object({ slaId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', v.object({ slaId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.info',
    sValidator('query', v.object({ visitorId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.search',
    sValidator(
      'query',
      v.object({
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    sValidator('param', v.object({ roomId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    sValidator('param', v.object({ roomId: v.string(), visitorId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    sValidator('param', v.object({ roomId: v.string(), visitorId: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    sValidator('query', v.object({ selector: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor.status',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canned-responses',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses.get',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/message',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/messages',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        visitor: v.pipe(
          v.partial(v.object({ token: v.string() })),
          v.description('The vistor token.'),
        ),
        messages: v.pipe(
          v.array(v.partial(v.object({ msg: v.string() }))),
          v.description('The array of messages.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/message/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('query', v.object({ token: v.string(), rid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/message/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The visitor token.')),
        rid: v.pipe(v.string(), v.description('The room ID.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/offline.message',
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Message name.')),
        email: v.pipe(v.string(), v.description('The visitor email.')),
        message: v.pipe(v.string(), v.description('Message text.')),
        department: v.pipe(v.string(), v.description('The department name.')),
        host: v.pipe(v.string(), v.description('The username of the agent.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    sValidator('param', v.object({ rid: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/integrations',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/webhook.test',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
