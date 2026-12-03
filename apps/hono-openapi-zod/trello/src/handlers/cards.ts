import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32().min(0),
            ),
          ])
          .exactOptional(),
        due: z.iso.date().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.stringbool().exactOptional(),
        idList: TrelloIDSchema,
        idMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([TrelloIDSchema])),
          )
          .exactOptional(),
        idLabels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([TrelloIDSchema])),
          )
          .exactOptional(),
        urlSource: z.url().exactOptional(),
        fileSource: z.file().exactOptional(),
        mimeType: z.string().exactOptional(),
        idCardSource: TrelloIDSchema.exactOptional(),
        keepFromSource: z
          .enum([
            'all',
            'attachments',
            'checklists',
            'comments',
            'customFields',
            'due',
            'start',
            'labels',
            'members',
            'start',
            'stickers',
          ])
          .default('all')
          .exactOptional(),
        address: z.string().exactOptional(),
        locationName: z.string().exactOptional(),
        coordinates: z.string().exactOptional(),
        cardRole: z.enum(['separator', 'board', 'mirror', 'link']).nullable().exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        actions: z.string().exactOptional(),
        attachments: z
          .union([z.literal('cover'), z.stringbool()])
          .default(false)
          .exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.stringbool().default(false).exactOptional(),
        member_fields: z.string().exactOptional(),
        membersVoted: z.stringbool().default(false).exactOptional(),
        memberVoted_fields: z.string().exactOptional(),
        checkItemStates: z.stringbool().default(false).exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.stringbool().default(false).exactOptional(),
        board_fields: z.string().exactOptional(),
        list: z.stringbool().default(false).exactOptional(),
        pluginData: z.stringbool().default(false).exactOptional(),
        stickers: z.stringbool().default(false).exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        customFieldItems: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        idMembers: TrelloIDSchema.exactOptional(),
        idAttachmentCover: TrelloIDSchema.exactOptional(),
        idList: TrelloIDSchema.exactOptional(),
        idLabels: TrelloIDSchema.exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
          ])
          .exactOptional(),
        due: z.iso.date().nullable().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.stringbool().exactOptional(),
        subscribed: z.stringbool().exactOptional(),
        address: z.string().exactOptional(),
        locationName: z.string().exactOptional(),
        coordinates: z.string().exactOptional(),
        cover: z
          .object({
            value: z
              .object({
                color: z
                  .enum([
                    'pink',
                    'yellow',
                    'lime',
                    'blue',
                    'black',
                    'orange',
                    'red',
                    'purple',
                    'sky',
                    'green',
                  ])
                  .meta({
                    description:
                      'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                    examples: ['pink'],
                  })
                  .exactOptional(),
                brightness: z
                  .enum(['dark', 'light'])
                  .meta({
                    description:
                      'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                  })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({
                    description:
                      'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, field: CardFieldsSchema })),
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
          content: { 'application/json': { schema: resolver(z.array(ActionSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z.string().default('commentCard, updateCard:idList').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(19),
          )
          .default(0)
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(z.xor([AttachmentSchema]))) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        filter: z.string().default('false').exactOptional(),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(z.array(z.xor([AttachmentSchema]))) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        file: z.file().exactOptional(),
        mimeType: z.string().exactOptional(),
        url: z.string().exactOptional(),
        setCover: z.stringbool().default(false).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(z.xor([AttachmentSchema]))) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.union([AttachmentFieldsSchema])),
          )
          .default(['all'])
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
          .exactOptional(),
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum(['all', 'name', 'nameData', 'pos', 'state', 'type'])
          .default('all')
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
        pos: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .default('name,nameData,pos,state,due,dueReminder,idMember')
          .exactOptional(),
      }),
    ),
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
    validator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        state: z.enum(['complete', 'incomplete']).exactOptional(),
        idChecklist: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        image: z.string(),
        top: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        left: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        zIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        rotate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0).max(360),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        top: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        left: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-60).max(100),
        ),
        zIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        rotate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(0).max(360),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    validator('query', z.object({ text: z.string() })),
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
    validator('param', z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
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
    validator('param', z.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
    validator(
      'json',
      z.xor([
        z.object({
          value: z
            .object({
              text: z.string().exactOptional(),
              checked: z.boolean().exactOptional(),
              date: z.iso
                .datetime({ offset: true })
                .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
                .exactOptional(),
              number: z
                .string()
                .meta({ examples: ['2154'] })
                .exactOptional(),
            })
            .meta({
              description:
                "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
            })
            .exactOptional(),
        }),
        z.object({
          idValue: TrelloIDSchema.meta({
            description: 'The ID of the option for the list type Custom Field',
          }).exactOptional(),
        }),
      ]),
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
      z.object({
        customFieldItems: z
          .array(
            z.object({
              idCustomField: z
                .any()
                .meta({
                  description: 'The ID of the Custom Field',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                })
                .exactOptional(),
              value: z
                .object({
                  text: z.string().exactOptional(),
                  checked: z.boolean().exactOptional(),
                  date: z.iso
                    .datetime({ offset: true })
                    .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({ examples: ['2154'] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                })
                .exactOptional(),
              idValue: z
                .any()
                .meta({
                  description:
                    'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(CustomFieldItemsSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ text: z.string() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ color: z.string(), name: z.string().exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
      z.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
