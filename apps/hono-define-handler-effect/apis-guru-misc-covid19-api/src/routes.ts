import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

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
}).annotate({ description: '' })

export type CountryRead = Schema.Schema.Type<typeof CountryReadSchema>

export const DailyReportReadSchema = Schema.Struct({}).annotate({ description: '' })

export type DailyReportRead = Schema.Schema.Type<typeof DailyReportReadSchema>

export const getCountryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        country: Schema.optionalKey(Schema.String),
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
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export const getCountryAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        country: Schema.optionalKey(Schema.String),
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
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export const getCountryCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String,
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        country: Schema.optionalKey(Schema.String),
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
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export const getHelpCountriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        'alpha-2-code': Schema.optionalKey(Schema.String),
        'alpha-3-code': Schema.optionalKey(Schema.String),
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getReportCountryAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.String,
      'date-format': Schema.Literals(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD')),
      ),
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        province: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportCountryCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String,
      date: Schema.String,
      'date-format': Schema.Literals(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD')),
      ),
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        province: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportCountryNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      date: Schema.String,
      'date-format': Schema.Literals(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD')),
      ),
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String),
        date: Schema.optionalKey(Schema.String),
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        province: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getReportTotalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      'date-format': Schema.Literals(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD')),
      ),
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        critical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        date: Schema.optionalKey(Schema.String),
        deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export const getTotalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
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
        recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})
