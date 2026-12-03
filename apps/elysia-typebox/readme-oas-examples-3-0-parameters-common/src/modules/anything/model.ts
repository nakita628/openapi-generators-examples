import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  getAnythingByIdParams: t.Object({ id: t.Number() }),
  getAnythingByIdHeaders: t.Object({ 'x-extra-id': t.Optional(t.String()) }),
  postAnythingByIdParams: t.Object({ id: t.Number() }),
  postAnythingByIdQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 20 })),
  }),
  postAnythingByIdHeaders: t.Object({ 'x-extra-id': t.Optional(t.String()) }),
  getAnythingByIdByActionParams: t.Object({
    id: t.Number(),
    action: t.UnionEnum(['lists', 'statistics'], { default: undefined }),
  }),
  getAnythingByIdByActionByIdParams: t.Object({
    id: t.Number(),
    action: t.UnionEnum(['lists', 'statistics'], { default: undefined }),
  }),
  getAnythingByIdOverrideParams: t.Object({ id: t.String() }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
