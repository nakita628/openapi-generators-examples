import { t, type UnwrapSchema } from 'elysia'

export const SubLabelsModel = {
  get_sub_labels_sub_labels_getQuery: t.Object({
    split_joined: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Split Joined' }),
    ),
  }),
  get_sub_labels_sub_labels_getResponse200: t.Unknown(),
} as const

export type SubLabelsModel = {
  [k in keyof typeof SubLabelsModel]: UnwrapSchema<(typeof SubLabelsModel)[k]>
}
