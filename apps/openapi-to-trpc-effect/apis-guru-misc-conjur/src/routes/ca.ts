import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const caRouter = t.router({
  postCaAccountServiceIdSign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          service_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['ca-service'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ certificate: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
