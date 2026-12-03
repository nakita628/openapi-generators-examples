import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BudgetRequestSchema, BudgetResponseSchema, EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const budgetsRouter = t.router({
  getBudgets: t.procedure
    .input(type({ 'opt_pretty?': 'boolean', parent: 'string' }))
    .output(type({ 'data?': type(BudgetResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgets: t.procedure
    .input(type({ 'opt_pretty?': 'boolean', 'data?': BudgetRequestSchema }))
    .output(type({ 'data?': BudgetResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetGid: t.procedure
    .input(
      type({
        budget_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': BudgetResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetGid: t.procedure
    .input(
      type({
        budget_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
        'data?': BudgetRequestSchema,
      }),
    )
    .output(type({ 'data?': BudgetResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetGid: t.procedure
    .input(type({ budget_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
