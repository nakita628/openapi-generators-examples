import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CsvTaxRuleSchema } from '../components'

const t = initTRPC.create()

export const csvTaxRulesRouter = t.router({
  postCsvTaxRules: t.procedure
    .output(
      type({
        csv_tax_rule: CsvTaxRuleSchema.describe('Resource object representing csv_tax_rule'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
