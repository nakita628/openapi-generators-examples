import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ListsSchema,
  ListsCardsSchema,
  ListsClosedSchema,
  ListsIdBoardSchema,
  ListsMoveAllCardsSchema,
  ListsNameSchema,
  ListsPosSchema,
  ListsSubscribedSchema,
} from '../components'

export const listsHandler = new Hono()
  .post(
    '/lists',
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cards: Type.Optional(Type.String({ default: 'none' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        board: Type.Optional(Type.String()),
        board_fields: Type.Optional(
          Type.String({
            default: 'name, desc, descData, closed, idOrganization, pinned, url and prefs',
          }),
        ),
        fields: Type.Optional(Type.String({ default: 'name, closed, idBoard and pos' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/actions',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        entities: Type.Optional(Type.String()),
        display: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        limit: Type.Optional(Type.String({ default: '50' })),
        format: Type.Optional(Type.String({ default: 'list' })),
        since: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page: Type.Optional(Type.String({ default: '0' })),
        idModels: Type.Optional(Type.String()),
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        memberCreator: Type.Optional(Type.String()),
        memberCreator_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/archiveAllCards',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board/:field',
    tbValidator('param', Type.Object({ idList: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        attachments: Type.Optional(Type.String()),
        attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        stickers: Type.Optional(Type.String()),
        members: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        checkItemStates: Type.Optional(Type.String()),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        limit: Type.Optional(Type.String()),
        since: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String({ default: 'open' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/cards',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsCardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards/:filter',
    tbValidator('param', Type.Object({ idList: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/closed',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/idBoard',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/moveAllCards',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsMoveAllCardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/name',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/pos',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/subscribed',
    tbValidator('param', Type.Object({ idList: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ListsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/:field',
    tbValidator('param', Type.Object({ idList: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
