import { t, type UnwrapSchema } from 'elysia'

export const EnterpriseConfigurationsModel = {
  getEnterpriseConfigurationsIdV20250Params: t.Object({ enterprise_id: t.String() }),
  getEnterpriseConfigurationsIdV20250Query: t.Object({ categories: t.Array(t.String()) }),
  getEnterpriseConfigurationsIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type EnterpriseConfigurationsModel = {
  [k in keyof typeof EnterpriseConfigurationsModel]: UnwrapSchema<
    (typeof EnterpriseConfigurationsModel)[k]
  >
}
