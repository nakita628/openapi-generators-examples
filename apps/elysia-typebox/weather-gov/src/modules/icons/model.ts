import { t, type UnwrapSchema } from 'elysia'

export const IconsModel = {
  iconsParams: t.Object({ set: t.String(), timeOfDay: t.String(), first: t.String() }),
  iconsQuery: t.Object({
    size: t.Optional(
      t.Union([
        t.UnionEnum(['small', 'medium', 'large'], { default: undefined }),
        t.Integer({ minimum: 10, maximum: 500 }),
      ]),
    ),
    fontsize: t.Optional(t.Integer({ minimum: 2, maximum: 24 })),
  }),
  iconsDualConditionParams: t.Object({
    set: t.String(),
    timeOfDay: t.String(),
    first: t.String(),
    second: t.String(),
  }),
  iconsDualConditionQuery: t.Object({
    size: t.Optional(
      t.Union([
        t.UnionEnum(['small', 'medium', 'large'], { default: undefined }),
        t.Integer({ minimum: 10, maximum: 500 }),
      ]),
    ),
    fontsize: t.Optional(t.Integer({ minimum: 2, maximum: 24 })),
  }),
} as const

export type IconsModel = { [k in keyof typeof IconsModel]: UnwrapSchema<(typeof IconsModel)[k]> }
