import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActionSchema,
  AttachmentFieldsSchema,
  AttachmentSchema,
  CheckItemSchema,
  CardSchema,
  CardFieldsSchema,
  CustomFieldItemsSchema,
  TrelloIDSchema,
} from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    describeRoute({
      tags: [],
      summary: 'Create a new Card',
      description:
        'Create a new card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'post-cards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CardSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'desc?': 'string',
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(
                type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .atLeast(0),
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        idList: TrelloIDSchema,
        'idMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
        'idLabels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrelloIDSchema).array(),
        ),
        'urlSource?': 'string.url',
        'fileSource?': 'File',
        'mimeType?': 'string',
        'idCardSource?': TrelloIDSchema,
        'keepFromSource?':
          "'all' | 'attachments' | 'checklists' | 'comments' | 'customFields' | 'due' | 'start' | 'labels' | 'members' | 'start' | 'stickers'",
        'address?': 'string',
        'locationName?': 'string',
        'coordinates?': 'string',
        'cardRole?': "'separator' | 'board' | 'mirror' | 'link' | null",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Card',
      description: 'Get a card by its ID',
      operationId: 'get-cards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CardSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?': 'string',
        'actions?': 'string',
        'attachments?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'cover'"),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'attachment_fields?': 'string',
        'members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': 'string',
        'membersVoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberVoted_fields?': 'string',
        'checkItemStates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'board_fields?': 'string',
        'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sticker_fields?': 'string',
        'customFieldItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Card',
      description:
        'Update a card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'put-cards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CardSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'name?': 'string',
        'desc?': 'string',
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idMembers?': TrelloIDSchema,
        'idAttachmentCover?': TrelloIDSchema,
        'idList?': TrelloIDSchema,
        'idLabels?': TrelloIDSchema,
        'idBoard?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'due?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': 'string',
        'locationName?': 'string',
        'coordinates?': 'string',
        'cover?': type({
          'value?': type({
            'color?': type(
              "'pink' | 'yellow' | 'lime' | 'blue' | 'black' | 'orange' | 'red' | 'purple' | 'sky' | 'green'",
            ).describe(
              'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
            ),
            'brightness?': type("'dark' | 'light'").describe(
              'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
            ),
            'url?': type('string.url').describe(
              'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
            ),
          }).describe(
            "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Card',
      description: 'Delete a Card',
      operationId: 'delete-cards-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      operationId: 'get-cards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CardSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, field: CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions on a Card',
      description:
        'List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-cards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(ActionSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'filter?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number <= 19'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments',
    describeRoute({
      tags: [],
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      operationId: 'get-cards-id-attachments',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string', 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/attachments',
    describeRoute({
      tags: [],
      summary: 'Create Attachment On Card',
      description:
        'Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.',
      operationId: 'post-cards-id-attachments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'name?': 'string',
        'file?': 'File',
        'mimeType?': 'string',
        'url?': 'string',
        'setCover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments/:idAttachment',
    describeRoute({
      tags: [],
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      operationId: 'get-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AttachmentFieldsSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/attachments/:idAttachment',
    describeRoute({
      tags: [],
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      operationId: 'deleted-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      operationId: 'get-cards-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItemStates',
    describeRoute({
      tags: [],
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      operationId: 'get-cards-id-checkitemstates',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      operationId: 'get-cards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'checkItems?': "'all' | 'none'",
        'checkItem_fields?':
          "'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        'filter?': "'all' | 'none'",
        'fields?': "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Create Checklist on a Card',
      description: 'Create a new checklist on a card',
      operationId: 'post-cards-id-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({ 'name?': 'string', 'idChecklistSource?': TrelloIDSchema, 'pos?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Get checkItem on a Card',
      description: 'Get a specific checkItem on a card',
      operationId: 'get-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Update a checkItem on a Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      type({
        'name?': 'string',
        'state?': "'complete' | 'incomplete'",
        'idChecklist?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'idMember?': TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Delete checkItem on a Card',
      description: 'Delete a checklist item',
      operationId: 'delete-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/list',
    describeRoute({
      tags: [],
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      operationId: 'get-cards-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      operationId: 'get-cards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/membersVoted',
    describeRoute({
      tags: [],
      summary: 'Get Members who have voted on a Card',
      description: 'Get the members who have voted on a card',
      operationId: 'get-cards-id-membersvoted',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/membersVoted',
    describeRoute({
      tags: [],
      summary: 'Add Member vote to Card',
      description: 'Vote on the card for a given member.',
      operationId: 'cardsidmembersvoted-1',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/pluginData',
    describeRoute({
      tags: [],
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      operationId: 'get-cards-id-plugindata',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers',
    describeRoute({
      tags: [],
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      operationId: 'get-cards-id-stickers',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/stickers',
    describeRoute({
      tags: [],
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      operationId: 'post-cards-id-stickers',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        image: 'string',
        top: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        left: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        zIndex: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rotate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(0)
              .atMost(360),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Get a Sticker on a Card',
      description: 'Get a specific sticker on a card',
      operationId: 'get-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Update a Sticker on a Card',
      description: 'Update a sticker on a card',
      operationId: 'put-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator(
      'query',
      type({
        top: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        left: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(-60)
              .atMost(100),
          ),
        zIndex: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rotate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(0)
              .atMost(360),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/stickers/:idSticker',
    describeRoute({
      tags: [],
      summary: 'Delete a Sticker on a Card',
      description: 'Remove a sticker from the card',
      operationId: 'delete-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    describeRoute({
      tags: [],
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      operationId: 'put-cards-id-actions-idaction-comments',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    validator('query', type({ text: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    describeRoute({
      tags: [],
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      operationId: 'delete-cards-id-actions-id-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    describeRoute({
      tags: [],
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfield-idcustomfield-item',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
    validator(
      'json',
      type(
        type({
          'value?': type({
            'text?': 'string',
            'checked?': 'boolean',
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'number?': 'string',
          }).describe(
            "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
          ),
        }),
      ).or(
        type({
          'idValue?': TrelloIDSchema.describe(
            'The ID of the option for the list type Custom Field',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customFields',
    describeRoute({
      tags: [],
      summary: 'Update Multiple Custom Field items on Card',
      description:
        'Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfields',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'json',
      type({
        'customFieldItems?': type(
          type({
            'idCustomField?': type('unknown').describe('The ID of the Custom Field'),
            'value?': type({
              'text?': 'string',
              'checked?': 'boolean',
              'date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'number?': 'string',
            }).describe(
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
            ),
            'idValue?': type('unknown').describe(
              'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
            ),
          }),
        )
          .array()
          .describe(
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/customFieldItems',
    describeRoute({
      tags: [],
      summary: 'Get Custom Field Items for a Card',
      description: 'Get the custom field items for a card.',
      operationId: 'get-cards-id-customfielditems',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(type(CustomFieldItemsSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/actions/comments',
    describeRoute({
      tags: [],
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      operationId: 'post-cards-id-actions-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ActionSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ text: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idLabels',
    describeRoute({
      tags: [],
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      operationId: 'post-cards-id-idlabels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'value?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idMembers',
    describeRoute({
      tags: [],
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      operationId: 'post-cards-id-idmembers',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'value?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/labels',
    describeRoute({
      tags: [],
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      operationId: 'post-cards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ color: 'string', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    describeRoute({
      tags: [],
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      operationId: 'post-cards-id-markassociatednotificationsread',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    describeRoute({
      tags: [],
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      operationId: 'delete-cards-id-idlabels-idlabel',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      operationId: 'delete-id-idmembers-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    describeRoute({
      tags: [],
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      operationId: 'delete-cards-id-membersvoted-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-idcard-checklist-idchecklist-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CheckItemSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ idCard: TrelloIDSchema, idCheckItem: TrelloIDSchema, idChecklist: TrelloIDSchema }),
    ),
    validator(
      'query',
      type({
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checklists/:idChecklist',
    describeRoute({
      tags: [],
      summary: 'Delete a Checklist on a Card',
      description: 'Delete a checklist from a card',
      operationId: 'delete-cards-id-checklists-idchecklist',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
