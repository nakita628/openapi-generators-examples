import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AttachmentFieldsSchema, CardFieldsSchema, TrelloIDSchema } from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        desc: Type.Optional(Type.String()),
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        due: Type.Optional(Type.String({ format: 'date' })),
        start: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        dueComplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        idList: TrelloIDSchema,
        idMembers: Type.Optional(Type.Array(Type.Union([TrelloIDSchema]))),
        idLabels: Type.Optional(Type.Array(Type.Union([TrelloIDSchema]))),
        urlSource: Type.Optional(Type.String()),
        fileSource: Type.Optional(Type.String()),
        mimeType: Type.Optional(Type.String()),
        idCardSource: Type.Optional(TrelloIDSchema),
        keepFromSource: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('attachments'),
              Type.Literal('checklists'),
              Type.Literal('comments'),
              Type.Literal('customFields'),
              Type.Literal('due'),
              Type.Literal('start'),
              Type.Literal('labels'),
              Type.Literal('members'),
              Type.Literal('start'),
              Type.Literal('stickers'),
            ],
            { default: 'all' },
          ),
        ),
        address: Type.Optional(Type.String()),
        locationName: Type.Optional(Type.String()),
        coordinates: Type.Optional(Type.String()),
        cardRole: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('separator'),
              Type.Literal('board'),
              Type.Literal('mirror'),
              Type.Literal('link'),
            ]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        actions: Type.Optional(Type.String()),
        attachments: Type.Optional(
          Type.Union(
            [
              Type.Literal('cover'),
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ],
            { default: false },
          ),
        ),
        attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        members: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        member_fields: Type.Optional(Type.String()),
        membersVoted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memberVoted_fields: Type.Optional(Type.String()),
        checkItemStates: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        checklist_fields: Type.Optional(Type.String({ default: 'all' })),
        board: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        board_fields: Type.Optional(Type.String()),
        list: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pluginData: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        stickers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sticker_fields: Type.Optional(Type.String({ default: 'all' })),
        customFieldItems: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        desc: Type.Optional(Type.String()),
        closed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        idMembers: Type.Optional(TrelloIDSchema),
        idAttachmentCover: Type.Optional(TrelloIDSchema),
        idList: Type.Optional(TrelloIDSchema),
        idLabels: Type.Optional(TrelloIDSchema),
        idBoard: Type.Optional(TrelloIDSchema),
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        due: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        start: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        dueComplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        subscribed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        address: Type.Optional(Type.String()),
        locationName: Type.Optional(Type.String()),
        coordinates: Type.Optional(Type.String()),
        cover: Type.Optional(
          Type.Object({
            value: Type.Optional(
              Type.Object(
                {
                  color: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('pink'),
                        Type.Literal('yellow'),
                        Type.Literal('lime'),
                        Type.Literal('blue'),
                        Type.Literal('black'),
                        Type.Literal('orange'),
                        Type.Literal('red'),
                        Type.Literal('purple'),
                        Type.Literal('sky'),
                        Type.Literal('green'),
                      ],
                      {
                        description:
                          'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                        examples: ['pink'],
                      },
                    ),
                  ),
                  brightness: Type.Optional(
                    Type.Union([Type.Literal('dark'), Type.Literal('light')], {
                      description:
                        'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                    }),
                  ),
                  url: Type.Optional(
                    Type.String({
                      description:
                        'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                    }),
                  ),
                },
                {
                  description:
                    "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
                },
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/cards/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:id/:field',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, field: CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/actions',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'commentCard, updateCard:idList' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 19,
              () => 'must be <= 19',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        filter: Type.Optional(Type.String({ default: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/attachments',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        file: Type.Optional(Type.String()),
        mimeType: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
        setCover: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/attachments/:idAttachment',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Array(Type.Union([AttachmentFieldsSchema]), { default: ['all'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/attachments/:idAttachment',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/board',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItemStates',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checklists',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        checkItems: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
        ),
        checkItem_fields: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('nameData'),
            Type.Literal('pos'),
            Type.Literal('state'),
            Type.Literal('type'),
            Type.Literal('due'),
            Type.Literal('dueReminder'),
            Type.Literal('idMember'),
          ]),
        ),
        filter: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
        ),
        fields: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('name'),
              Type.Literal('nameData'),
              Type.Literal('pos'),
              Type.Literal('state'),
              Type.Literal('type'),
            ],
            { default: 'all' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/checklists',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        idChecklistSource: Type.Optional(TrelloIDSchema),
        pos: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/checkItem/:idCheckItem',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.String({ default: 'name,nameData,pos,state,due,dueReminder,idMember' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/checkItem/:idCheckItem',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        state: Type.Optional(Type.Union([Type.Literal('complete'), Type.Literal('incomplete')])),
        idChecklist: Type.Optional(TrelloIDSchema),
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        due: Type.Optional(Type.String({ format: 'date' })),
        dueReminder: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        idMember: Type.Optional(TrelloIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checkItem/:idCheckItem',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/list',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/members',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'avatarHash,fullName,initials,username' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/membersVoted',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'avatarHash,fullName,initials,username' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/membersVoted',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/pluginData',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/stickers',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        image: Type.String(),
        top: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= -60,
              () => 'must be >= -60',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        left: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= -60,
              () => 'must be >= -60',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        zIndex: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        rotate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 360,
              () => 'must be <= 360',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/stickers/:idSticker',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        top: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= -60,
              () => 'must be >= -60',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        left: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= -60,
              () => 'must be >= -60',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        zIndex: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        rotate: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 360,
              () => 'must be <= 360',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/stickers/:idSticker',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    tbValidator('param', Type.Object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          value: Type.Optional(
            Type.Object(
              {
                text: Type.Optional(Type.String()),
                checked: Type.Optional(Type.Boolean()),
                date: Type.Optional(
                  Type.String({ format: 'date-time', examples: ['2018-03-13T16:00:00.000Z'] }),
                ),
                number: Type.Optional(Type.String({ examples: ['2154'] })),
              },
              {
                description:
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
              },
            ),
          ),
        }),
        Type.Object({ idValue: Type.Optional(TrelloIDSchema) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/customFields',
    tbValidator(
      'json',
      Type.Object({
        customFieldItems: Type.Optional(
          Type.Array(
            Type.Object({
              idCustomField: Type.Optional(
                Type.Any({
                  description: 'The ID of the Custom Field',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                }),
              ),
              value: Type.Optional(
                Type.Object(
                  {
                    text: Type.Optional(Type.String()),
                    checked: Type.Optional(Type.Boolean()),
                    date: Type.Optional(
                      Type.String({ format: 'date-time', examples: ['2018-03-13T16:00:00.000Z'] }),
                    ),
                    number: Type.Optional(Type.String({ examples: ['2154'] })),
                  },
                  {
                    description:
                      "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                  },
                ),
              ),
              idValue: Type.Optional(
                Type.Any({
                  description:
                    'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                  examples: ['5abbe4b7ddc1b351ef961414'],
                }),
              ),
            }),
            {
              description:
                'An array of objects containing the custom field ID, key and value, and ID of list type option.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:id/customFieldItems',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/actions/comments',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ text: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idLabels',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: Type.Optional(TrelloIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/idMembers',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: Type.Optional(TrelloIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/labels',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ color: Type.String(), name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    tbValidator(
      'param',
      Type.Object({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        idChecklist: TrelloIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:id/checklists/:idChecklist',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
