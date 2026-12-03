import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CountryReadSchema = v.pipe(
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
)

export type CountryRead = v.InferOutput<typeof CountryReadSchema>

export const DailyReportReadSchema = v.pipe(v.object({}), v.description(''))

export type DailyReportRead = v.InferOutput<typeof DailyReportReadSchema>

export const getCountryHandler = defineHandler({
  query: v.object({ name: v.string(), format: v.optional(v.picklist(['json', 'xml']), 'json') }),
  response: v.array(
    v.partial(
      v.object({
        confirmed: v.pipe(v.number(), v.integer()),
        country: v.string(),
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
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export const getCountryAllHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
  response: v.array(
    v.partial(
      v.object({
        confirmed: v.pipe(v.number(), v.integer()),
        country: v.string(),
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
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export const getCountryCodeHandler = defineHandler({
  query: v.object({ code: v.string(), format: v.optional(v.picklist(['json', 'xml']), 'json') }),
  response: v.array(
    v.partial(
      v.object({
        confirmed: v.pipe(v.number(), v.integer()),
        country: v.string(),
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
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export const getHelpCountriesHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
  response: v.array(
    v.partial(
      v.object({
        'alpha-2-code': v.string(),
        'alpha-3-code': v.string(),
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        name: v.string(),
      }),
    ),
  ),
})

export const getReportCountryAllHandler = defineHandler({
  query: v.object({
    date: v.string(),
    'date-format': v.optional(
      v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
      'YYYY-MM-DD',
    ),
    format: v.optional(v.picklist(['json', 'xml']), 'json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        country: v.string(),
        date: v.string(),
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        province: v.array(
          v.partial(
            v.object({
              active: v.pipe(v.number(), v.integer()),
              confirmed: v.pipe(v.number(), v.integer()),
              deaths: v.pipe(v.number(), v.integer()),
              recovered: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportCountryCodeHandler = defineHandler({
  query: v.object({
    code: v.string(),
    date: v.string(),
    'date-format': v.optional(
      v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
      'YYYY-MM-DD',
    ),
    format: v.optional(v.picklist(['json', 'xml']), 'json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        country: v.string(),
        date: v.string(),
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        province: v.array(
          v.partial(
            v.object({
              active: v.pipe(v.number(), v.integer()),
              confirmed: v.pipe(v.number(), v.integer()),
              deaths: v.pipe(v.number(), v.integer()),
              recovered: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportCountryNameHandler = defineHandler({
  query: v.object({
    name: v.string(),
    date: v.string(),
    'date-format': v.optional(
      v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
      'YYYY-MM-DD',
    ),
    format: v.optional(v.picklist(['json', 'xml']), 'json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        country: v.string(),
        date: v.string(),
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        province: v.array(
          v.partial(
            v.object({
              active: v.pipe(v.number(), v.integer()),
              confirmed: v.pipe(v.number(), v.integer()),
              deaths: v.pipe(v.number(), v.integer()),
              recovered: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportTotalsHandler = defineHandler({
  query: v.object({
    date: v.optional(v.string()),
    'date-format': v.optional(
      v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
      'YYYY-MM-DD',
    ),
    format: v.optional(v.picklist(['json', 'xml']), 'json'),
  }),
  response: v.array(
    v.partial(
      v.object({
        active: v.pipe(v.number(), v.integer()),
        confirmed: v.pipe(v.number(), v.integer()),
        critical: v.pipe(v.number(), v.integer()),
        date: v.string(),
        deaths: v.pipe(v.number(), v.integer()),
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export const getTotalsHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
  response: v.array(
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
        recovered: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})
