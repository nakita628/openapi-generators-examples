import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountMovementsResponseSchema } from '../components'

const t = initTRPC.create()

export const accountMovementsRouter = t.router({
  getAccountMovements: t.procedure
    .input(
      type({
        accountingBasis: "'ACCRUAL' | 'CASH'",
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'comparisonPeriodCount?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'comparisonPeriodSize?': "'DAY' | 'WEEK' | 'MONTH' | 'QUARTER' | 'YEAR'",
        'accountIds?': type('string.uuid[]').and(type('unknown[] <= 50')),
        'class?': type("'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE'").array(),
        'type?': 'string[]',
        'systemAccountCodes?': 'string[]',
        'trackingItemIds?': 'string.uuid[]',
        'unassignedToTrackingCategoryIds?': 'string.uuid[]',
      }),
    )
    .output(AccountMovementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
