import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        onlyAvailable: z.stringbool().exactOptional(),
        showIdleAgents: z.stringbool().exactOptional(),
        excludeId: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/users/:type',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        username: z.string().meta({ description: 'The user name that you want to register.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    sValidator('param', z.object({ type: z.string(), _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    sValidator('param', z.object({ type: z.string(), _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    sValidator('param', z.object({ rid: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        agentId: z.string().meta({ description: "Enter the agent's ID." }),
        agentData: z
          .object({})
          .meta({ description: 'Enter the agent data that you want to update.' }),
        agentDepartments: z
          .array(z.string())
          .meta({
            description:
              "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agent.status',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        agentId: z
          .string()
          .meta({
            description:
              'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
            examples: ['J6Q87AnWP5aNc9xhx'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact',
    sValidator('query', z.object({ contactId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contact',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        custom: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: "The contact's name." }),
        phones: z
          .array(z.string())
          .meta({ description: "An array of the contact's phone number(s)." }),
        emails: z
          .array(z.string())
          .meta({ description: "An array of the contact's email address(es)." }),
        customFields: z.object({}).meta({ description: 'The custom fields.' }).exactOptional(),
        contactManager: z
          .string()
          .meta({ description: "The contact manager's ID." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    sValidator(
      'query',
      z.object({ contactId: z.string().meta({ examples: ['673c76df47a6c9b89dd263d8'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    sValidator(
      'query',
      z.object({ contactId: z.string().meta({ examples: ['673653b997f0fbcd657f0ebf'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    sValidator(
      'query',
      z.object({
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
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
                    description:
                      'Enter the type of channel from which you want to block the contact.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        from: z.string(),
        to: z.string(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config',
    sValidator(
      'query',
      z.object({ token: z.string().exactOptional(), department: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms',
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        rid: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.close',
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.', examples: ['XFzMqgn33DcsQkpJp'] }),
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['8ceKgWvo5qT5TrCRN'] }),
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
          .meta({
            description: 'Enter whether you want to generate a conversation transcript PDF.',
          })
          .exactOptional(),
        transcriptEmail: z
          .object({
            sendToVisitor: z
              .boolean()
              .meta({
                description: 'Enter whether you want to send the transcript to the visitor.',
              })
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room.join',
    sValidator('query', z.object({ roomId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
            slaId: z
              .string()
              .meta({ description: 'The SLA priority ID of the room.' })
              .exactOptional(),
            livechatData: z
              .object({})
              .meta({ description: 'Custom fields information.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.forward',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        userId: z.string().meta({ description: 'The new agent ID.' }).exactOptional(),
        departmentId: z.string().meta({ description: 'The new department ID.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.survey',
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        data: z
          .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
          .meta({ description: 'An array of object with `name` and `value` to provide feedback.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.onHold',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({ roomId: z.string().meta({ description: 'Active Omnichannel room ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-visitor-token': z.string() })),
    sValidator(
      'form',
      z.object({
        file: z.string().meta({ description: 'The file to be uploaded.' }),
        description: z.string().meta({ description: 'The file description.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ priorityId: z.string().meta({ description: 'The ID of the priority to set.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the ID of the closed livechat room that you want to delete.',
            examples: ['nXHYnNu38qKRRtZDi'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the Omnichannel room ID that you want to resume.',
            examples: ['dCBiZX3XPWyPsa6pt'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({
            description: 'Enter the visitor token.',
            examples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
          }),
        rid: z
          .string()
          .meta({ description: 'Enter the room ID.', examples: ['dCBiZX3XPWyPsa6pt'] }),
        department: z
          .string()
          .meta({
            description: 'Enter the department ID to which you want to transfer the chat.',
            examples: ['68304887113ac52640bc1ca6'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        showArchived: z.stringbool().exactOptional(),
        onlyMyDepartments: z.stringbool().exactOptional(),
        excludeDepartmentId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
            description:
              'The object with the agent details that you want to add to the department.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('query', z.object({ includeAgents: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/department/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    sValidator(
      'query',
      z.object({
        selector: z.string(),
        onlyMyDepartments: z.stringbool().exactOptional(),
        showArchived: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    sValidator('query', z.object({ ids: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        departmentId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/departments/archived',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    sValidator(
      'param',
      z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    sValidator(
      'param',
      z.object({ _id: z.string().meta({ examples: ['693fc4b0ddfe6ceaf280f7f6'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.field',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        key: z.string().meta({ description: 'The custom field.' }),
        value: z.string().meta({ description: 'The value you want to set for the custom field.' }),
        overwrite: z.boolean().meta({ description: 'Overwrite the value of the custom field.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.fields',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        customFields: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The custom field.' }),
              value: z
                .string()
                .meta({ description: 'The value you want to set for the custom field.' }),
              overwrite: z
                .boolean()
                .meta({ description: 'Overwrite the value of the custom field.' }),
            }),
          )
          .meta({
            description: 'The object in which you must enter the custom field information.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        customFieldId: z
          .string()
          .meta({
            description: 'Enter the custom field name that you want to delete.',
            examples: ['class'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/page.visited',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'Enter the visitor token.' }),
        rid: z.string().meta({ description: 'Enter the room ID.' }).exactOptional(),
        pageInfo: z
          .object({
            change: z.string(),
            title: z.string(),
            location: z.object({ href: z.string() }),
          })
          .meta({ description: 'Enter the page information' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript',
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        token: z.string().meta({ description: 'The visitor token.' }),
        email: z
          .string()
          .meta({ description: "The visitor's email ID where the transcript should be sent." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ description: 'The email address where the transcript should be sent.' }),
        subject: z.string().meta({ description: 'The subject of the email.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    sValidator('param', z.object({ agentId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        fullReport: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/appearance',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/appearance',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.array(z.object({ _id: z.string(), value: z.boolean() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hours',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hour',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
          .meta({
            description: 'Enter the days of the week that the business hour will apply to.',
          }),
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
              day: z
                .string()
                .meta({ description: 'Enter the day of the week.', examples: ['Monday'] }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    sValidator('query', z.object({ departmentId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), departmentId: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    sValidator(
      'query',
      z.object({
        start: z.string().meta({ examples: ['2025-01-01'] }),
        end: z.string().meta({ examples: ['2025-10-01'] }),
        chartName: z.string().meta({ examples: ['Total_conversations'] }),
        departmentId: z
          .string()
          .meta({ examples: ['64181a0728384134ed600dcc'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    sValidator(
      'query',
      z.object({
        department: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        inquiryId: z.string().meta({ description: 'The inquiry ID.' }),
        userId: z
          .string()
          .meta({
            description:
              "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    sValidator(
      'query',
      z.object({
        department: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    sValidator('query', z.object({ roomId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        sla: z.string().meta({ description: 'Name or ID of the SLA policy.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({ description: 'Enter the room ID that you want to return to the queue.' }),
        departmentId: z
          .string()
          .meta({ description: 'Enter the department ID that the chat is part of.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/queue',
    sValidator(
      'query',
      z.object({
        departmentId: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
        includeOfflineAgents: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    sValidator('param', z.object({ service: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config/routing',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to remove as the monitor.',
            examples: ['test.user'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        username: z
          .string()
          .meta({
            description: 'Enter the username that you want to add as monitor.',
            examples: ['test.user'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', z.object({ priorityId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', z.object({ priorityId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'The name of the priority.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        department: z.string().exactOptional(),
        viewAll: z.stringbool().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    sValidator('param', z.object({ tagId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'Enter the tag ID that you want to delete.',
            examples: ['682223ba30c9c71254e46012'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.save',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        tagData: z.object({
          name: z
            .string()
            .meta({ description: 'Enter a name for the tag.', examples: ['Support'] })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: "Enter the tag's description.",
              examples: ['Tag for support team'],
            })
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        unitData: z
          .object({
            name: z.string().meta({ description: 'The name of the unit that you are creating.' }),
            visibility: z
              .string()
              .meta({
                description: 'The visibility of the unit. For example, `public` or `private`.',
              }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/units/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    sValidator('param', z.object({ unitId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    sValidator('param', z.object({ unitId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        onlyMyDepartments: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    sValidator('param', z.object({ unitId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    sValidator(
      'query',
      z.object({ start: z.string(), end: z.string(), sort: z.any().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    sValidator(
      'query',
      z.object({
        start: z.string().meta({ examples: ['2025-06-01'] }),
        end: z.string().meta({ examples: ['2025-12-01'] }),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sla',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the SLA policy.' }),
        description: z.string().meta({ description: 'The SLA description.' }),
        dueTimeInMinutes: z.int().meta({ description: 'The SLA due time.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', z.object({ slaId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', z.object({ slaId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', z.object({ slaId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.info',
    sValidator('query', z.object({ visitorId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.search',
    sValidator(
      'query',
      z.object({
        term: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    sValidator('param', z.object({ roomId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    sValidator('param', z.object({ roomId: z.string(), visitorId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    sValidator('param', z.object({ roomId: z.string(), visitorId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        searchText: z.string().exactOptional(),
        closedChatsOnly: z.string().exactOptional(),
        servedChatsOnly: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    sValidator('query', z.object({ selector: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor.status',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses',
    sValidator(
      'query',
      z.object({
        shortcut: z.string().exactOptional(),
        text: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        departmentId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        createdBy: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canned-responses',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses.get',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/message',
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({ description: 'The visitor token.', examples: ['iNKE8a6k6cjbqWhWd'] }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/messages',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        visitor: z
          .object({ token: z.string().exactOptional() })
          .meta({ description: 'The vistor token.' }),
        messages: z
          .array(z.object({ msg: z.string().exactOptional() }))
          .meta({ description: 'The array of messages.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/message/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('query', z.object({ token: z.string(), rid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/message/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    sValidator('param', z.object({ _id: z.string() })),
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The visitor token.' }),
        rid: z.string().meta({ description: 'The room ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/offline.message',
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Message name.' }),
        email: z.string().meta({ description: 'The visitor email.' }),
        message: z.string().meta({ description: 'Message text.' }),
        department: z.string().meta({ description: 'The department name.' }),
        host: z.string().meta({ description: 'The username of the agent.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    sValidator('param', z.object({ rid: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        searchTerm: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/integrations',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        LivechatWebhookUrl: z
          .string()
          .meta({ description: 'The destination webhook URL where the data will be sent.' })
          .exactOptional(),
        LivechatSecretToken: z
          .string()
          .meta({ description: 'A secret token that can be used to verify the webhook.' })
          .exactOptional(),
        LivechatHttpTimeout: z
          .int()
          .meta({ description: 'The request timeout value' })
          .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/webhook.test',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
