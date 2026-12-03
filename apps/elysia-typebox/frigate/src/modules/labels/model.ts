import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  get_labels_labels_getQuery: t.Object({
    camera: t.Optional(t.String({ title: 'Camera', default: '' })),
  }),
  get_labels_labels_getResponse200: t.Unknown(),
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
