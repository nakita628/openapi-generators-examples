import { t, type UnwrapSchema } from 'elysia'
import {
  BudgetRequestSchema,
  BudgetResponseSchema,
  EmptyResponseSchema,
} from '../../components/schemas'

export const BudgetsModel = {
  getBudgetsQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()), parent: t.String() }),
  getBudgetsResponse200: t.Object({ data: t.Optional(t.Array(BudgetResponseSchema)) }),
  createBudgetQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  createBudgetBody: t.Object({ data: t.Optional(BudgetRequestSchema) }),
  createBudgetResponse201: t.Object({ data: t.Optional(BudgetResponseSchema) }),
  getBudgetParams: t.Object({ budget_gid: t.String() }),
  getBudgetQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'actual',
            'actual.billable_status_filter',
            'actual.units',
            'actual.value',
            'budget_type',
            'estimate',
            'estimate.billable_status_filter',
            'estimate.enabled',
            'estimate.source',
            'estimate.units',
            'estimate.value',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'total',
            'total.enabled',
            'total.units',
            'total.value',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getBudgetResponse200: t.Object({ data: t.Optional(BudgetResponseSchema) }),
  updateBudgetParams: t.Object({ budget_gid: t.String() }),
  updateBudgetQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'actual',
            'actual.billable_status_filter',
            'actual.units',
            'actual.value',
            'budget_type',
            'estimate',
            'estimate.billable_status_filter',
            'estimate.enabled',
            'estimate.source',
            'estimate.units',
            'estimate.value',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'total',
            'total.enabled',
            'total.units',
            'total.value',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateBudgetBody: t.Object({ data: t.Optional(BudgetRequestSchema) }),
  updateBudgetResponse200: t.Object({ data: t.Optional(BudgetResponseSchema) }),
  deleteBudgetParams: t.Object({ budget_gid: t.String() }),
  deleteBudgetQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteBudgetResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type BudgetsModel = {
  [k in keyof typeof BudgetsModel]: UnwrapSchema<(typeof BudgetsModel)[k]>
}
