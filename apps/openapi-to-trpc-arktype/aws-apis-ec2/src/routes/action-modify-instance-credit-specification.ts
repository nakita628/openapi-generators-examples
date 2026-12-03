import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceCreditSpecificationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceCreditSpecificationRouter = t.router({
  getActionModifyInstanceCreditSpecification: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        InstanceCreditSpecification: type(
          type(InstanceCreditSpecificationRequestSchema).and('unknown'),
        ).array(),
        Action: "'ModifyInstanceCreditSpecification'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceCreditSpecification: t.procedure
    .input(type({ Action: "'ModifyInstanceCreditSpecification'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
