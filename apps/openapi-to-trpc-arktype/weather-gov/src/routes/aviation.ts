import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ATSUIdentifierSchema,
  CenterWeatherAdvisoryCollectionGeoJsonSchema,
  CenterWeatherAdvisoryGeoJsonSchema,
  DateSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  OfficeSchema,
  SigmetCollectionGeoJsonSchema,
  SigmetGeoJsonSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const aviationRouter = t.router({
  getAviationCwsusCwsuId: t.procedure
    .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwas: t.procedure
    .input(type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
    .output(CenterWeatherAdvisoryCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwasDateSequence: t.procedure
    .input(
      type({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: 'number.integer >= 100',
      }),
    )
    .output(CenterWeatherAdvisoryGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmets: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date?': DateSchema,
        'atsu?': ATSUIdentifierSchema,
        'sequence?': SigmetSequenceNumberSchema,
      }),
    )
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsu: t.procedure
    .input(type({ atsu: ATSUIdentifierSchema }))
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDate: t.procedure
    .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema }))
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDateTime: t.procedure
    .input(type({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }))
    .output(SigmetGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
