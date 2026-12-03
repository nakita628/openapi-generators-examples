import { t, type UnwrapSchema } from 'elysia'

export const ChecklistsModel = {
  addChecklistsQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  getChecklistsByIdChecklistQuery: t.Object({
    cards: t.Optional(t.String({ default: 'none' })),
    card_fields: t.Optional(t.String({ default: 'all' })),
    checkItems: t.Optional(t.String({ default: 'all' })),
    checkItem_fields: t.Optional(t.String({ default: 'name, nameData, pos and state' })),
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  updateChecklistsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  updateChecklistsByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  deleteChecklistsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  deleteChecklistsByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsBoardByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  getChecklistsBoardByIdChecklistQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getChecklistsBoardByIdChecklistByFieldParams: t.Object({
    idChecklist: t.String(),
    field: t.String(),
  }),
  getChecklistsBoardByIdChecklistByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsCardsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  getChecklistsCardsByIdChecklistQuery: t.Object({
    actions: t.Optional(t.String()),
    attachments: t.Optional(t.String()),
    attachment_fields: t.Optional(t.String({ default: 'all' })),
    stickers: t.Optional(t.String()),
    members: t.Optional(t.String()),
    member_fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials and username' })),
    checkItemStates: t.Optional(t.String()),
    checklists: t.Optional(t.String({ default: 'none' })),
    limit: t.Optional(t.String()),
    since: t.Optional(t.String()),
    before: t.Optional(t.String()),
    filter: t.Optional(t.String({ default: 'open' })),
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getChecklistsCardsByIdChecklistByFilterParams: t.Object({
    idChecklist: t.String(),
    filter: t.String(),
  }),
  getChecklistsCardsByIdChecklistByFilterQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsCheckItemsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  getChecklistsCheckItemsByIdChecklistQuery: t.Object({
    filter: t.Optional(t.String({ default: 'all' })),
    fields: t.Optional(t.String({ default: 'name, nameData, pos and state' })),
    key: t.String(),
    token: t.String(),
  }),
  addChecklistsCheckItemsByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  addChecklistsCheckItemsByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsCheckItemsByIdChecklistByIdCheckItemParams: t.Object({
    idChecklist: t.String(),
    idCheckItem: t.String(),
  }),
  getChecklistsCheckItemsByIdChecklistByIdCheckItemQuery: t.Object({
    fields: t.Optional(t.String({ default: 'name, nameData, pos and state' })),
    key: t.String(),
    token: t.String(),
  }),
  deleteChecklistsCheckItemsByIdChecklistByIdCheckItemParams: t.Object({
    idChecklist: t.String(),
    idCheckItem: t.String(),
  }),
  deleteChecklistsCheckItemsByIdChecklistByIdCheckItemQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  updateChecklistsIdCardByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  updateChecklistsIdCardByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  updateChecklistsNameByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  updateChecklistsNameByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  updateChecklistsPosByIdChecklistParams: t.Object({ idChecklist: t.String() }),
  updateChecklistsPosByIdChecklistQuery: t.Object({ key: t.String(), token: t.String() }),
  getChecklistsByIdChecklistByFieldParams: t.Object({ idChecklist: t.String(), field: t.String() }),
  getChecklistsByIdChecklistByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type ChecklistsModel = {
  [k in keyof typeof ChecklistsModel]: UnwrapSchema<(typeof ChecklistsModel)[k]>
}
