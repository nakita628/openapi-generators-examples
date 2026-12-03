import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cards: Type.Optional(Type.String({ default: 'none' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        checkItems: Type.Optional(Type.String({ default: 'all' })),
        checkItem_fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/board',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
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
    '/checklists/:idChecklist/board/:field',
    tbValidator('param', Type.Object({ idChecklist: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/cards',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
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
  .get(
    '/checklists/:idChecklist/cards/:filter',
    tbValidator('param', Type.Object({ idChecklist: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:idChecklist/checkItems',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsCheckItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    tbValidator('param', Type.Object({ idChecklist: Type.String(), idCheckItem: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:idChecklist/checkItems/:idCheckItem',
    tbValidator('param', Type.Object({ idChecklist: Type.String(), idCheckItem: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/idCard',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsIdCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/name',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:idChecklist/pos',
    tbValidator('param', Type.Object({ idChecklist: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', ChecklistsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:idChecklist/:field',
    tbValidator('param', Type.Object({ idChecklist: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
