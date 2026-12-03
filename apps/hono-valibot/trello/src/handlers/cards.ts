import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AttachmentFieldsSchema, CardFieldsSchema, TrelloIDSchema } from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string()),
        desc: v.optional(v.string()),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
            ),
          ]),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        dueComplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        idList: TrelloIDSchema,
        idMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.union([TrelloIDSchema])),
          ),
        ),
        idLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.union([TrelloIDSchema])),
          ),
        ),
        urlSource: v.optional(v.pipe(v.string(), v.url())),
        fileSource: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        idCardSource: v.optional(TrelloIDSchema),
        keepFromSource: v.optional(
          v.picklist([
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
          ]),
          'all',
        ),
        address: v.optional(v.string()),
        locationName: v.optional(v.string()),
        coordinates: v.optional(v.string()),
        cardRole: v.optional(v.nullable(v.picklist(['separator', 'board', 'mirror', 'link']))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        actions: v.optional(v.string()),
        attachments: v.optional(
          v.union([
            v.literal('cover'),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
          'false',
        ),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        member_fields: v.optional(v.string()),
        membersVoted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        memberVoted_fields: v.optional(v.string()),
        checkItemStates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        board: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        board_fields: v.optional(v.string()),
        list: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pluginData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        stickers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sticker_fields: v.optional(v.string(), 'all'),
        customFieldItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          desc: v.string(),
          closed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          idMembers: TrelloIDSchema,
          idAttachmentCover: TrelloIDSchema,
          idList: TrelloIDSchema,
          idLabels: TrelloIDSchema,
          idBoard: TrelloIDSchema,
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ]),
          due: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          start: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueComplete: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          subscribed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          address: v.string(),
          locationName: v.string(),
          coordinates: v.string(),
          cover: v.partial(
            v.object({
              value: v.pipe(
                v.partial(
                  v.object({
                    color: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description(
                        'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                      ),
                      v.metadata({ examples: ['pink'] }),
                    ),
                    brightness: v.pipe(
                      v.picklist(['dark', 'light']),
                      v.description(
                        'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                      ),
                    ),
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/cards/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:id/:field',
    sValidator('param', v.object({ id: TrelloIDSchema, field: CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/actions',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'commentCard, updateCard:idList'),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', maximum: 19 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.maxValue(19),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), filter: v.optional(v.string(), 'false') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/attachments',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string()),
        file: v.optional(v.file()),
        mimeType: v.optional(v.string()),
        url: v.optional(v.string()),
        setCover: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments/:idAttachment',
    sValidator('param', v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.union([AttachmentFieldsSchema])),
          ),
          ['all'],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/attachments/:idAttachment',
    sValidator('param', v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/board',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItemStates',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checklists',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
        checkItem_fields: v.optional(
          v.picklist([
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        filter: v.optional(v.picklist(['all', 'none']), 'all'),
        fields: v.optional(v.picklist(['all', 'name', 'nameData', 'pos', 'state', 'type']), 'all'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/checklists',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(v.object({ name: v.string(), idChecklistSource: TrelloIDSchema, pos: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItem/:idCheckItem',
    sValidator('param', v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'name,nameData,pos,state,due,dueReminder,idMember'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/checkItem/:idCheckItem',
    sValidator('param', v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          state: v.picklist(['complete', 'incomplete']),
          idChecklist: TrelloIDSchema,
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
          due: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dueReminder: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          idMember: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checkItem/:idCheckItem',
    sValidator('param', v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/list',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/members',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'avatarHash,fullName,initials,username') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/membersVoted',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'avatarHash,fullName,initials,username') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/membersVoted',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cards/:id/pluginData', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:id/stickers',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/stickers',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        image: v.string(),
        top: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        rotate: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(360),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers/:idSticker',
    sValidator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    sValidator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        top: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        left: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-60),
          v.maxValue(100),
        ),
        zIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        rotate: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(360),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/stickers/:idSticker',
    sValidator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    sValidator('param', v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    sValidator('query', v.object({ text: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    sValidator('param', v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    sValidator('param', v.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            value: v.pipe(
              v.partial(
                v.object({
                  text: v.string(),
                  checked: v.boolean(),
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
                  ),
                  number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
                }),
              ),
              v.description(
                "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
              ),
            ),
          }),
        ),
        v.partial(
          v.object({
            idValue: v.pipe(
              TrelloIDSchema,
              v.description('The ID of the option for the list type Custom Field'),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customFields',
    sValidator(
      'json',
      v.partial(
        v.object({
          customFieldItems: v.pipe(
            v.array(
              v.partial(
                v.object({
                  idCustomField: v.pipe(
                    v.any(),
                    v.description('The ID of the Custom Field'),
                    v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                  ),
                  value: v.pipe(
                    v.partial(
                      v.object({
                        text: v.string(),
                        checked: v.boolean(),
                        date: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
                        ),
                        number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
                      }),
                    ),
                    v.description(
                      "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                    ),
                  ),
                  idValue: v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                    ),
                    v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'An array of objects containing the custom field ID, key and value, and ID of list type option.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/customFieldItems',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/actions/comments',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ text: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idLabels',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idMembers',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/labels',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ color: v.string(), name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    sValidator('param', v.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    sValidator(
      'param',
      v.object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checklists/:idChecklist',
    sValidator('param', v.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
