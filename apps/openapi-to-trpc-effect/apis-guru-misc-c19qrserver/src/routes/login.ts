import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LoginResponseSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['aijaz@example.org'] }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter2'] })),
          source: Schema.optionalKey(Schema.Literals(['iOS', 'android', 'web'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
