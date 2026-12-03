import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ChecklistsSchema,
  ChecklistsCheckItemsSchema,
  ChecklistsIdCardSchema,
  ChecklistsNameSchema,
  ChecklistsPosSchema,
} from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/board',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/board/:field',
    sValidator('param', type({ idChecklist: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/cards',
    sValidator('param', type({ idChecklist: 'string' })),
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
  .get(
    '/checklists/:idChecklist/cards/:filter',
    sValidator('param', type({ idChecklist: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator(
      'query',
      type({ 'filter?': 'string', 'fields?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:idChecklist/checkItems',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsCheckItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    sValidator('param', type({ idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    sValidator('param', type({ idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/idCard',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsIdCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/name',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/pos',
    sValidator('param', type({ idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ChecklistsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/:field',
    sValidator('param', type({ idChecklist: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
