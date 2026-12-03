import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList',
    sValidator('param', type({ idList: 'string' })),
    sValidator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/actions',
    sValidator('param', type({ idList: 'string' })),
    sValidator(
      'query',
      type({
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/archiveAllCards',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board/:field',
    sValidator('param', type({ idList: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards',
    sValidator('param', type({ idList: 'string' })),
    sValidator(
      'query',
      type({
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'stickers?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'limit?': 'string',
        'since?': 'string',
        'before?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/cards',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsCardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards/:filter',
    sValidator('param', type({ idList: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/closed',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/idBoard',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/moveAllCards',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsMoveAllCardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/name',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/pos',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/subscribed',
    sValidator('param', type({ idList: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ListsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/:field',
    sValidator('param', type({ idList: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
