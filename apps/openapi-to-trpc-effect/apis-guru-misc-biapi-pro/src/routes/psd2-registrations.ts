import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

const t = initTRPC.create()

export const psd2RegistrationsRouter = t.router({
  getPsd2Registrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          psd2registrations: Schema.Array(Psd2RegistrationSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2Registration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'id_psd2-registration': Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Psd2RegistrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2registrationLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_psd2registration: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          psd2registrationlogs: Schema.Array(Psd2RegistrationLogSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
