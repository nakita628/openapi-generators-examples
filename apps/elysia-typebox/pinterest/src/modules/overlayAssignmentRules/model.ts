import { t, type UnwrapSchema } from 'elysia'
import { OverlayAssignmentRuleSchema } from '../../components/schemas'

export const OverlayAssignmentRulesModel = {
  overlayAssignmentRulesListResponse200: t.Array(OverlayAssignmentRuleSchema),
  overlayAssignmentRulesReadParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  overlayAssignmentRulesDeleteParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  overlayAssignmentRulesUpdateParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type OverlayAssignmentRulesModel = {
  [k in keyof typeof OverlayAssignmentRulesModel]: UnwrapSchema<
    (typeof OverlayAssignmentRulesModel)[k]
  >
}
