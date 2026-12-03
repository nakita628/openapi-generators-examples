import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BudgetRequestSchema } from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    sValidator(
      'query',
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets',
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: BudgetRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_gid',
    sValidator('param', v.object({ budget_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_gid',
    sValidator('param', v.object({ budget_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: BudgetRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_gid',
    sValidator('param', v.object({ budget_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
