import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AttachmentFieldsSchema, CardFieldsSchema, TrelloIDSchema } from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
  .delete('/cards/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/actions',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/board',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItemStates',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checklists',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/list',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/members',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/membersVoted',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/membersVoted',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cards/:id/pluginData', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:id/stickers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/stickers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    sValidator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    sValidator('param', z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    sValidator('query', z.object({ text: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    sValidator('param', z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    sValidator('param', z.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/actions/comments',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ text: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idLabels',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idMembers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/labels',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ color: z.string(), name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    sValidator('param', z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    sValidator(
      'param',
      z.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
