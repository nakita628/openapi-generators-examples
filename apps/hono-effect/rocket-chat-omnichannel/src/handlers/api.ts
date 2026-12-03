import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          onlyAvailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showIdleAgents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeId: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/users/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'The user name that you want to register.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentId: Schema.String.annotate({ description: "Enter the agent's ID." }),
          agentData: Schema.Struct({}).annotate({
            description: 'Enter the agent data that you want to update.',
          }),
          agentDepartments: Schema.Array(Schema.String).annotate({
            description:
              "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agent.status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
              jsonSchemaExamples: ['J6Q87AnWP5aNc9xhx'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contact',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description:
              'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
          }),
          name: Schema.String.annotate({ description: 'The contact name.' }),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'The contact email.' })),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The contact phone number.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.Struct({ username: Schema.optionalKey(Schema.String) }).annotate({
              description: "The contact manager's user name.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          custom: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The contact's name." }),
          phones: Schema.Array(Schema.String).annotate({
            description: "An array of the contact's phone number(s).",
          }),
          emails: Schema.Array(Schema.String).annotate({
            description: "An array of the contact's email address(es).",
          }),
          customFields: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The custom fields.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.String.annotate({ description: "The contact manager's ID." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ description: "The contact's ID." }),
          name: Schema.optionalKey(Schema.String.annotate({ description: "The contact's name." })),
          customFields: Schema.optionalKey(
            Schema.Struct({
              field1: Schema.optionalKey(Schema.String),
              field2: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'You can enter custom fields if you have created any.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.String.annotate({ description: "The contact's assigned agent or manager." }),
          ),
          wipeConflicts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To overwrite the old data with the new details, enter `true`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          searchText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
          unknown: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
          source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['widget'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@mail.com'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['01234567843'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            visitorId: Schema.String.annotate({
              description:
                "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
              jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
            }),
            source: Schema.Struct({
              type: Schema.String.annotate({
                description: 'Enter the type of channel from which you want to block the contact.',
                jsonSchemaExamples: ['widget'],
              }),
            }).annotate({
              description:
                "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
            }),
          }).annotate({
            description:
              'The visitor object contains the details of the contact that you want to block.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            visitorId: Schema.String.annotate({
              description: 'Enter the visitor ID of the contact that you want to unblock.',
              jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
            }),
            source: Schema.Struct({
              type: Schema.String.annotate({
                description:
                  'Enter the type of channel from which you want to unblock the contact.',
                jsonSchemaExamples: ['widget'],
              }),
            }).annotate({
              description:
                'The source object contains the channels from which you want to unblock the contact.',
            }),
          }).annotate({
            description:
              'The visitor object contains the details of the contact that you want to unblock.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          from: Schema.String,
          to: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          from: Schema.String,
          to: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          departmentId: Schema.optionalKey(Schema.String),
          open: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          createdAt: Schema.optionalKey(Schema.String),
          closedAt: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.String),
          roomName: Schema.optionalKey(Schema.String),
          onhold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          queued: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          rid: Schema.optionalKey(Schema.String),
          agentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.close',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['XFzMqgn33DcsQkpJp'],
          }),
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'Enter the room ID.',
            jsonSchemaExamples: ['8ceKgWvo5qT5TrCRN'],
          }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
            }),
          ),
          forceClose: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Add [tags](https://docs.rocket.chat/docs/tags).',
            }),
          ),
          generateTranscriptPdf: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether you want to generate a conversation transcript PDF.',
            }),
          ),
          transcriptEmail: Schema.optionalKey(
            Schema.Struct({
              sendToVisitor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enter whether you want to send the transcript to the visitor.',
                }),
              ),
              requestData: Schema.optionalKey(
                Schema.Struct({
                  email: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Enter the visitor's email ID to whom you want to send the transcript.",
                    }),
                  ),
                  subject: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Enter a subject for the email.' }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room.join',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestData: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The guest ID.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name  of the guest.' }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'The email of the guest.' }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({ description: 'The contact of the guest. ' }),
              ),
              livechatData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
              ),
            }),
          ),
          roomData: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The room ID.' }),
              topic: Schema.optionalKey(
                Schema.String.annotate({ description: 'The topic of the room.' }),
              ),
              tags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'An array of tags to be associated with the room.',
                }),
              ),
              priorityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The priority ID of the room.' }),
              ),
              slaId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The SLA priority ID of the room.' }),
              ),
              livechatData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.forward',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID.' }),
          userId: Schema.optionalKey(Schema.String.annotate({ description: 'The new agent ID.' })),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new department ID.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.survey',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          data: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description: 'An array of object with `name` and `value` to provide feedback.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.onHold',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'Active Omnichannel room ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-visitor-token': Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String.annotate({ description: 'The file to be uploaded.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file description.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priorityId: Schema.String.annotate({ description: 'The ID of the priority to set.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the ID of the closed livechat room that you want to delete.',
            jsonSchemaExamples: ['nXHYnNu38qKRRtZDi'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the Omnichannel room ID that you want to resume.',
            jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'Enter the visitor token.',
            jsonSchemaExamples: [
              '2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9',
            ],
          }),
          rid: Schema.String.annotate({
            description: 'Enter the room ID.',
            jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
          }),
          department: Schema.String.annotate({
            description: 'Enter the department ID to which you want to transfer the chat.',
            jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showArchived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeDepartmentId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Schema.Boolean.annotate({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
            }),
            name: Schema.String.annotate({
              description: 'The name of the department you are creating.',
            }),
            email: Schema.String.annotate({
              description: 'The email ID associated with the department.',
            }),
            showOnOfflineForm: Schema.Boolean.annotate({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of your department.' }),
            ),
          }).annotate({ description: 'The object which takes the department details.' }),
          agents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                agentId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The agent ID that you want to assign to the department.',
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The object with the agent details that you want to add to the department.',
            }),
          ),
          departmentUnit: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the unit to assign the department.',
                }),
              ),
            }).annotate({
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeAgents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/department/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Schema.Boolean.annotate({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
            }),
            name: Schema.String.annotate({
              description: 'The name of the department you are creating.',
            }),
            email: Schema.String.annotate({
              description: 'The email ID associated with the department.',
            }),
            showOnOfflineForm: Schema.Boolean.annotate({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of your department.' }),
            ),
          }).annotate({ description: 'The object which takes the department details.' }),
          agents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                agentId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The agent ID that you want to assign to the department.',
                  }),
                ),
                count: Schema.optionalKey(Schema.String),
                order: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          departmentUnit: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the unit to assign the department.',
                }),
              ),
            }).annotate({
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selector: Schema.String,
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showArchived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upsert: Schema.Array(
            Schema.Struct({
              agentId: Schema.String.annotate({ description: 'The agent ID.' }),
              username: Schema.String.annotate({ description: 'The user name of the agent.' }),
            }),
          ).annotate({ description: 'The object that contains the agent details.' }),
          remove: Schema.Array(Schema.Struct({})).annotate({
            description: 'The object containing the details of the agent that you want to remove.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          start: Schema.String,
          end: Schema.String,
          answered: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/departments/archived',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you want to update an existing custom field, enter the `field` value.',
              jsonSchemaExamples: ['address'],
            }),
          ),
          customFieldData: Schema.Struct({
            field: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a value for the field.',
                jsonSchemaExamples: ['address'],
              }),
            ),
            label: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a label for the field.',
                jsonSchemaExamples: ['address-line'],
              }),
            ),
            visibility: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              }),
            ),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
                jsonSchemaExamples: ['visitor'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
                jsonSchemaExamples: ['input'],
              }),
            ),
            searchable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              }),
            ),
            regexp: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
                jsonSchemaExamples: ['[a-z]'],
              }),
            ),
            required: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set whether or not this field should be mandatory.',
              }),
            ),
            defaultValue: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a default value for the field.',
                jsonSchemaExamples: ['default'],
              }),
            ),
            options: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
                jsonSchemaExamples: ['optionA, optionB'],
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              }),
            ),
          }).annotate({ description: 'In this object, provide the custom field data.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.field',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          key: Schema.String.annotate({ description: 'The custom field.' }),
          value: Schema.String.annotate({
            description: 'The value you want to set for the custom field.',
          }),
          overwrite: Schema.Boolean.annotate({
            description: 'Overwrite the value of the custom field.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.fields',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          customFields: Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The custom field.' }),
              value: Schema.String.annotate({
                description: 'The value you want to set for the custom field.',
              }),
              overwrite: Schema.Boolean.annotate({
                description: 'Overwrite the value of the custom field.',
              }),
            }),
          ).annotate({
            description: 'The object in which you must enter the custom field information.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldId: Schema.String.annotate({
            description: 'Enter the custom field name that you want to delete.',
            jsonSchemaExamples: ['class'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/page.visited',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'Enter the visitor token.' }),
          rid: Schema.optionalKey(Schema.String.annotate({ description: 'Enter the room ID.' })),
          pageInfo: Schema.Struct({
            change: Schema.String,
            title: Schema.String,
            location: Schema.Struct({ href: Schema.String }),
          }).annotate({ description: 'Enter the page information' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          email: Schema.String.annotate({
            description: "The visitor's email ID where the transcript should be sent.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'The email address where the transcript should be sent.',
          }),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ agentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          fullReport: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/appearance',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/appearance',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ _id: Schema.String, value: Schema.Boolean })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hours',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hour',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({
            description: 'Enter the business hour ID that you want to delete.',
            jsonSchemaExamples: ['6953aca46ff48667974be88c'],
          }),
          type: Schema.String.annotate({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
            jsonSchemaExamples: ['default'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Enter a name for the business hour.',
            jsonSchemaExamples: ['Support Business Hour'],
          }),
          timezoneName: Schema.String.annotate({
            description:
              'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
            jsonSchemaExamples: ['Asia/Bangkok'],
          }),
          daysOpen: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['["Monday", "Tuesday", "Wednesday"]'] }),
          ).annotate({
            description: 'Enter the days of the week that the business hour will apply to.',
          }),
          departmentsToApplyBusinessHour: Schema.String.annotate({
            description: 'Enter the department ID to which the business hour must be applied.',
            jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
          }),
          active: Schema.Boolean.annotate({
            description:
              'Enter whether or not the business hour must be active as soon as it is created.',
          }),
          type: Schema.String.annotate({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
          }),
          workHours: Schema.Array(
            Schema.Struct({
              day: Schema.String.annotate({
                description: 'Enter the day of the week.',
                jsonSchemaExamples: ['Monday'],
              }),
              start: Schema.String.annotate({
                description: 'Enter the start time of the business hour.',
                jsonSchemaExamples: ['08:00:00'],
              }),
              finish: Schema.String.annotate({
                description: 'Enter the end time of the business hour.',
                jsonSchemaExamples: ['16:00:00'],
              }),
              open: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
                description:
                  'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
              }),
            }),
          ).annotate({
            description:
              'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
          }),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Use this parameter to update an existing business hour.',
              jsonSchemaExamples: ['668c72e86dfe572b40b90e30'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ departmentId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2025-10-01'] }),
          chartName: Schema.String.annotate({ jsonSchemaExamples: ['Total_conversations'] }),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inquiryId: Schema.String.annotate({ description: 'The inquiry ID.' }),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID.' }),
          sla: Schema.String.annotate({ description: 'Name or ID of the SLA policy.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the room ID that you want to return to the queue.',
          }),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter the department ID that the chat is part of.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/queue',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          departmentId: Schema.optionalKey(Schema.String),
          agentId: Schema.optionalKey(Schema.String),
          includeOfflineAgents: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ service: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          From: Schema.optionalKey(Schema.String),
          To: Schema.optionalKey(Schema.String),
          Body: Schema.optionalKey(Schema.String),
          ToCountry: Schema.optionalKey(Schema.String),
          ToState: Schema.optionalKey(Schema.String),
          ToCity: Schema.optionalKey(Schema.String),
          ToZip: Schema.optionalKey(Schema.String),
          FromCountry: Schema.optionalKey(Schema.String),
          FromState: Schema.optionalKey(Schema.String),
          FromCity: Schema.optionalKey(Schema.String),
          FromZip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config/routing',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If you want to update a trigger, enter the trigger ID.',
              jsonSchemaExamples: ['65fa8f42482d68e364'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Enter a name for the trigger.',
            jsonSchemaExamples: ['test-trigger'],
          }),
          description: Schema.String.annotate({
            description: 'Enter a description for the trigger.',
            jsonSchemaExamples: ['Test trigger with the endpoint.'],
          }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the trigger is enabled for use or not.',
          }),
          runOnce: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the trigger will be run only once for each visitor.',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Union([Schema.Number, Schema.String]).annotate({
                  description:
                    'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
                }),
              ),
            }),
          ).annotate({ description: 'Enter the conditions for the trigger to execute.' }),
          actions: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
                }),
              ),
              params: Schema.optionalKey(
                Schema.Struct({
                  sender: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    }),
                  ),
                  msg: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                    }),
                  ),
                  serviceUrl: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: ['http://localhost:3000/api/vX'],
                    }),
                  ),
                  serviceTimeout: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: [5000],
                    }),
                  ),
                  serviceFallbackMessage: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: ['Were sorry, we cannot complete your request'],
                    }),
                  ),
                }).annotate({ description: 'Enter the parameter values for the trigger action.' }),
              ),
            }),
          ).annotate({ description: 'The actions that take place once the trigger is executed.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookUrl: Schema.String.annotate({
            description: 'Enter the external webhook URL.',
            jsonSchemaExamples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
          }),
          timeout: Schema.String.annotate({
            description:
              'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
            jsonSchemaExamples: ['10000'],
          }),
          fallbackMessage: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Request timeout')),
          ).annotate({ description: 'Enter the message to send after the timeout ends.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'Enter the username that you want to remove as the monitor.',
            jsonSchemaExamples: ['test.user'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'Enter the username that you want to add as monitor.',
            jsonSchemaExamples: ['test.user'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the priority.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          text: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          viewAll: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Enter the tag ID that you want to delete.',
            jsonSchemaExamples: ['682223ba30c9c71254e46012'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.save',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagData: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a name for the tag.',
                jsonSchemaExamples: ['Support'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: "Enter the tag's description.",
                jsonSchemaExamples: ['Tag for support team'],
              }),
            ),
          }),
          tagDepartments: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['["68304887113ac52640bc1ca6"]'] }),
            ).annotate({ description: 'Enter the department IDs that can use this tag.' }),
          ),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Use this parameter to update an existing tag.',
              jsonSchemaExamples: ['69536b596ff48667974be868'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unitData: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the unit that you are creating.',
              jsonSchemaExamples: ['unitxx2'],
            }),
            visibility: Schema.String.annotate({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          }).annotate({ description: 'The object containing the unit information.' }),
          unitMonitors: Schema.Array(
            Schema.Struct({
              monitorId: Schema.String.annotate({
                description: 'The monitor ID that you want to add to the unit.',
                jsonSchemaExamples: ['GT67Tv6x5p5y5xZWN'],
              }),
              username: Schema.String.annotate({
                description: 'The user name of the monitor.',
                jsonSchemaExamples: ['testerio'],
              }),
            }),
          ).annotate({ description: 'The object containing the unit monitors information.' }),
          unitDepartments: Schema.Array(
            Schema.Struct({
              departmentId: Schema.String.annotate({
                description: 'The department ID that you want to add to the unit.',
                jsonSchemaExamples: ['CgM4vfNNtj8t4QEMd'],
              }),
            }),
          ).annotate({ description: 'The object containing the department information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unitData: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the unit that you are creating.',
            }),
            visibility: Schema.String.annotate({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          }).annotate({ description: 'The object containing the unit data.' }),
          unitMonitors: Schema.Array(
            Schema.Struct({
              monitorId: Schema.String.annotate({
                description: 'The monitor ID that you want to add to the unit.',
              }),
              username: Schema.String.annotate({ description: 'The user name of the monitor.' }),
            }),
          ).annotate({ description: 'The object containing the unit monitors information.' }),
          unitDepartments: Schema.Array(
            Schema.Struct({
              departmentId: Schema.String.annotate({
                description: 'The department ID that you want to add to the unit.',
              }),
            }),
          ).annotate({ description: 'The object containing the department information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/units/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          text: Schema.optionalKey(Schema.String),
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2025-06-01'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2025-12-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sla',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the SLA policy.' }),
          description: Schema.String.annotate({ description: 'The SLA description.' }),
          dueTimeInMinutes: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The SLA due time.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's name." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's email." }),
            ),
            department: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The department that the visitor wants to register to.',
              }),
            ),
            token: Schema.String.annotate({
              description: 'Enter a random unique string as the visitor token.',
            }),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's phone number." }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ description: "The agent's username." }),
            ),
            customFields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['address'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rocket.Chat street'] }),
                  ),
                  overwrite: Schema.optionalKey(Schema.Boolean),
                }),
              ).annotate({
                description:
                  'Enter the custom field key, value, and whether you want to overwrite this information.',
              }),
            ),
          }).annotate({ description: 'Enter the body parameters in the `visitor` object.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.info',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ visitorId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, visitorId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, visitorId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          searchText: Schema.optionalKey(Schema.String),
          closedChatsOnly: Schema.optionalKey(Schema.String),
          servedChatsOnly: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ selector: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor.status',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['54fc5544030bcecda0533'],
          }),
          status: Schema.String.annotate({
            description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
            jsonSchemaExamples: ['busy'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortcut: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          departmentId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          createdBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canned-responses',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortcut: Schema.String.annotate({
            description: 'The shortcut to trigger the message snippet.',
          }),
          text: Schema.String.annotate({ description: 'The message snippet.' }),
          scope: Schema.String.annotate({
            description:
              'The scope of the canned response. It can either be global, user or department.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The tags for your canned response.',
            }),
          ),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The departmentId where the canned response belongs to. It is required if the scope is department.',
            }),
          ),
          _id: Schema.optionalKey(
            Schema.String.annotate({ description: "The canned response's ID." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses.get',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/message',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
          }),
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
          }),
          msg: Schema.String.annotate({
            description: 'The message to send to the visitor.',
            jsonSchemaExamples: ['Hello World!'],
          }),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
              jsonSchemaExamples: ['abcdje928390'],
            }),
          ),
          agent: Schema.optionalKey(
            Schema.Struct({
              agentId: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'Enter the ID and the username of the agent to whom you want to send the message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/messages',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({ token: Schema.optionalKey(Schema.String) }).annotate({
            description: 'The vistor token.',
          }),
          messages: Schema.Array(
            Schema.Struct({ msg: Schema.optionalKey(Schema.String) }),
          ).annotate({ description: 'The array of messages.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/message/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, rid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/message/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The visitor token.',
              jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
            }),
          ),
          rid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The room ID.',
              jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
            }),
          ),
          msg: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The updated message that you want to send.',
              jsonSchemaExamples: ['editing a livechat message...'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          rid: Schema.String.annotate({ description: 'The room ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          ls: Schema.optionalKey(Schema.Unknown),
          end: Schema.optionalKey(Schema.Unknown),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/offline.message',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Message name.' }),
          email: Schema.String.annotate({ description: 'The visitor email.' }),
          message: Schema.String.annotate({ description: 'Message text.' }),
          department: Schema.String.annotate({ description: 'The department name.' }),
          host: Schema.String.annotate({ description: 'The username of the agent.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          searchTerm: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/integrations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LivechatWebhookUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The destination webhook URL where the data will be sent.',
            }),
          ),
          LivechatSecretToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A secret token that can be used to verify the webhook.',
            }),
          ),
          LivechatHttpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The request timeout value',
            }),
          ),
          LivechatWebhookOnStart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
            }),
          ),
          LivechatWebhookOnClose: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
            }),
          ),
          LivechatWebhookOnChatTaken: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
            }),
          ),
          LivechatWebhookOnChatQueued: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
            }),
          ),
          LivechatWebhookOnForward: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
            }),
          ),
          LivechatWebhookOnOfflineMsg: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
            }),
          ),
          LivechatWebhookOnVisitorMessage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
            }),
          ),
          LivechatWebhookOnAgentMessage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/webhook.test',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
