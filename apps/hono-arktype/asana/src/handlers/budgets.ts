import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BudgetRequestSchema } from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        parent: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': BudgetRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_gid',
    sValidator('param', type({ budget_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_gid',
    sValidator('param', type({ budget_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    sValidator('json', type({ 'data?': BudgetRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_gid',
    sValidator('param', type({ budget_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
