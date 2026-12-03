import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WindowsHostingDetailSchema, WindowsHostingSchema } from '../components'

const t = initTRPC.create()

export const windowshostingsRouter = t.router({
  getWindowshostings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WindowsHostingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWindowshostingsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The Windows hosting domain name.' }),
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindowsHostingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
