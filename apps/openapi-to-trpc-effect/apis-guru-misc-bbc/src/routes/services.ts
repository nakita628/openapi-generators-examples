import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mid: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          partner_id: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
          partner_pid: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed('s0000001'))),
          ),
          q: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'Interactive',
                'Local Radio',
                'Master Brand Only',
                'National Radio',
                'On Demand',
                'Regional Radio',
                'Simulcast',
                'TV',
                'Web Only',
                'Webcast',
              ]),
            ),
          ),
          sid: Schema.optionalKey(Schema.Array(Schema.String)),
          start_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          start_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
