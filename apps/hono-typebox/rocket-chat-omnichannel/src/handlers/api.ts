import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        onlyAvailable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showIdleAgents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeId: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/users/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({ description: 'The user name that you want to register.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    tbValidator('param', Type.Object({ type: Type.String(), _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    tbValidator('param', Type.Object({ type: Type.String(), _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    tbValidator('param', Type.Object({ rid: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        agentId: Type.String({ description: "Enter the agent's ID." }),
        agentData: Type.Object(
          {},
          { description: 'Enter the agent data that you want to update.' },
        ),
        agentDepartments: Type.Array(Type.String(), {
          description:
            "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agent.status',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        agentId: Type.Optional(
          Type.String({
            description:
              'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
            examples: ['J6Q87AnWP5aNc9xhx'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact',
    tbValidator('query', Type.Object({ contactId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contact',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description:
            'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
        }),
        name: Type.String({ description: 'The contact name.' }),
        email: Type.Optional(Type.String({ description: 'The contact email.' })),
        phone: Type.Optional(Type.String({ description: 'The contact phone number.' })),
        contactManager: Type.Optional(
          Type.Object(
            { username: Type.Optional(Type.String()) },
            { description: "The contact manager's user name." },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String()),
        phone: Type.Optional(Type.String()),
        custom: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: "The contact's name." }),
        phones: Type.Array(Type.String(), {
          description: "An array of the contact's phone number(s).",
        }),
        emails: Type.Array(Type.String(), {
          description: "An array of the contact's email address(es).",
        }),
        customFields: Type.Optional(Type.Object({}, { description: 'The custom fields.' })),
        contactManager: Type.Optional(Type.String({ description: "The contact manager's ID." })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        contactId: Type.String({ description: "The contact's ID." }),
        name: Type.Optional(Type.String({ description: "The contact's name." })),
        customFields: Type.Optional(
          Type.Object(
            { field1: Type.Optional(Type.String()), field2: Type.Optional(Type.String()) },
            { description: 'You can enter custom fields if you have created any.' },
          ),
        ),
        contactManager: Type.Optional(
          Type.String({ description: "The contact's assigned agent or manager." }),
        ),
        wipeConflicts: Type.Optional(
          Type.Boolean({
            description: 'To overwrite the old data with the new details, enter `true`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    tbValidator(
      'query',
      Type.Object({ contactId: Type.String({ examples: ['673c76df47a6c9b89dd263d8'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        searchText: Type.Optional(Type.String({ examples: ['John'] })),
        unknown: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    tbValidator(
      'query',
      Type.Object({ contactId: Type.String({ examples: ['673653b997f0fbcd657f0ebf'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        contactId: Type.String({ examples: ['673653b997f0fbcd657f0ebf'] }),
        source: Type.Optional(Type.String({ examples: ['widget'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    tbValidator(
      'query',
      Type.Object({
        contactId: Type.Optional(Type.String({ examples: ['673c76df47a6c9b89dd263d8'] })),
        email: Type.Optional(Type.String({ examples: ['example@mail.com'] })),
        phone: Type.Optional(Type.String({ examples: ['01234567843'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        visitor: Type.Object(
          {
            visitorId: Type.String({
              description:
                "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
              examples: ['68f0d2c201e202fefed83672'],
            }),
            source: Type.Object(
              {
                type: Type.String({
                  description:
                    'Enter the type of channel from which you want to block the contact.',
                  examples: ['widget'],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        visitor: Type.Object(
          {
            visitorId: Type.String({
              description: 'Enter the visitor ID of the contact that you want to unblock.',
              examples: ['68f0d2c201e202fefed83672'],
            }),
            source: Type.Object(
              {
                type: Type.String({
                  description:
                    'Enter the type of channel from which you want to unblock the contact.',
                  examples: ['widget'],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        from: Type.String(),
        to: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        from: Type.String(),
        to: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config',
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(Type.String()),
        department: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms',
    tbValidator(
      'query',
      Type.Object({
        agents: Type.Optional(Type.Array(Type.String())),
        departmentId: Type.Optional(Type.String()),
        open: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdAt: Type.Optional(Type.String()),
        closedAt: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        customFields: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        onhold: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        queued: Type.Optional(Type.String()),
        units: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        rid: Type.Optional(Type.String()),
        agentId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.close',
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.', examples: ['XFzMqgn33DcsQkpJp'] }),
        token: Type.String({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'Enter the room ID.', examples: ['8ceKgWvo5qT5TrCRN'] }),
        comment: Type.Optional(
          Type.String({
            description:
              'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
          }),
        ),
        forceClose: Type.Optional(
          Type.Boolean({
            description:
              'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Add [tags](https://docs.rocket.chat/docs/tags).',
          }),
        ),
        generateTranscriptPdf: Type.Optional(
          Type.Boolean({
            description: 'Enter whether you want to generate a conversation transcript PDF.',
          }),
        ),
        transcriptEmail: Type.Optional(
          Type.Object({
            sendToVisitor: Type.Optional(
              Type.Boolean({
                description: 'Enter whether you want to send the transcript to the visitor.',
              }),
            ),
            requestData: Type.Optional(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    description:
                      "Enter the visitor's email ID to whom you want to send the transcript.",
                  }),
                ),
                subject: Type.Optional(
                  Type.String({ description: 'Enter a subject for the email.' }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room.join',
    tbValidator('query', Type.Object({ roomId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        guestData: Type.Optional(
          Type.Object({
            _id: Type.String({ description: 'The guest ID.' }),
            name: Type.Optional(Type.String({ description: 'The name  of the guest.' })),
            email: Type.Optional(Type.String({ description: 'The email of the guest.' })),
            phone: Type.Optional(Type.String({ description: 'The contact of the guest. ' })),
            livechatData: Type.Optional(
              Type.Object({}, { description: 'Custom fields information.' }),
            ),
          }),
        ),
        roomData: Type.Optional(
          Type.Object({
            _id: Type.String({ description: 'The room ID.' }),
            topic: Type.Optional(Type.String({ description: 'The topic of the room.' })),
            tags: Type.Optional(
              Type.Array(Type.String(), {
                description: 'An array of tags to be associated with the room.',
              }),
            ),
            priorityId: Type.Optional(Type.String({ description: 'The priority ID of the room.' })),
            slaId: Type.Optional(Type.String({ description: 'The SLA priority ID of the room.' })),
            livechatData: Type.Optional(
              Type.Object({}, { description: 'Custom fields information.' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.forward',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID.' }),
        userId: Type.Optional(Type.String({ description: 'The new agent ID.' })),
        departmentId: Type.Optional(Type.String({ description: 'The new department ID.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.survey',
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.' }),
        token: Type.String({ description: 'The visitor token.' }),
        data: Type.Array(
          Type.Object({ name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
          { description: 'An array of object with `name` and `value` to provide feedback.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.onHold',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ roomId: Type.String({ description: 'Active Omnichannel room ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator('header', Type.Object({ 'x-visitor-token': Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The file to be uploaded.' }),
        description: Type.Optional(Type.String({ description: 'The file description.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ priorityId: Type.String({ description: 'The ID of the priority to set.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the ID of the closed livechat room that you want to delete.',
          examples: ['nXHYnNu38qKRRtZDi'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the Omnichannel room ID that you want to resume.',
          examples: ['dCBiZX3XPWyPsa6pt'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description: 'Enter the visitor token.',
          examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
        }),
        rid: Type.String({ description: 'Enter the room ID.', examples: ['dCBiZX3XPWyPsa6pt'] }),
        department: Type.String({
          description: 'Enter the department ID to which you want to transfer the chat.',
          examples: ['68304887113ac52640bc1ca6'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department',
    tbValidator(
      'query',
      Type.Object({
        text: Type.Optional(Type.String()),
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showArchived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        onlyMyDepartments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeDepartmentId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        department: Type.Object(
          {
            enabled: Type.Boolean({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Type.Boolean({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
            }),
            name: Type.String({ description: 'The name of the department you are creating.' }),
            email: Type.String({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: Type.Boolean({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Type.Optional(
              Type.String({ description: 'A description of your department.' }),
            ),
          },
          { description: 'The object which takes the department details.' },
        ),
        agents: Type.Optional(
          Type.Array(
            Type.Object({
              agentId: Type.Optional(
                Type.String({
                  description: 'The agent ID that you want to assign to the department.',
                }),
              ),
              order: Type.Optional(
                Type.Integer({
                  description:
                    'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                }),
              ),
            }),
            {
              description:
                'The object with the agent details that you want to add to the department.',
            },
          ),
        ),
        departmentUnit: Type.Optional(
          Type.Object(
            {
              _id: Type.Optional(
                Type.String({ description: 'The id of the unit to assign the department.' }),
              ),
            },
            {
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeAgents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/department/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        department: Type.Object(
          {
            enabled: Type.Boolean({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Type.Boolean({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
            }),
            name: Type.String({ description: 'The name of the department you are creating.' }),
            email: Type.String({ description: 'The email ID associated with the department.' }),
            showOnOfflineForm: Type.Boolean({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Type.Optional(
              Type.String({ description: 'A description of your department.' }),
            ),
          },
          { description: 'The object which takes the department details.' },
        ),
        agents: Type.Optional(
          Type.Array(
            Type.Object({
              agentId: Type.Optional(
                Type.String({
                  description: 'The agent ID that you want to assign to the department.',
                }),
              ),
              count: Type.Optional(Type.String()),
              order: Type.Optional(Type.String()),
            }),
          ),
        ),
        departmentUnit: Type.Optional(
          Type.Object(
            {
              _id: Type.Optional(
                Type.String({ description: 'The id of the unit to assign the department.' }),
              ),
            },
            {
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    tbValidator(
      'query',
      Type.Object({
        selector: Type.String(),
        onlyMyDepartments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showArchived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        upsert: Type.Array(
          Type.Object({
            agentId: Type.String({ description: 'The agent ID.' }),
            username: Type.String({ description: 'The user name of the agent.' }),
          }),
          { description: 'The object that contains the agent details.' },
        ),
        remove: Type.Array(Type.Object({}), {
          description: 'The object containing the details of the agent that you want to remove.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    tbValidator('query', Type.Object({ ids: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.String(),
        end: Type.String(),
        answered: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        departmentId: Type.Optional(Type.String({ examples: ['64181a0728384134ed600dcc'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/departments/archived',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    tbValidator(
      'param',
      Type.Object({ _id: Type.String({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    tbValidator(
      'param',
      Type.Object({ _id: Type.String({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customFieldId: Type.Optional(
          Type.String({
            description: 'If you want to update an existing custom field, enter the `field` value.',
            examples: ['address'],
          }),
        ),
        customFieldData: Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Enter a value for the field.', examples: ['address'] }),
            ),
            label: Type.Optional(
              Type.String({
                description: 'Enter a label for the field.',
                examples: ['address-line'],
              }),
            ),
            visibility: Type.Optional(
              Type.String({
                description:
                  'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              }),
            ),
            scope: Type.Optional(
              Type.String({
                description:
                  'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
                examples: ['visitor'],
              }),
            ),
            type: Type.Optional(
              Type.String({
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
                examples: ['input'],
              }),
            ),
            searchable: Type.Optional(
              Type.Boolean({
                description:
                  'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              }),
            ),
            regexp: Type.Optional(
              Type.String({
                description:
                  'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
                examples: ['[a-z]'],
              }),
            ),
            required: Type.Optional(
              Type.Boolean({ description: 'Set whether or not this field should be mandatory.' }),
            ),
            defaultValue: Type.Optional(
              Type.String({
                description: 'Enter a default value for the field.',
                examples: ['default'],
              }),
            ),
            options: Type.Optional(
              Type.String({
                description:
                  'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
                examples: ['optionA, optionB'],
              }),
            ),
            public: Type.Optional(
              Type.Boolean({
                description:
                  'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              }),
            ),
          },
          { description: 'In this object, provide the custom field data.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.field',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The visitor token.' }),
        key: Type.String({ description: 'The custom field.' }),
        value: Type.String({ description: 'The value you want to set for the custom field.' }),
        overwrite: Type.Boolean({ description: 'Overwrite the value of the custom field.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.fields',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The visitor token.' }),
        customFields: Type.Array(
          Type.Object({
            key: Type.String({ description: 'The custom field.' }),
            value: Type.String({ description: 'The value you want to set for the custom field.' }),
            overwrite: Type.Boolean({ description: 'Overwrite the value of the custom field.' }),
          }),
          { description: 'The object in which you must enter the custom field information.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customFieldId: Type.String({
          description: 'Enter the custom field name that you want to delete.',
          examples: ['class'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/page.visited',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'Enter the visitor token.' }),
        rid: Type.Optional(Type.String({ description: 'Enter the room ID.' })),
        pageInfo: Type.Object(
          {
            change: Type.String(),
            title: Type.String(),
            location: Type.Object({ href: Type.String() }),
          },
          { description: 'Enter the page information' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript',
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.' }),
        token: Type.String({ description: 'The visitor token.' }),
        email: Type.String({
          description: "The visitor's email ID where the transcript should be sent.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'The email address where the transcript should be sent.',
        }),
        subject: Type.String({ description: 'The subject of the email.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    tbValidator('param', Type.Object({ agentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        fullReport: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/appearance',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/appearance',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Array(Type.Object({ _id: Type.String(), value: Type.Boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hours',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hour',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        _id: Type.String({
          description: 'Enter the business hour ID that you want to delete.',
          examples: ['6953aca46ff48667974be88c'],
        }),
        type: Type.String({
          description: 'Enter the type of the business hour. It can be `default` or `custom`.',
          examples: ['default'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Enter a name for the business hour.',
          examples: ['Support Business Hour'],
        }),
        timezoneName: Type.String({
          description:
            'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
          examples: ['Asia/Bangkok'],
        }),
        daysOpen: Type.Array(Type.String({ examples: ['["Monday", "Tuesday", "Wednesday"]'] }), {
          description: 'Enter the days of the week that the business hour will apply to.',
        }),
        departmentsToApplyBusinessHour: Type.String({
          description: 'Enter the department ID to which the business hour must be applied.',
          examples: ['68304887113ac52640bc1ca6'],
        }),
        active: Type.Boolean({
          description:
            'Enter whether or not the business hour must be active as soon as it is created.',
        }),
        type: Type.String({
          description: 'Enter the type of the business hour. It can be `default` or `custom`.',
        }),
        workHours: Type.Array(
          Type.Object({
            day: Type.String({ description: 'Enter the day of the week.', examples: ['Monday'] }),
            start: Type.String({
              description: 'Enter the start time of the business hour.',
              examples: ['08:00:00'],
            }),
            finish: Type.String({
              description: 'Enter the end time of the business hour.',
              examples: ['16:00:00'],
            }),
            open: Type.Optional(
              Type.Boolean({
                description:
                  'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
                default: true,
              }),
            ),
          }),
          {
            description:
              'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
          },
        ),
        _id: Type.Optional(
          Type.String({
            description: 'Use this parameter to update an existing business hour.',
            examples: ['668c72e86dfe572b40b90e30'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    tbValidator('query', Type.Object({ departmentId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String(),
        end: Type.String(),
        departmentId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String({ examples: ['2025-01-01'] }),
        end: Type.String({ examples: ['2025-10-01'] }),
        chartName: Type.String({ examples: ['Total_conversations'] }),
        departmentId: Type.Optional(Type.String({ examples: ['64181a0728384134ed600dcc'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    tbValidator(
      'query',
      Type.Object({
        department: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inquiryId: Type.String({ description: 'The inquiry ID.' }),
        userId: Type.Optional(
          Type.String({
            description:
              "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    tbValidator(
      'query',
      Type.Object({
        department: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    tbValidator('query', Type.Object({ roomId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID.' }),
        sla: Type.String({ description: 'Name or ID of the SLA policy.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the room ID that you want to return to the queue.',
        }),
        departmentId: Type.Optional(
          Type.String({ description: 'Enter the department ID that the chat is part of.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/queue',
    tbValidator(
      'query',
      Type.Object({
        departmentId: Type.Optional(Type.String()),
        agentId: Type.Optional(Type.String()),
        includeOfflineAgents: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    tbValidator('param', Type.Object({ service: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        From: Type.Optional(Type.String()),
        To: Type.Optional(Type.String()),
        Body: Type.Optional(Type.String()),
        ToCountry: Type.Optional(Type.String()),
        ToState: Type.Optional(Type.String()),
        ToCity: Type.Optional(Type.String()),
        ToZip: Type.Optional(Type.String()),
        FromCountry: Type.Optional(Type.String()),
        FromState: Type.Optional(Type.String()),
        FromCity: Type.Optional(Type.String()),
        FromZip: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config/routing',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        _id: Type.Optional(
          Type.String({
            description: 'If you want to update a trigger, enter the trigger ID.',
            examples: ['65fa8f42482d68e364'],
          }),
        ),
        name: Type.String({
          description: 'Enter a name for the trigger.',
          examples: ['test-trigger'],
        }),
        description: Type.String({
          description: 'Enter a description for the trigger.',
          examples: ['Test trigger with the endpoint.'],
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'Whether the trigger is enabled for use or not.',
            default: true,
          }),
        ),
        runOnce: Type.Optional(
          Type.Boolean({
            description: 'Whether the trigger will be run only once for each visitor.',
            default: false,
          }),
        ),
        conditions: Type.Array(
          Type.Object({
            name: Type.Optional(
              Type.String({
                description:
                  'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
              }),
            ),
            value: Type.Optional(
              Type.Union([Type.Number(), Type.String()], {
                description:
                  'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
              }),
            ),
          }),
          { description: 'Enter the conditions for the trigger to execute.' },
        ),
        actions: Type.Array(
          Type.Object({
            name: Type.Optional(
              Type.String({
                description:
                  'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
              }),
            ),
            params: Type.Optional(
              Type.Object(
                {
                  sender: Type.Optional(
                    Type.String({
                      description:
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({
                      description:
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    }),
                  ),
                  msg: Type.Optional(
                    Type.String({
                      description:
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                    }),
                  ),
                  serviceUrl: Type.Optional(
                    Type.String({
                      description:
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      examples: ['http://localhost:3000/api/vX'],
                    }),
                  ),
                  serviceTimeout: Type.Optional(
                    Type.Number({
                      description:
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      examples: [5000],
                    }),
                  ),
                  serviceFallbackMessage: Type.Optional(
                    Type.String({
                      description:
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      examples: ['Were sorry, we cannot complete your request'],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        webhookUrl: Type.String({
          description: 'Enter the external webhook URL.',
          examples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
        }),
        timeout: Type.String({
          description:
            'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
          examples: ['10000'],
        }),
        fallbackMessage: Type.Optional(
          Type.String({
            description: 'Enter the message to send after the timeout ends.',
            default: 'Request timeout',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({
          description: 'Enter the username that you want to remove as the monitor.',
          examples: ['test.user'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({
          description: 'Enter the username that you want to add as monitor.',
          examples: ['test.user'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    tbValidator('param', Type.Object({ priorityId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    tbValidator('param', Type.Object({ priorityId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ name: Type.String({ description: 'The name of the priority.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        text: Type.Optional(Type.String()),
        department: Type.Optional(Type.String()),
        viewAll: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    tbValidator('param', Type.Object({ tagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description: 'Enter the tag ID that you want to delete.',
          examples: ['682223ba30c9c71254e46012'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.save',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tagData: Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Enter a name for the tag.', examples: ['Support'] }),
          ),
          description: Type.Optional(
            Type.String({
              description: "Enter the tag's description.",
              examples: ['Tag for support team'],
            }),
          ),
        }),
        tagDepartments: Type.Optional(
          Type.Array(Type.String({ examples: ['["68304887113ac52640bc1ca6"]'] }), {
            description: 'Enter the department IDs that can use this tag.',
          }),
        ),
        _id: Type.Optional(
          Type.String({
            description: 'Use this parameter to update an existing tag.',
            examples: ['69536b596ff48667974be868'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units',
    tbValidator(
      'query',
      Type.Object({
        text: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        unitData: Type.Object(
          {
            name: Type.String({
              description: 'The name of the unit that you are creating.',
              examples: ['unitxx2'],
            }),
            visibility: Type.String({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          },
          { description: 'The object containing the unit information.' },
        ),
        unitMonitors: Type.Array(
          Type.Object({
            monitorId: Type.String({
              description: 'The monitor ID that you want to add to the unit.',
              examples: ['GT67Tv6x5p5y5xZWN'],
            }),
            username: Type.String({
              description: 'The user name of the monitor.',
              examples: ['testerio'],
            }),
          }),
          { description: 'The object containing the unit monitors information.' },
        ),
        unitDepartments: Type.Array(
          Type.Object({
            departmentId: Type.String({
              description: 'The department ID that you want to add to the unit.',
              examples: ['CgM4vfNNtj8t4QEMd'],
            }),
          }),
          { description: 'The object containing the department information.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        unitData: Type.Object(
          {
            name: Type.String({ description: 'The name of the unit that you are creating.' }),
            visibility: Type.String({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          },
          { description: 'The object containing the unit data.' },
        ),
        unitMonitors: Type.Array(
          Type.Object({
            monitorId: Type.String({
              description: 'The monitor ID that you want to add to the unit.',
            }),
            username: Type.String({ description: 'The user name of the monitor.' }),
          }),
          { description: 'The object containing the unit monitors information.' },
        ),
        unitDepartments: Type.Array(
          Type.Object({
            departmentId: Type.String({
              description: 'The department ID that you want to add to the unit.',
            }),
          }),
          { description: 'The object containing the department information.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/units/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    tbValidator('param', Type.Object({ unitId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    tbValidator('param', Type.Object({ unitId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        text: Type.Optional(Type.String()),
        onlyMyDepartments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    tbValidator('param', Type.Object({ unitId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    tbValidator('query', Type.Object({ start: Type.String(), end: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    tbValidator(
      'query',
      Type.Object({ start: Type.String(), end: Type.String(), sort: Type.Optional(Type.Any()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    tbValidator('query', Type.Object({ start: Type.String(), end: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    tbValidator('query', Type.Object({ start: Type.String(), end: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    tbValidator(
      'query',
      Type.Object({
        start: Type.String({ examples: ['2025-06-01'] }),
        end: Type.String({ examples: ['2025-12-01'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla',
    tbValidator(
      'query',
      Type.Object({
        text: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sla',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The name of the SLA policy.' }),
        description: Type.String({ description: 'The SLA description.' }),
        dueTimeInMinutes: Type.Integer({ description: 'The SLA due time.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    tbValidator('param', Type.Object({ slaId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    tbValidator('param', Type.Object({ slaId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    tbValidator('param', Type.Object({ slaId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor',
    tbValidator(
      'json',
      Type.Object({
        visitor: Type.Object(
          {
            name: Type.Optional(Type.String({ description: "The visitor's name." })),
            email: Type.Optional(Type.String({ description: "The visitor's email." })),
            department: Type.Optional(
              Type.String({ description: 'The department that the visitor wants to register to.' }),
            ),
            token: Type.String({
              description: 'Enter a random unique string as the visitor token.',
            }),
            phone: Type.Optional(Type.String({ description: "The visitor's phone number." })),
            username: Type.Optional(Type.String({ description: "The agent's username." })),
            customFields: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(Type.String({ examples: ['address'] })),
                  value: Type.Optional(Type.String({ examples: ['Rocket.Chat street'] })),
                  overwrite: Type.Optional(Type.Boolean()),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.info',
    tbValidator('query', Type.Object({ visitorId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.search',
    tbValidator(
      'query',
      Type.Object({
        term: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    tbValidator('param', Type.Object({ roomId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    tbValidator('param', Type.Object({ roomId: Type.String(), visitorId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    tbValidator('param', Type.Object({ roomId: Type.String(), visitorId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        searchText: Type.Optional(Type.String()),
        closedChatsOnly: Type.Optional(Type.String()),
        servedChatsOnly: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    tbValidator('query', Type.Object({ selector: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor.status',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description: 'The visitor token.',
          examples: ['54fc5544030bcecda0533'],
        }),
        status: Type.String({
          description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
          examples: ['busy'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses',
    tbValidator(
      'query',
      Type.Object({
        shortcut: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        departmentId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        createdBy: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canned-responses',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        shortcut: Type.String({ description: 'The shortcut to trigger the message snippet.' }),
        text: Type.String({ description: 'The message snippet.' }),
        scope: Type.String({
          description:
            'The scope of the canned response. It can either be global, user or department.',
        }),
        tags: Type.Optional(
          Type.Array(Type.String(), { description: 'The tags for your canned response.' }),
        ),
        departmentId: Type.Optional(
          Type.String({
            description:
              'The departmentId where the canned response belongs to. It is required if the scope is department.',
          }),
        ),
        _id: Type.Optional(Type.String({ description: "The canned response's ID." })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses.get',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/message',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
        rid: Type.String({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] }),
        msg: Type.String({
          description: 'The message to send to the visitor.',
          examples: ['Hello World!'],
        }),
        _id: Type.Optional(
          Type.String({
            description:
              'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
            examples: ['abcdje928390'],
          }),
        ),
        agent: Type.Optional(
          Type.Object(
            { agentId: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
            {
              description:
                'Enter the ID and the username of the agent to whom you want to send the message.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/messages',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        visitor: Type.Object(
          { token: Type.Optional(Type.String()) },
          { description: 'The vistor token.' },
        ),
        messages: Type.Array(Type.Object({ msg: Type.Optional(Type.String()) }), {
          description: 'The array of messages.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/message/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String(), rid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/message/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.String({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
        ),
        rid: Type.Optional(
          Type.String({ description: 'The room ID.', examples: ['zRAeTszXor8CCPceB'] }),
        ),
        msg: Type.Optional(
          Type.String({
            description: 'The updated message that you want to send.',
            examples: ['editing a livechat message...'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The visitor token.' }),
        rid: Type.String({ description: 'The room ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        ls: Type.Optional(Type.Any()),
        end: Type.Optional(Type.Any()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/offline.message',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Message name.' }),
        email: Type.String({ description: 'The visitor email.' }),
        message: Type.String({ description: 'Message text.' }),
        department: Type.String({ description: 'The department name.' }),
        host: Type.String({ description: 'The username of the agent.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    tbValidator('param', Type.Object({ rid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        searchTerm: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/integrations',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LivechatWebhookUrl: Type.Optional(
          Type.String({ description: 'The destination webhook URL where the data will be sent.' }),
        ),
        LivechatSecretToken: Type.Optional(
          Type.String({ description: 'A secret token that can be used to verify the webhook.' }),
        ),
        LivechatHttpTimeout: Type.Optional(
          Type.Integer({ description: 'The request timeout value' }),
        ),
        LivechatWebhookOnStart: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
          }),
        ),
        LivechatWebhookOnClose: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
          }),
        ),
        LivechatWebhookOnChatTaken: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
          }),
        ),
        LivechatWebhookOnChatQueued: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
          }),
        ),
        LivechatWebhookOnForward: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
          }),
        ),
        LivechatWebhookOnOfflineMsg: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
          }),
        ),
        LivechatWebhookOnVisitorMessage: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
          }),
        ),
        LivechatWebhookOnAgentMessage: Type.Optional(
          Type.Boolean({
            description:
              'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/webhook.test',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
