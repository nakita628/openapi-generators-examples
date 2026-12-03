import * as v from 'valibot'

export const CountryReadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confirmed: v.pipe(v.number(), v.integer()),
        critical: v.pipe(v.number(), v.integer()),
        deaths: v.pipe(v.number(), v.integer()),
        lastChange: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        lastUpdate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        latitude: v.number(),
        longitude: v.number(),
        name: v.string(),
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'Country-read' }),
)

export type CountryRead = v.InferOutput<typeof CountryReadSchema>

export const DailyReportReadSchema = v.pipe(
  v.pipe(v.object({}), v.description('')),
  v.metadata({ ref: 'DailyReport-read' }),
)

export type DailyReportRead = v.InferOutput<typeof DailyReportReadSchema>
