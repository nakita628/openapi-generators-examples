import { t, type UnwrapSchema } from 'elysia'

export const ChecklistsModel = {
  postChecklistsQuery: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    name: t.Optional(t.String({ minLength: 1, maxLength: 16384 })),
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
    ),
    idChecklistSource: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  getChecklistsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdQuery: t.Object({
    cards: t.Optional(
      t.UnionEnum(['all', 'closed', 'none', 'open', 'visible'], { default: 'none' }),
    ),
    checkItems: t.Optional(t.UnionEnum(['all', 'none'], { default: 'all' })),
    checkItem_fields: t.Optional(
      t.UnionEnum(
        ['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'],
        { default: 'name, nameData, pos, state, due, dueReminder, idMember' },
      ),
    ),
    fields: t.Optional(t.String({ default: 'all' })),
  }),
  putCheclistsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCheclistsIdQuery: t.Object({
    name: t.Optional(t.String()),
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
    ),
  }),
  deleteChecklistsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdFieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(['name', 'pos'], { default: undefined }),
  }),
  putChecklistsIdFieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(['name', 'pos'], { default: undefined }),
  }),
  putChecklistsIdFieldQuery: t.Object({
    value: t.Union([
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ]),
  }),
  getChecklistsIdBoardParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdBoardQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['all', 'name'], { default: 'all' })),
  }),
  getChecklistsIdCardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdCheckitemsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdCheckitemsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['all', 'none'], { default: 'all' })),
    fields: t.Optional(
      t.UnionEnum(
        ['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'],
        { default: 'name, nameData, pos, state, due, dueReminder, idMember' },
      ),
    ),
  }),
  postChecklistsIdCheckitemsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postChecklistsIdCheckitemsQuery: t.Object({
    name: t.String({ minLength: 1, maxLength: 16384 }),
    pos: t.Optional(
      t.Union(
        [
          t.UnionEnum(['top', 'bottom'], { default: undefined }),
          t.Number({ format: 'float', example: 1293.5 }),
        ],
        { default: 'bottom' },
      ),
    ),
    checked: t.Optional(t.Boolean({ default: false })),
    due: t.Optional(t.Date()),
    dueReminder: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    idMember: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  getChecklistsIdCheckitemsIdcheckitemParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getChecklistsIdCheckitemsIdcheckitemQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        ['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'],
        { default: 'name, nameData, pos, state, due, dueReminder, idMember' },
      ),
    ),
  }),
  deleteChecklistsIdCheckitemsIdcheckitemParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
} as const

export type ChecklistsModel = {
  [k in keyof typeof ChecklistsModel]: UnwrapSchema<(typeof ChecklistsModel)[k]>
}
