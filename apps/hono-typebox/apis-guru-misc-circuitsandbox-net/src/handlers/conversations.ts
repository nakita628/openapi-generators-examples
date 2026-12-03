import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    tbValidator(
      'query',
      Type.Object({
        modTime: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
        ),
        results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/conversations/byIds',
    tbValidator('query', Type.Object({ convIds: Type.Array(Type.String({ maxLength: 2048 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/community',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALPHABETICALLY'),
              Type.Literal('RECENT_ACTIVITY'),
              Type.Literal('POPULARITY'),
            ],
            { default: 'ALPHABETICALLY' },
          ),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
            default: 'ASCENDING',
          }),
        ),
        includeOwn: Type.Optional(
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
        startIndex: Type.Optional(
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
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/conversations/community',
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'An optional description for the community conversation',
          }),
        ),
        participants: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), {
            description:
              'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          }),
        ),
        topic: Type.String({
          maxLength: 2048,
          description:
            'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/community/:convId',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'An optional description for the community conversation',
          }),
        ),
        topic: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/join',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/participants',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        participants: Type.Array(Type.String({ maxLength: 6500 }), {
          description:
            'The IDs or the unique email addresses of the Circuit users that should to be added.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/community/:convId/participants',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({ participants: Type.Array(Type.String({ maxLength: 6500 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversationdetails',
    tbValidator('query', Type.Object({ convIds: Type.Array(Type.String({ maxLength: 2048 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/direct',
    tbValidator('query', Type.Object({ participant: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/direct',
    tbValidator(
      'form',
      Type.Object({
        participant: Type.String({
          maxLength: 2048,
          description:
            'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/favorite', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/group',
    tbValidator(
      'form',
      Type.Object({
        participants: Type.Array(Type.String({ maxLength: 2048 }), {
          description:
            'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
        }),
        topic: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/group/:convId',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        topic: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group/:convId/participants',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        participants: Type.Array(Type.String({ maxLength: 6500 }), {
          description:
            'The IDs or the unique email addresses of the Circuit users that should to be added.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/group/:convId/participants',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({ participants: Type.Array(Type.String({ maxLength: 6500 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/label/:labelId',
    tbValidator('param', Type.Object({ labelId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        nextPagePointer: Type.Optional(Type.String({ maxLength: 2048 })),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/messages/flag', (c) => { throw new Error('Not implemented') })
  .get(
    '/conversations/messages/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/moderate/:convId',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/resolveinvitetoken',
    tbValidator('query', Type.Object({ token: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    tbValidator(
      'query',
      Type.Object({
        term: Type.String({ maxLength: 2048 }),
        includeItemIds: Type.Optional(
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
        scope: Type.Optional(
          Type.Union(
            [
              Type.Literal('FILES'),
              Type.Literal('PEOPLE'),
              Type.Literal('MEMBERS'),
              Type.Literal('MESSAGES'),
              Type.Literal('SENTBY'),
              Type.Literal('ALL'),
              Type.Literal('CONVERSATIONS'),
              Type.Literal('LABEL'),
              Type.Literal('FILTER'),
            ],
            { default: 'ALL' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/unmoderate/:convId',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/archive',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/archive',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/conversationdetails',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/favorite',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/favorite',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/items',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        modTime: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
        ),
        results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/conversations/:convId/label',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({ label: Type.String({ maxLength: 2048, description: 'The actual label ' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        labelId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), {
            description: 'A comma separated list of attachment IDs from the file API.',
          }),
        ),
        content: Type.Optional(
          Type.String({
            maxLength: 16384,
            description:
              'The actual content of the item, is mandatory unless an attachment is added',
          }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
        ),
        subject: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The subject (headline) of the new text item',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/messages/flag',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), {
            description: 'A comma separated list of attachment IDs from the file API.',
          }),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 16384, description: 'The actual content of the item' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
        ),
        subject: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The subject (headline) of the new text item',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 4096 }), {
            description: 'A comma separated list of attachment IDs from the file API.',
          }),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 16384, description: 'The actual content of the item' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
        ),
        subject: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The subject (headline) of the new text item',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        itemCreationTime: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The time when the item was created' }),
        ),
        parentId: Type.Optional(
          Type.String({ maxLength: 2048, description: "The ID of the item's parent" }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/moderators',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        moderators: Type.Array(Type.String({ maxLength: 6500 }), {
          description: 'The list of moderator ids to add ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/moderators',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        moderators: Type.Array(Type.String({ maxLength: 6500 }), {
          description: 'The list of moderator ids to remove',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/participants',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 25,
            () => 'must be <= 25',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.Optional(Type.String({ maxLength: 2048 })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('REGULAR'),
              Type.Literal('MODERATOR'),
              Type.Literal('GUEST'),
              Type.Literal('FORMER'),
              Type.Literal('BOT'),
            ],
            { default: 'REGULAR' },
          ),
        ),
        searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/pins',
    tbValidator('param', Type.Object({ convId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    tbValidator(
      'param',
      Type.Object({
        convId: Type.String({ maxLength: 2048 }),
        itemId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
