import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  getLabelsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getLabelsIdQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  putLabelsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putLabelsIdQuery: t.Object({
    name: t.Optional(t.String()),
    color: t.Optional(
      t.Union([
        t.UnionEnum(
          ['yellow', 'purple', 'blue', 'red', 'green', 'orange', 'black', 'sky', 'pink', 'lime'],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
  }),
  deleteLabelsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putLabelsIdFieldParams: t.Object({
    id: t.String(),
    field: t.UnionEnum(['color', 'name'], { default: undefined }),
  }),
  putLabelsIdFieldQuery: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postLabelsQuery: t.Object({
    name: t.String(),
    color: t.Union([
      t.UnionEnum(
        ['yellow', 'purple', 'blue', 'red', 'green', 'orange', 'black', 'sky', 'pink', 'lime'],
        { default: undefined },
      ),
      t.Null(),
    ]),
    idBoard: t.String(),
  }),
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
