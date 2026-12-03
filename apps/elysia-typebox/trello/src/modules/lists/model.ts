import { t, type UnwrapSchema } from 'elysia'
import { CardSchema } from '../../components/schemas'

export const ListsModel = {
  getListsIdParams: t.Object({ id: t.String() }),
  getListsIdQuery: t.Object({
    fields: t.Optional(t.String({ default: 'name,closed,idBoard,pos' })),
  }),
  putListsIdParams: t.Object({ id: t.String() }),
  putListsIdQuery: t.Object({
    name: t.Optional(t.String()),
    closed: t.Optional(t.Boolean()),
    idBoard: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    pos: t.Optional(
      t.Union([
        t.Number({ format: 'float' }),
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
      ]),
    ),
    subscribed: t.Optional(t.Boolean()),
  }),
  postListsQuery: t.Object({
    name: t.String(),
    idBoard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idListSource: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    pos: t.Optional(
      t.Union([
        t.Number({ format: 'float' }),
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
      ]),
    ),
  }),
  postListsIdArchiveallcardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postListsIdMoveallcardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postListsIdMoveallcardsQuery: t.Object({
    idBoard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idList: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putListsIdClosedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putListsIdClosedQuery: t.Object({
    value: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  putIdIdboardParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putIdIdboardQuery: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putListsIdFieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(['name', 'pos', 'subscribed'], { default: undefined }),
  }),
  putListsIdFieldQuery: t.Object({
    value: t.Optional(
      t.Union([
        t.String({ description: 'The new name for the List' }),
        t.Number({ format: 'float', description: 'The new position for the List' }),
        t.UnionEnum(['top', 'bottom'], {
          description: 'The new position for the List',
          default: undefined,
        }),
        t.Boolean(),
      ]),
    ),
  }),
  getListsIdActionsParams: t.Object({ id: t.String() }),
  getListsIdActionsQuery: t.Object({ filter: t.Optional(t.String()) }),
  getListsIdBoardParams: t.Object({ id: t.String() }),
  getListsIdBoardQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  getListsIdCardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getListsIdCardsResponse200: t.Array(CardSchema),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
