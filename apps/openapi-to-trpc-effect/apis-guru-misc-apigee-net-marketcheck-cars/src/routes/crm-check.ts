import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CRMResponseSchema } from '../components'

const t = initTRPC.create()

export const crmCheckRouter = t.router({
  getCrmCheckCarVin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
          sale_date: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CRMResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
