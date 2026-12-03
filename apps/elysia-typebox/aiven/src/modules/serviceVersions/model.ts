import { t, type UnwrapSchema } from 'elysia'

export const ServiceVersionsModel = {
  ListServiceVersionsQuery: t.Object({
    visible_until: t.Optional(
      t.UnionEnum(['end-of-availability', 'end-of-life'], { default: 'end-of-availability' }),
    ),
  }),
} as const

export type ServiceVersionsModel = {
  [k in keyof typeof ServiceVersionsModel]: UnwrapSchema<(typeof ServiceVersionsModel)[k]>
}
