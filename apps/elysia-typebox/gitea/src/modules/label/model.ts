import { t, type UnwrapSchema } from 'elysia'
import { LabelTemplateSchema } from '../../components/schemas'

export const LabelModel = {
  listLabelTemplatesResponse200: t.Array(t.String()),
  getLabelTemplateInfoParams: t.Object({ name: t.String() }),
  getLabelTemplateInfoResponse200: t.Array(LabelTemplateSchema),
} as const

export type LabelModel = { [k in keyof typeof LabelModel]: UnwrapSchema<(typeof LabelModel)[k]> }
