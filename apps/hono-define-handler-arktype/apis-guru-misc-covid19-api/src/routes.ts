import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CountryReadSchema = type({
  'confirmed?': 'number.integer',
  'critical?': 'number.integer',
  'deaths?': 'number.integer',
  'lastChange?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latitude?': 'number',
  'longitude?': 'number',
  'name?': 'string',
  'recovered?': 'number.integer',
}).describe('')

export type CountryRead = typeof CountryReadSchema.infer

export const DailyReportReadSchema = type({}).describe('')

export type DailyReportRead = typeof DailyReportReadSchema.infer

export const getCountryHandler = defineHandler({
  query: { '~standard': type({ name: 'string', 'format?': "'json' | 'xml'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'confirmed?': 'number.integer',
        'country?': 'string',
        'critical?': 'number.integer',
        'deaths?': 'number.integer',
        'lastChange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'recovered?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})

export const getCountryAllHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'confirmed?': 'number.integer',
        'country?': 'string',
        'critical?': 'number.integer',
        'deaths?': 'number.integer',
        'lastChange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'recovered?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})

export const getCountryCodeHandler = defineHandler({
  query: { '~standard': type({ code: 'string', 'format?': "'json' | 'xml'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'confirmed?': 'number.integer',
        'country?': 'string',
        'critical?': 'number.integer',
        'deaths?': 'number.integer',
        'lastChange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'recovered?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})

export const getHelpCountriesHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'alpha-2-code?': 'string',
        'alpha-3-code?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'name?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getReportCountryAllHandler = defineHandler({
  query: {
    '~standard': type({
      date: 'string',
      'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array()['~standard'],
  },
})

export const getReportCountryCodeHandler = defineHandler({
  query: {
    '~standard': type({
      code: 'string',
      date: 'string',
      'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array()['~standard'],
  },
})

export const getReportCountryNameHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      date: 'string',
      'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'country?': 'string',
        'date?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'province?': type(
          type({
            'active?': 'number.integer',
            'confirmed?': 'number.integer',
            'deaths?': 'number.integer',
            'recovered?': 'number.integer',
          }),
        ).array(),
      }),
    ).array()['~standard'],
  },
})

export const getReportTotalsHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': 'string',
      'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
      'format?': "'json' | 'xml'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'active?': 'number.integer',
        'confirmed?': 'number.integer',
        'critical?': 'number.integer',
        'date?': 'string',
        'deaths?': 'number.integer',
        'recovered?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})

export const getTotalsHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'confirmed?': 'number.integer',
        'critical?': 'number.integer',
        'deaths?': 'number.integer',
        'lastChange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'recovered?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})
