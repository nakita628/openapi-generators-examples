import { Schema } from 'effect'

export const CountryReadSchema = Schema.Struct({
  confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  critical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastChange: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'Country-read' })

export type CountryRead = Schema.Schema.Type<typeof CountryReadSchema>

export const DailyReportReadSchema = Schema.Struct({})
  .annotate({ description: '' })
  .annotate({ identifier: 'DailyReport-read' })

export type DailyReportRead = Schema.Schema.Type<typeof DailyReportReadSchema>
