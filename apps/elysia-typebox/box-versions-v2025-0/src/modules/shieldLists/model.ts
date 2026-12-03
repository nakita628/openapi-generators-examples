import { t, type UnwrapSchema } from 'elysia'

export const ShieldListsModel = {
  getShieldListsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postShieldListsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getShieldListsIdV20250Params: t.Object({ shield_list_id: t.String() }),
  getShieldListsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  putShieldListsIdV20250Params: t.Object({ shield_list_id: t.String() }),
  putShieldListsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  deleteShieldListsIdV20250Params: t.Object({ shield_list_id: t.String() }),
  deleteShieldListsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type ShieldListsModel = {
  [k in keyof typeof ShieldListsModel]: UnwrapSchema<(typeof ShieldListsModel)[k]>
}
