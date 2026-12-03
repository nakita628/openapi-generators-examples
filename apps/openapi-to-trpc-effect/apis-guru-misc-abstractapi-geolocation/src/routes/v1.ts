import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InlineResponse200Schema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          ip_address: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['195.154.25.40'] }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['country,city,timezone'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InlineResponse200Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
