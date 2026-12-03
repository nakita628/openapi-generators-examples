import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  addLabelsQuery: t.Object({ key: t.String(), token: t.String() }),
  getLabelsByIdLabelParams: t.Object({ idLabel: t.String() }),
  getLabelsByIdLabelQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  updateLabelsByIdLabelParams: t.Object({ idLabel: t.String() }),
  updateLabelsByIdLabelQuery: t.Object({ key: t.String(), token: t.String() }),
  deleteLabelsByIdLabelParams: t.Object({ idLabel: t.String() }),
  deleteLabelsByIdLabelQuery: t.Object({ key: t.String(), token: t.String() }),
  getLabelsBoardByIdLabelParams: t.Object({ idLabel: t.String() }),
  getLabelsBoardByIdLabelQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getLabelsBoardByIdLabelByFieldParams: t.Object({ idLabel: t.String(), field: t.String() }),
  getLabelsBoardByIdLabelByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  updateLabelsColorByIdLabelParams: t.Object({ idLabel: t.String() }),
  updateLabelsColorByIdLabelQuery: t.Object({ key: t.String(), token: t.String() }),
  updateLabelsNameByIdLabelParams: t.Object({ idLabel: t.String() }),
  updateLabelsNameByIdLabelQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
