import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AdditionalServiceTypeSchema = Schema.Literals([
  'CHECKED_BAGS',
  'MEALS',
  'SEATS',
  'OTHER_SERVICES',
]).annotate({ description: 'additional service type', jsonSchemaExamples: ['CHECKED_BAGS'] })

export type AdditionalServiceType = Schema.Schema.Type<typeof AdditionalServiceTypeSchema>

export const AircraftEntrySchema = Schema.StructWithRest(
  Schema.Struct({ key: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        Schema.is(
          Schema.toEncoded(
            Schema.String.annotate({ description: 'the manufacturer/model of aircraft' }),
          ),
        )(value),
    ),
  ),
)

export type AircraftEntry = Schema.Schema.Type<typeof AircraftEntrySchema>

export const AircraftEquipmentSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{3}/)).annotate({
      description: 'IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n',
      jsonSchemaExamples: ['318'],
    }),
  ),
}).annotate({ description: 'information related to the aircraft' })

export type AircraftEquipment = Schema.Schema.Type<typeof AircraftEquipmentSchema>

export const BaggageAllowanceSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of units',
      jsonSchemaExamples: [1],
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Weight of the baggage allowance',
      jsonSchemaExamples: [20],
    }),
  ),
  weightUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code to qualify unit as pounds or kilos',
      jsonSchemaExamples: ['KG'],
    }),
  ),
}).annotate({ description: 'baggageAllowance' })

export type BaggageAllowance = Schema.Schema.Type<typeof BaggageAllowanceSchema>

export const CarrierEntrySchema = Schema.StructWithRest(
  Schema.Struct({ key: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.String.annotate({ description: 'the carrier name' })))(
          value,
        ),
    ),
  ),
)

export type CarrierEntry = Schema.Schema.Type<typeof CarrierEntrySchema>

export const TravelClassSchema = Schema.Literals([
  'ECONOMY',
  'PREMIUM_ECONOMY',
  'BUSINESS',
  'FIRST',
]).annotate({
  description:
    'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
  jsonSchemaExamples: ['PREMIUM_ECONOMY'],
})

export type TravelClass = Schema.Schema.Type<typeof TravelClassSchema>

export const Co2EmissionSchema = Schema.Struct({
  cabin: Schema.optionalKey(TravelClassSchema),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Weight of Co2 emitted for the concerned segment',
      jsonSchemaExamples: [90],
    }),
  ),
  weightUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code to qualify unit as pounds or kilos',
      jsonSchemaExamples: ['KG'],
    }),
  ),
})

export type Co2Emission = Schema.Schema.Type<typeof Co2EmissionSchema>

export const CollectionMetaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  oneWayCombinations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        flightOfferIds: Schema.optionalKey(Schema.Array(Schema.String)),
        originDestinationId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type CollectionMeta = Schema.Schema.Type<typeof CollectionMetaSchema>

export const CollectionMetaLinkSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
      last: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
      up: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: ['https://test.api.amadeus.com/v1/area/resources?...'],
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ self: 'https://test.api.amadeus.com/v1/area/resources?param=value' }],
    }),
  ),
})

export type CollectionMetaLink = Schema.Schema.Type<typeof CollectionMetaLinkSchema>

export const CoverageSchema = Schema.Literals([
  'MOST_SEGMENTS',
  'AT_LEAST_ONE_SEGMENT',
  'ALL_SEGMENTS',
]).annotate({
  description: 'part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)',
  jsonSchemaExamples: ['MOST_SEGMENTS'],
})

export type Coverage = Schema.Schema.Type<typeof CoverageSchema>

export const CurrencyEntrySchema = Schema.StructWithRest(
  Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['Euro'] }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })))(value),
    ),
  ),
)

export type CurrencyEntry = Schema.Schema.Type<typeof CurrencyEntrySchema>

export const DateTimeRangeSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
    jsonSchemaExamples: ['2018-09-22'],
  }),
  dateWindow: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[MPI][1-3]D/)).annotate({
      description:
        'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      jsonSchemaExamples: ['I3D'],
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Local time. hh:mm:ss format, e.g 10:30:00',
      jsonSchemaExamples: ['10:30:00'],
    }),
  ),
  timeWindow: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([1-9]|10|11|12)H/)).annotate({
      description:
        '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      jsonSchemaExamples: ['2H'],
    }),
  ),
})

export type DateTimeRange = Schema.Schema.Type<typeof DateTimeRangeSchema>

export const LocationValueSchema = Schema.Struct({
  cityCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City code associated to the airport',
      jsonSchemaExamples: ['PAR'],
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code of the airport',
      jsonSchemaExamples: ['FR'],
    }),
  ),
})

export type LocationValue = Schema.Schema.Type<typeof LocationValueSchema>

export const LocationEntrySchema = Schema.StructWithRest(Schema.Struct({ key: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) || Schema.is(Schema.toEncoded(LocationValueSchema))(value),
    ),
  ),
)

export type LocationEntry = Schema.Schema.Type<typeof LocationEntrySchema>

export const DictionariesSchema = Schema.Struct({
  aircraft: Schema.optionalKey(AircraftEntrySchema),
  carriers: Schema.optionalKey(CarrierEntrySchema),
  currencies: Schema.optionalKey(CurrencyEntrySchema),
  locations: Schema.optionalKey(LocationEntrySchema),
})

export type Dictionaries = Schema.Schema.Type<typeof DictionariesSchema>

export const IssueSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'an application-specific error code' }),
  ),
  detail: Schema.optionalKey(Schema.String.annotate({ description: 'explanation of the error' })),
  source: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        example: Schema.optionalKey(
          Schema.String.annotate({
            description: 'a string indicating an example of the right value',
          }),
        ),
        parameter: Schema.optionalKey(
          Schema.String.annotate({
            description: 'a string indicating which URI query parameter caused the issue',
          }),
        ),
        pointer: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'a JSON Pointer [RFC6901] to the associated entity in the request document',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => Object.keys(input).length <= 1))
      .annotate({ description: 'an object containing references to the source of the error' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the HTTP status code applicable to this error',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'a short summary of the error' }),
  ),
})

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const Error400Schema = Schema.Struct({ errors: Schema.Array(IssueSchema) }).annotate({
  jsonSchemaExamples: [
    {
      errors: [
        {
          code: 477,
          detail: 'invalid query parameter format',
          source: { example: 'CDG', parameter: 'airport' },
          status: 400,
          title: 'INVALID FORMAT',
        },
      ],
    },
  ],
})

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error500Schema = Schema.Struct({ errors: Schema.Array(IssueSchema) }).annotate({
  jsonSchemaExamples: [
    { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
  ],
})

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const ExtendedPricingOptionsSchema = Schema.Struct({
  includedCheckedBagsOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, returns the flight-offers with included checked bags only',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'fare filter options' })

export type ExtendedPricingOptions = Schema.Schema.Type<typeof ExtendedPricingOptionsSchema>

export const FeeTypeSchema = Schema.Literals(['TICKETING', 'FORM_OF_PAYMENT', 'SUPPLIER']).annotate(
  { description: 'type of fee', jsonSchemaExamples: ['TICKETING'] },
)

export type FeeType = Schema.Schema.Type<typeof FeeTypeSchema>

export const FeeSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['332.70'] })),
  type: Schema.optionalKey(FeeTypeSchema),
}).annotate({ description: 'a fee' })

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const TaxSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['332.70'] })),
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MX'] })),
}).annotate({ description: 'a tax' })

export type Tax = Schema.Schema.Type<typeof TaxSchema>

export const PriceSchema = Schema.Struct({
  base: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amount without taxes', jsonSchemaExamples: ['632.70'] }),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
  fees: Schema.optionalKey(
    Schema.Array(FeeSchema).annotate({ description: 'List of applicable fees' }),
  ),
  refundableTaxes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of taxes which are refundable',
      jsonSchemaExamples: ['200.00'],
    }),
  ),
  taxes: Schema.optionalKey(Schema.Array(TaxSchema)),
  total: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total amount paid by the user',
      jsonSchemaExamples: ['932.70'],
    }),
  ),
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const ExtendedPriceSchema = (() => {
  const M0 = Schema.Struct({
    additionalServices: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['332.70'] })),
          type: Schema.optionalKey(AdditionalServiceTypeSchema),
        }),
      ),
    ),
    billingCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Currency of the payment. It may be different than the requested currency',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    grandTotal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total amount paid by the user (including fees and selected additional services).',
        jsonSchemaExamples: ['987.00'],
      }),
    ),
    margin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
        jsonSchemaExamples: ['1.00'],
      }),
    ),
  })
  const M1 = PriceSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'price information' })

export type ExtendedPrice = Schema.Schema.Type<typeof ExtendedPriceSchema>

export const OriginalFlightEndPointSchema = Schema.Struct({
  iataCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
      jsonSchemaExamples: ['JFK'],
    }),
  ),
  terminal: Schema.optionalKey(
    Schema.String.annotate({ description: 'terminal name / number', jsonSchemaExamples: ['T2'] }),
  ),
}).annotate({ description: 'departure or arrival information' })

export type OriginalFlightEndPoint = Schema.Schema.Type<typeof OriginalFlightEndPointSchema>

export const FlightEndPointSchema = (() => {
  const M0 = OriginalFlightEndPointSchema
  const M1 = Schema.Struct({
    at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        jsonSchemaExamples: ['2017-10-23T20:00:00'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'departure or arrival information' })

export type FlightEndPoint = Schema.Schema.Type<typeof FlightEndPointSchema>

export const OperatingFlightSchema = Schema.Struct({
  carrierCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'providing the airline / carrier code', jsonSchemaExamples: ['DL'] }),
  ),
}).annotate({ description: 'information about the operating flight' })

export type OperatingFlight = Schema.Schema.Type<typeof OperatingFlightSchema>

export const OriginalFlightStopSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
      jsonSchemaExamples: ['PT2H10M'],
    }),
  ),
  iataCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
      jsonSchemaExamples: ['JFK'],
    }),
  ),
}).annotate({ description: 'details of stops for direct or change of gauge flights' })

export type OriginalFlightStop = Schema.Schema.Type<typeof OriginalFlightStopSchema>

export const FlightStopSchema = (() => {
  const M0 = OriginalFlightStopSchema
  const M1 = Schema.Struct({
    arrivalAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        jsonSchemaExamples: ['2017-10-23T20:00:00'],
      }),
    ),
    departureAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        jsonSchemaExamples: ['2017-10-23T20:00:00'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'details of stops for direct or change of gauge flights' })

export type FlightStop = Schema.Schema.Type<typeof FlightStopSchema>

export const FlightSegmentSchema = Schema.Struct({
  aircraft: Schema.optionalKey(AircraftEquipmentSchema),
  arrival: Schema.optionalKey(FlightEndPointSchema),
  carrierCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'providing the airline / carrier code', jsonSchemaExamples: ['DL'] }),
  ),
  departure: Schema.optionalKey(FlightEndPointSchema),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
      jsonSchemaExamples: ['PT2H10M'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description: 'the flight number as assigned by the carrier',
      jsonSchemaExamples: ['212'],
    }),
  ),
  operating: Schema.optionalKey(OperatingFlightSchema),
  stops: Schema.optionalKey(
    Schema.Array(FlightStopSchema).annotate({
      description:
        'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
    }),
  ),
}).annotate({
  description:
    'defining a flight segment; including both operating and marketing details when applicable',
})

export type FlightSegment = Schema.Schema.Type<typeof FlightSegmentSchema>

export const SegmentSchema = (() => {
  const M0 = Schema.Struct({
    blacklistedInEU: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
        jsonSchemaExamples: [false],
      }),
    ),
    co2Emissions: Schema.optionalKey(
      Schema.Array(Co2EmissionSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Co2 informations' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the segment', jsonSchemaExamples: [1] }),
    ),
    numberOfStops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of stops',
        jsonSchemaExamples: [0],
      }),
    ),
  })
  const M1 = FlightSegmentSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const PricingOptionsFareTypeSchema = Schema.Array(
  Schema.Literals(['PUBLISHED', 'NEGOTIATED', 'CORPORATE']),
).annotate({ description: 'type of fare of the flight-offer', jsonSchemaExamples: [['PUBLISHED']] })

export type PricingOptionsFareType = Schema.Schema.Type<typeof PricingOptionsFareTypeSchema>

export const FlightOfferSourceSchema = Schema.Literal('GDS').annotate({
  description: 'source of the flight offer',
  jsonSchemaExamples: ['GDS'],
})

export type FlightOfferSource = Schema.Schema.Type<typeof FlightOfferSourceSchema>

export const ServiceNameSchema = Schema.Literals(['PRIORITY_BOARDING', 'AIRPORT_CHECKIN']).annotate(
  { description: 'type of service', jsonSchemaExamples: ['PRIORITY_BOARDING'] },
)

export type ServiceName = Schema.Schema.Type<typeof ServiceNameSchema>

export const SliceDiceIndicatorSchema = Schema.Literals([
  'LOCAL_AVAILABILITY',
  'SUB_OD_AVAILABILITY_1',
  'SUB_OD_AVAILABILITY_2',
]).annotate({
  description:
    'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
})

export type SliceDiceIndicator = Schema.Schema.Type<typeof SliceDiceIndicatorSchema>

export const TravelerPricingFareOptionSchema = Schema.Literals([
  'STANDARD',
  'INCLUSIVE_TOUR',
  'SPANISH_MELILLA_RESIDENT',
  'SPANISH_CEUTA_RESIDENT',
  'SPANISH_CANARY_RESIDENT',
  'SPANISH_BALEARIC_RESIDENT',
  'AIR_FRANCE_METROPOLITAN_DISCOUNT_PASS',
  'AIR_FRANCE_DOM_DISCOUNT_PASS',
  'AIR_FRANCE_COMBINED_DISCOUNT_PASS',
  'AIR_FRANCE_FAMILY',
  'ADULT_WITH_COMPANION',
  'COMPANION',
]).annotate({
  description:
    'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
  jsonSchemaExamples: ['STANDARD'],
})

export type TravelerPricingFareOption = Schema.Schema.Type<typeof TravelerPricingFareOptionSchema>

export const TravelerTypeSchema = Schema.Literals([
  'ADULT',
  'CHILD',
  'SENIOR',
  'YOUNG',
  'HELD_INFANT',
  'SEATED_INFANT',
  'STUDENT',
]).annotate({
  description:
    'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
  jsonSchemaExamples: ['ADULT'],
})

export type TravelerType = Schema.Schema.Type<typeof TravelerTypeSchema>

export const FlightOfferSchema = Schema.Struct({
  disablePricing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
      jsonSchemaExamples: [false],
    }),
  ),
  id: Schema.String.annotate({ description: 'Id of the flight offer', jsonSchemaExamples: ['1'] }),
  instantTicketingRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, inform that a ticketing will be required at booking step.',
      jsonSchemaExamples: [false],
    }),
  ),
  itineraries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
            jsonSchemaExamples: ['PT2H10M'],
          }),
        ),
        segments: Schema.Array(SegmentSchema).check(Schema.isMinLength(1), Schema.isMaxLength(9)),
      }),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(250)),
  ),
  lastTicketingDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
      jsonSchemaExamples: ['2018-06-19T00:00:00.000Z'],
    }),
  ),
  nonHomogeneous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
      jsonSchemaExamples: [false],
    }),
  ),
  numberOfBookableSeats: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9)).annotate({
      description: 'Number of seats bookable in a single request. Can not be higher than 9.',
      jsonSchemaExamples: [9],
    }),
  ),
  oneWay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
      jsonSchemaExamples: [false],
    }),
  ),
  paymentCardRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, a payment card is mandatory to book this flight offer',
      jsonSchemaExamples: [false],
    }),
  ),
  price: Schema.optionalKey(ExtendedPriceSchema),
  pricingOptions: Schema.optionalKey(
    Schema.Struct({
      fareType: Schema.optionalKey(PricingOptionsFareTypeSchema),
      includedCheckedBagsOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, returns the flight-offers with included checked bags only',
          jsonSchemaExamples: [true],
        }),
      ),
      noPenaltyFare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, returns the flight-offers with no penalty fares only',
          jsonSchemaExamples: [true],
        }),
      ),
      noRestrictionFare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, returns the flight-offers with no restriction fares only',
          jsonSchemaExamples: [true],
        }),
      ),
      refundableFare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, returns the flight-offers with refundable fares only',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  source: Schema.optionalKey(FlightOfferSourceSchema),
  travelerPricings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        associatedAdultId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
          }),
        ),
        fareDetailsBySegment: Schema.Array(
          Schema.Struct({
            additionalServices: Schema.optionalKey(
              Schema.Struct({
                chargeableCheckedBags: Schema.optionalKey(BaggageAllowanceSchema),
                chargeableSeatNumber: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/[1-9][0-9]{0,2}[A-Z]?/)).annotate({
                    description: 'seat number',
                    jsonSchemaExamples: ['33D'],
                  }),
                ),
                otherServices: Schema.optionalKey(
                  Schema.Array(ServiceNameSchema).annotate({
                    description: 'Other services to add',
                    jsonSchemaExamples: [['PRIORITY_BOARDING']],
                  }),
                ),
              }),
            ),
            allotmentDetails: Schema.optionalKey(
              Schema.Struct({
                tourName: Schema.optionalKey(Schema.String),
                tourReference: Schema.optionalKey(Schema.String),
              }),
            ),
            brandedFare: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
                jsonSchemaExamples: ['LIGHTONE'],
              }),
            ),
            cabin: Schema.optionalKey(TravelClassSchema),
            class: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[A-Z]{1}/)).annotate({
                description:
                  'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                jsonSchemaExamples: ['A'],
              }),
            ),
            fareBasis: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/[[A-Z0-9]{1,18}/)).annotate({
                description:
                  'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                jsonSchemaExamples: ['ANNNNF4K'],
              }),
            ),
            includedCheckedBags: Schema.optionalKey(BaggageAllowanceSchema),
            isAllotment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if the corresponding booking class is in an allotment',
                jsonSchemaExamples: [true],
              }),
            ),
            segmentId: Schema.String.annotate({
              description: 'Id of the segment',
              jsonSchemaExamples: ['1'],
            }),
            sliceDiceIndicator: Schema.optionalKey(SliceDiceIndicatorSchema),
          }).annotate({ description: 'Fare details of the segment' }),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(18)),
        fareOption: TravelerPricingFareOptionSchema,
        price: Schema.optionalKey(PriceSchema),
        travelerId: Schema.String.annotate({
          description: 'Id of the traveler',
          jsonSchemaExamples: ['1'],
        }),
        travelerType: TravelerTypeSchema,
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(18))
      .annotate({ description: 'Fare information for each traveler/segment' }),
  ),
  type: Schema.String.annotate({
    description: 'the resource name',
    jsonSchemaExamples: ['flight-offer'],
  }),
  validatingAirlineCodes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(9))
      .annotate({
        description: 'This option ensures that the system will only consider these airlines.',
        jsonSchemaExamples: [['AF']],
      }),
  ),
})

export type FlightOffer = Schema.Schema.Type<typeof FlightOfferSchema>

export const OriginDestinationSchema = Schema.Struct({
  alternativeDestinationsCodes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(2))
      .annotate({
        description:
          'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      }),
  ),
  alternativeOriginsCodes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(2))
      .annotate({
        description:
          'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
        jsonSchemaExamples: [['LON', 'MUC']],
      }),
  ),
  arrivalDateTimeRange: Schema.optionalKey(DateTimeRangeSchema),
  departureDateTimeRange: Schema.optionalKey(DateTimeRangeSchema),
  destinationLocationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      jsonSchemaExamples: ['NYC'],
    }),
  ),
  destinationRadius: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      jsonSchemaExamples: [200],
    }),
  ),
  excludedConnectionPoints: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(3))
      .annotate({
        description:
          'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
        jsonSchemaExamples: [['MRS']],
      }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
  includedConnectionPoints: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(2))
      .annotate({
        description:
          'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
        jsonSchemaExamples: [['MRS']],
      }),
  ),
  originLocationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      jsonSchemaExamples: ['PAR'],
    }),
  ),
  originRadius: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      jsonSchemaExamples: [200],
    }),
  ),
})

export type OriginDestination = Schema.Schema.Type<typeof OriginDestinationSchema>

export const SearchCriteriaSchema = Schema.Struct({
  addOneWayOffers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This option allows activate the one-way combinable feature',
      jsonSchemaExamples: [true],
    }),
  ),
  additionalInformation: Schema.optionalKey(
    Schema.Struct({
      brandedFares: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, returns the fare family name for each flight-offer which supports fare family',
          jsonSchemaExamples: [true],
        }),
      ),
      chargeableCheckedBags: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  allowAlternativeFareOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
      jsonSchemaExamples: [true],
    }),
  ),
  excludeAllotments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
      jsonSchemaExamples: [false],
    }),
  ),
  flightFilters: Schema.optionalKey(
    Schema.Struct({
      busSegmentAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'This flag enable/disable filtering of bus segment',
          jsonSchemaExamples: [true],
        }),
      ),
      cabinRestrictions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            cabin: Schema.optionalKey(TravelClassSchema),
            coverage: Schema.optionalKey(CoverageSchema),
            originDestinationIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'The list of originDestination identifiers for which the cabinRestriction applies',
                jsonSchemaExamples: [[1, 2]],
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(1), Schema.isMaxLength(6))
          .annotate({ description: 'Restriction towards cabins.' }),
      ),
      carrierRestrictions: Schema.optionalKey(
        Schema.Struct({
          blacklistedInEUAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
            }),
          ),
          excludedCarrierCodes: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(99))
              .annotate({
                description:
                  'This option ensures that the system will only consider these airlines.',
              }),
          ),
          includedCarrierCodes: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(99))
              .annotate({
                description:
                  'This option ensures that the system will only consider these airlines.',
              }),
          ),
        }).annotate({ description: 'Restriction towards carriers.' }),
      ),
      connectionRestriction: Schema.optionalKey(
        Schema.Struct({
          airportChangeAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow to change airport during connection',
              jsonSchemaExamples: [false],
            }),
          ),
          maxNumberOfConnections: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
              jsonSchemaExamples: [2],
            }),
          ),
          technicalStopsAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This option allows the single segment to have one or more intermediate stops (technical stops).',
              jsonSchemaExamples: [true],
            }),
          ),
        }).annotate({ description: 'Restriction towards number of connections.' }),
      ),
      crossBorderAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
          jsonSchemaExamples: [false],
        }),
      ),
      maxFlightTime: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
          jsonSchemaExamples: [200],
        }),
      ),
      moreOvernightsAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
          jsonSchemaExamples: [false],
        }),
      ),
      railSegmentAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)',
          jsonSchemaExamples: [true],
        }),
      ),
      returnToDepartureAirport: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This option force to retrieve flight-offer with a departure and a return in the same airport',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
  ),
  maxFlightOffers: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(250))).annotate({
    description: 'Maximum number of flight offers returned (Max 250)',
    jsonSchemaExamples: [250],
  }),
  maxPrice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
      jsonSchemaExamples: [100],
    }),
  ),
  oneFlightOfferPerDay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
      jsonSchemaExamples: [true],
    }),
  ),
  pricingOptions: Schema.optionalKey(ExtendedPricingOptionsSchema),
})

export type SearchCriteria = Schema.Schema.Type<typeof SearchCriteriaSchema>

export const TravelerSchema = Schema.Struct({
  associatedAdultId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: [1] }),
  travelerType: TravelerTypeSchema,
})

export type Traveler = Schema.Schema.Type<typeof TravelerSchema>

export const GetFlightOffersQuerySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  originDestinations: Schema.Array(OriginDestinationSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(6))
    .annotate({
      description:
        'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
    }),
  searchCriteria: Schema.optionalKey(SearchCriteriaSchema),
  sources: Schema.Array(FlightOfferSourceSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
    }),
  travelers: Schema.Array(TravelerSchema).check(Schema.isMinLength(1), Schema.isMaxLength(18)),
}).annotate({
  jsonSchemaExamples: [
    {
      currencyCode: 'USD',
      originDestinations: [
        {
          departureDateTimeRange: { date: '2020-08-01', time: '10:00:00' },
          destinationLocationCode: 'MAD',
          id: '1',
          originLocationCode: 'RIO',
        },
        {
          departureDateTimeRange: { date: '2020-08-05', time: '17:00:00' },
          destinationLocationCode: 'RIO',
          id: '2',
          originLocationCode: 'MAD',
        },
      ],
      searchCriteria: {
        flightFilters: {
          cabinRestrictions: [
            { cabin: 'BUSINESS', coverage: 'MOST_SEGMENTS', originDestinationIds: ['1'] },
          ],
          carrierRestrictions: { excludedCarrierCodes: ['AA', 'TP', 'AZ'] },
        },
        maxFlightOffers: 2,
      },
      sources: ['GDS'],
      travelers: [
        { id: '1', travelerType: 'ADULT' },
        { id: '2', travelerType: 'CHILD' },
      ],
    },
  ],
})

export type GetFlightOffersQuery = Schema.Schema.Type<typeof GetFlightOffersQuerySchema>

export const GetOverrideParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('GET')),
)

export const _500Response = {
  content: { 'application/vnd.amadeus+json': { schema: Error500Schema } },
  description: 'Unexpected error',
}
export const _400SearchResponse = {
  content: { 'application/vnd.amadeus+json': { schema: Error400Schema } },
  description:
    'code    | title                                 \n------- | ------------------------------------- \n425     | INVALID DATE\n477     | INVALID FORMAT\n2668    | PARAMETER COMBINATION INVALID/RESTRICTED\n4926    | INVALID DATA RECEIVED\n10661   | MAXIMUM NUMBER OF OCCURRENCES EXCEEDED \n32171   | MANDATORY DATA MISSING\n',
}
export const GETAirOffersReplyResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: Schema.Struct({
        data: Schema.Array(FlightOfferSchema),
        dictionaries: Schema.optionalKey(DictionariesSchema),
        meta: Schema.optionalKey(CollectionMetaLinkSchema),
        warnings: Schema.optionalKey(Schema.Array(IssueSchema)),
      }).annotate({
        jsonSchemaExamples: [
          {
            data: [
              {
                id: '1',
                instantTicketingRequired: false,
                itineraries: [
                  {
                    duration: 'PT32H15M',
                    segments: [
                      {
                        aircraft: { code: '789' },
                        arrival: { at: '2021-02-02T00:30:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-01T19:15:00', iataCode: 'SYD', terminal: '1' },
                        duration: 'PT8H15M',
                        id: '1',
                        number: '13',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-02T23:30:00', iataCode: 'DMK', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-02T22:05:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT2H25M',
                        id: '2',
                        number: '868',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                  {
                    duration: 'PT15H',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-06T02:50:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-05T23:15:00', iataCode: 'DMK', terminal: '1' },
                        duration: 'PT2H35M',
                        id: '5',
                        number: '867',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '789' },
                        arrival: { at: '2021-02-06T18:15:00', iataCode: 'SYD', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-06T06:55:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT8H20M',
                        id: '6',
                        number: '12',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                ],
                lastTicketingDate: '2020-08-04',
                nonHomogeneous: false,
                numberOfBookableSeats: 9,
                oneWay: false,
                price: {
                  base: '334.00',
                  currency: 'EUR',
                  fees: [
                    { amount: '0.00', type: 'SUPPLIER' },
                    { amount: '0.00', type: 'TICKETING' },
                  ],
                  grandTotal: '546.70',
                  total: '546.70',
                },
                pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
                source: 'GDS',
                travelerPricings: [
                  {
                    fareDetailsBySegment: [
                      {
                        cabin: 'ECONOMY',
                        class: 'O',
                        fareBasis: 'O2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '1',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'O',
                        fareBasis: 'O2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '2',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'X',
                        fareBasis: 'X2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '5',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'H',
                        fareBasis: 'H2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '6',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '334.00', currency: 'EUR', total: '546.70' },
                    travelerId: '1',
                    travelerType: 'ADULT',
                  },
                ],
                type: 'flight-offer',
                validatingAirlineCodes: ['HR'],
              },
              {
                id: '2',
                instantTicketingRequired: false,
                itineraries: [
                  {
                    duration: 'PT32H15M',
                    segments: [
                      {
                        aircraft: { code: '789' },
                        arrival: { at: '2021-02-02T00:30:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-01T19:15:00', iataCode: 'SYD', terminal: '1' },
                        duration: 'PT8H15M',
                        id: '1',
                        number: '13',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-02T23:30:00', iataCode: 'DMK', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-02T22:05:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT2H25M',
                        id: '2',
                        number: '868',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                  {
                    duration: 'PT16H35M',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-05T20:00:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-05T16:25:00', iataCode: 'DMK', terminal: '1' },
                        duration: 'PT2H35M',
                        id: '7',
                        number: '869',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-06T13:00:00', iataCode: 'SYD', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-06T02:00:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT8H',
                        id: '8',
                        number: '2',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                ],
                lastTicketingDate: '2020-08-04',
                nonHomogeneous: false,
                numberOfBookableSeats: 9,
                oneWay: false,
                price: {
                  base: '334.00',
                  currency: 'EUR',
                  fees: [
                    { amount: '0.00', type: 'SUPPLIER' },
                    { amount: '0.00', type: 'TICKETING' },
                  ],
                  grandTotal: '546.70',
                  total: '546.70',
                },
                pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
                source: 'GDS',
                travelerPricings: [
                  {
                    fareDetailsBySegment: [
                      {
                        cabin: 'ECONOMY',
                        class: 'O',
                        fareBasis: 'O2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '1',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'O',
                        fareBasis: 'O2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '2',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'X',
                        fareBasis: 'X2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '7',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'H',
                        fareBasis: 'H2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '8',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '334.00', currency: 'EUR', total: '546.70' },
                    travelerId: '1',
                    travelerType: 'ADULT',
                  },
                ],
                type: 'flight-offer',
                validatingAirlineCodes: ['HR'],
              },
              {
                id: '3',
                instantTicketingRequired: false,
                itineraries: [
                  {
                    duration: 'PT13H30M',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-01T19:15:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-01T14:00:00', iataCode: 'SYD', terminal: '1' },
                        duration: 'PT8H15M',
                        id: '3',
                        number: '3',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-01T23:30:00', iataCode: 'DMK', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-01T22:05:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT2H25M',
                        id: '4',
                        number: '868',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                  {
                    duration: 'PT15H',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2021-02-06T02:50:00', iataCode: 'SIN', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-05T23:15:00', iataCode: 'DMK', terminal: '1' },
                        duration: 'PT2H35M',
                        id: '5',
                        number: '867',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                      {
                        aircraft: { code: '789' },
                        arrival: { at: '2021-02-06T18:15:00', iataCode: 'SYD', terminal: '1' },
                        blacklistedInEU: false,
                        carrierCode: 'TR',
                        departure: { at: '2021-02-06T06:55:00', iataCode: 'SIN', terminal: '1' },
                        duration: 'PT8H20M',
                        id: '6',
                        number: '12',
                        numberOfStops: 0,
                        operating: { carrierCode: 'TR' },
                      },
                    ],
                  },
                ],
                lastTicketingDate: '2020-08-04',
                nonHomogeneous: false,
                numberOfBookableSeats: 9,
                oneWay: false,
                price: {
                  base: '340.00',
                  currency: 'EUR',
                  fees: [
                    { amount: '0.00', type: 'SUPPLIER' },
                    { amount: '0.00', type: 'TICKETING' },
                  ],
                  grandTotal: '552.70',
                  total: '552.70',
                },
                pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
                source: 'GDS',
                travelerPricings: [
                  {
                    fareDetailsBySegment: [
                      {
                        cabin: 'ECONOMY',
                        class: 'O',
                        fareBasis: 'O2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '3',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'X',
                        fareBasis: 'X2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '4',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'X',
                        fareBasis: 'X2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '5',
                      },
                      {
                        cabin: 'ECONOMY',
                        class: 'H',
                        fareBasis: 'H2TR24',
                        includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                        segmentId: '6',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '340.00', currency: 'EUR', total: '552.70' },
                    travelerId: '1',
                    travelerType: 'ADULT',
                  },
                ],
                type: 'flight-offer',
                validatingAirlineCodes: ['HR'],
              },
            ],
            dictionaries: {
              aircraft: { '789': 'BOEING 787-9', '77W': 'BOEING 777-300ER' },
              carriers: { TR: 'SCOOT' },
              currencies: { EUR: 'EURO' },
              locations: {
                DMK: { cityCode: 'BKK', countryCode: 'TH' },
                SIN: { cityCode: 'SIN', countryCode: 'SG' },
                SYD: { cityCode: 'SYD', countryCode: 'AU' },
              },
            },
            meta: {
              count: 3,
              links: {
                self: 'https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=SYD&destinationLocationCode=BKK&departureDate=2021-02-01&returnDate=2021-02-05&adults=1&max=3',
              },
            },
          },
        ],
      }),
    },
  },
  description: 'Successful Operation',
}
export const ReturnAirOffersResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: Schema.Struct({
        data: Schema.Array(FlightOfferSchema),
        dictionaries: Schema.optionalKey(DictionariesSchema),
        meta: Schema.optionalKey(CollectionMetaSchema),
        warnings: Schema.optionalKey(Schema.Array(IssueSchema)),
      }).annotate({
        jsonSchemaExamples: [
          {
            data: [
              {
                id: '1',
                instantTicketingRequired: false,
                itineraries: [
                  {
                    duration: 'PT15H55M',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2020-08-02T13:10:00', iataCode: 'LHR', terminal: '5' },
                        blacklistedInEU: false,
                        carrierCode: 'BA',
                        departure: { at: '2020-08-01T21:50:00', iataCode: 'GIG', terminal: '2' },
                        duration: 'PT11H20M',
                        id: '1',
                        number: '248',
                        numberOfStops: 0,
                        operating: { carrierCode: 'BA' },
                      },
                      {
                        aircraft: { code: '321' },
                        arrival: { at: '2020-08-02T18:45:00', iataCode: 'MAD', terminal: '4S' },
                        blacklistedInEU: false,
                        carrierCode: 'BA',
                        departure: { at: '2020-08-02T15:15:00', iataCode: 'LHR', terminal: '5' },
                        duration: 'PT2H30M',
                        id: '2',
                        number: '462',
                        numberOfStops: 0,
                        operating: { carrierCode: 'BA' },
                      },
                    ],
                  },
                  {
                    duration: 'PT13H35M',
                    segments: [
                      {
                        aircraft: { code: '346' },
                        arrival: { at: '2020-08-06T05:40:00', iataCode: 'GRU', terminal: '3' },
                        blacklistedInEU: false,
                        carrierCode: 'IB',
                        departure: { at: '2020-08-05T23:55:00', iataCode: 'MAD', terminal: '4S' },
                        duration: 'PT10H45M',
                        id: '5',
                        number: '6827',
                        numberOfStops: 0,
                        operating: { carrierCode: 'IB' },
                      },
                      {
                        aircraft: { code: '320' },
                        arrival: { at: '2020-08-06T08:30:00', iataCode: 'GIG', terminal: '2' },
                        blacklistedInEU: false,
                        carrierCode: 'LA',
                        departure: { at: '2020-08-06T07:30:00', iataCode: 'GRU', terminal: '2' },
                        duration: 'PT1H',
                        id: '6',
                        number: '4508',
                        numberOfStops: 0,
                      },
                    ],
                  },
                ],
                lastTicketingDate: '2020-01-16',
                nonHomogeneous: false,
                numberOfBookableSeats: 7,
                oneWay: false,
                price: {
                  base: '3661.00',
                  currency: 'USD',
                  fees: [
                    { amount: '0.00', type: 'SUPPLIER' },
                    { amount: '0.00', type: 'TICKETING' },
                  ],
                  grandTotal: '3842.10',
                  total: '3842.10',
                },
                pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: false },
                source: 'GDS',
                travelerPricings: [
                  {
                    fareDetailsBySegment: [
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'R',
                        fareBasis: 'RNNZ60S3',
                        includedCheckedBags: { quantity: 2 },
                        segmentId: '1',
                      },
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'J',
                        fareBasis: 'RNNZ60S3',
                        includedCheckedBags: { quantity: 2 },
                        segmentId: '2',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        includedCheckedBags: { quantity: 1 },
                        segmentId: '5',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        includedCheckedBags: { quantity: 1 },
                        segmentId: '6',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '2088.00', currency: 'USD', total: '2178.55' },
                    travelerId: '1',
                    travelerType: 'ADULT',
                  },
                  {
                    fareDetailsBySegment: [
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'R',
                        fareBasis: 'RNNZ60S3',
                        segmentId: '1',
                      },
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'J',
                        fareBasis: 'RNNZ60S3',
                        segmentId: '2',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        segmentId: '5',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        segmentId: '6',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '1573.00', currency: 'USD', total: '1663.55' },
                    travelerId: '2',
                    travelerType: 'CHILD',
                  },
                ],
                type: 'flight-offer',
                validatingAirlineCodes: ['BA'],
              },
              {
                id: '2',
                instantTicketingRequired: false,
                itineraries: [
                  {
                    duration: 'PT15H55M',
                    segments: [
                      {
                        aircraft: { code: '788' },
                        arrival: { at: '2020-08-02T13:10:00', iataCode: 'LHR', terminal: '5' },
                        blacklistedInEU: false,
                        carrierCode: 'BA',
                        departure: { at: '2020-08-01T21:50:00', iataCode: 'GIG', terminal: '2' },
                        duration: 'PT11H20M',
                        id: '1',
                        number: '248',
                        numberOfStops: 0,
                        operating: { carrierCode: 'BA' },
                      },
                      {
                        aircraft: { code: '321' },
                        arrival: { at: '2020-08-02T18:45:00', iataCode: 'MAD', terminal: '4S' },
                        blacklistedInEU: false,
                        carrierCode: 'BA',
                        departure: { at: '2020-08-02T15:15:00', iataCode: 'LHR', terminal: '5' },
                        duration: 'PT2H30M',
                        id: '2',
                        number: '462',
                        numberOfStops: 0,
                        operating: { carrierCode: 'BA' },
                      },
                    ],
                  },
                  {
                    duration: 'PT19H5M',
                    segments: [
                      {
                        aircraft: { code: '346' },
                        arrival: { at: '2020-08-06T05:40:00', iataCode: 'GRU', terminal: '3' },
                        blacklistedInEU: false,
                        carrierCode: 'IB',
                        departure: { at: '2020-08-05T23:55:00', iataCode: 'MAD', terminal: '4S' },
                        duration: 'PT10H45M',
                        id: '3',
                        number: '6827',
                        numberOfStops: 0,
                        operating: { carrierCode: 'IB' },
                      },
                      {
                        aircraft: { code: '321' },
                        arrival: { at: '2020-08-06T14:00:00', iataCode: 'GIG', terminal: '2' },
                        blacklistedInEU: false,
                        carrierCode: 'LA',
                        departure: { at: '2020-08-06T13:00:00', iataCode: 'GRU', terminal: '2' },
                        duration: 'PT1H',
                        id: '4',
                        number: '4537',
                        numberOfStops: 0,
                      },
                    ],
                  },
                ],
                lastTicketingDate: '2020-01-16',
                nonHomogeneous: false,
                numberOfBookableSeats: 7,
                oneWay: false,
                price: {
                  base: '3661.00',
                  currency: 'USD',
                  fees: [
                    { amount: '0.00', type: 'SUPPLIER' },
                    { amount: '0.00', type: 'TICKETING' },
                  ],
                  grandTotal: '3842.10',
                  total: '3842.10',
                },
                pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: false },
                source: 'GDS',
                travelerPricings: [
                  {
                    fareDetailsBySegment: [
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'R',
                        fareBasis: 'RNNZ60S3',
                        includedCheckedBags: { quantity: 2 },
                        segmentId: '1',
                      },
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'J',
                        fareBasis: 'RNNZ60S3',
                        includedCheckedBags: { quantity: 2 },
                        segmentId: '2',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        includedCheckedBags: { quantity: 1 },
                        segmentId: '3',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        includedCheckedBags: { quantity: 1 },
                        segmentId: '4',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '2088.00', currency: 'USD', total: '2178.55' },
                    travelerId: '1',
                    travelerType: 'ADULT',
                  },
                  {
                    fareDetailsBySegment: [
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'R',
                        fareBasis: 'RNNZ60S3',
                        segmentId: '1',
                      },
                      {
                        brandedFare: 'BUSINESS',
                        cabin: 'BUSINESS',
                        class: 'J',
                        fareBasis: 'RNNZ60S3',
                        segmentId: '2',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        segmentId: '3',
                      },
                      {
                        brandedFare: 'BAGSEAT',
                        cabin: 'ECONOMY',
                        class: 'V',
                        fareBasis: 'VDH0NNM3',
                        segmentId: '4',
                      },
                    ],
                    fareOption: 'STANDARD',
                    price: { base: '1573.00', currency: 'USD', total: '1663.55' },
                    travelerId: '2',
                    travelerType: 'CHILD',
                  },
                ],
                type: 'flight-offer',
                validatingAirlineCodes: ['BA'],
              },
            ],
            dictionaries: {
              aircraft: {
                '320': 'AIRBUS INDUSTRIE A320-100/200',
                '321': 'AIRBUS INDUSTRIE A321',
                '346': 'AIRBUS INDUSTRIE A340-600',
                '788': 'BOEING 787-8',
              },
              carriers: { BA: 'BRITISH AIRWAYS', IB: 'IBERIA', LA: 'LATAM AIRLINES GROUP' },
              currencies: { USD: 'US DOLLAR' },
              locations: {
                GIG: { cityCode: 'RIO', countryCode: 'BR' },
                GRU: { cityCode: 'SAO', countryCode: 'BR' },
                LHR: { cityCode: 'LON', countryCode: 'GB' },
                MAD: { cityCode: 'MAD', countryCode: 'ES' },
              },
            },
            meta: { count: 2 },
          },
        ],
      }),
    },
  },
  description: 'Successful Operation',
}

export const getShoppingFlightOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      originLocationCode: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)),
      destinationLocationCode: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)),
      departureDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      returnDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      adults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      children: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(9)),
      ),
      infants: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(9)),
      ),
      travelClass: Schema.optionalKey(
        Schema.Literals(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']),
      ),
      includedAirlineCodes: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[0-9A-Z]{2}/)),
      ),
      excludedAirlineCodes: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[0-9A-Z]{2}/)),
      ),
      nonStop: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      currencyCode: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{3}/))),
      maxPrice: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(FlightOfferSchema),
      dictionaries: Schema.optionalKey(DictionariesSchema),
      meta: Schema.optionalKey(CollectionMetaLinkSchema),
      warnings: Schema.optionalKey(Schema.Array(IssueSchema)),
    }).annotate({
      jsonSchemaExamples: [
        {
          data: [
            {
              id: '1',
              instantTicketingRequired: false,
              itineraries: [
                {
                  duration: 'PT32H15M',
                  segments: [
                    {
                      aircraft: { code: '789' },
                      arrival: { at: '2021-02-02T00:30:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-01T19:15:00', iataCode: 'SYD', terminal: '1' },
                      duration: 'PT8H15M',
                      id: '1',
                      number: '13',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-02T23:30:00', iataCode: 'DMK', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-02T22:05:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT2H25M',
                      id: '2',
                      number: '868',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
                {
                  duration: 'PT15H',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-06T02:50:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-05T23:15:00', iataCode: 'DMK', terminal: '1' },
                      duration: 'PT2H35M',
                      id: '5',
                      number: '867',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '789' },
                      arrival: { at: '2021-02-06T18:15:00', iataCode: 'SYD', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-06T06:55:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT8H20M',
                      id: '6',
                      number: '12',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
              ],
              lastTicketingDate: '2020-08-04',
              nonHomogeneous: false,
              numberOfBookableSeats: 9,
              oneWay: false,
              price: {
                base: '334.00',
                currency: 'EUR',
                fees: [
                  { amount: '0.00', type: 'SUPPLIER' },
                  { amount: '0.00', type: 'TICKETING' },
                ],
                grandTotal: '546.70',
                total: '546.70',
              },
              pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
              source: 'GDS',
              travelerPricings: [
                {
                  fareDetailsBySegment: [
                    {
                      cabin: 'ECONOMY',
                      class: 'O',
                      fareBasis: 'O2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '1',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'O',
                      fareBasis: 'O2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '2',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'X',
                      fareBasis: 'X2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '5',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'H',
                      fareBasis: 'H2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '6',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '334.00', currency: 'EUR', total: '546.70' },
                  travelerId: '1',
                  travelerType: 'ADULT',
                },
              ],
              type: 'flight-offer',
              validatingAirlineCodes: ['HR'],
            },
            {
              id: '2',
              instantTicketingRequired: false,
              itineraries: [
                {
                  duration: 'PT32H15M',
                  segments: [
                    {
                      aircraft: { code: '789' },
                      arrival: { at: '2021-02-02T00:30:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-01T19:15:00', iataCode: 'SYD', terminal: '1' },
                      duration: 'PT8H15M',
                      id: '1',
                      number: '13',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-02T23:30:00', iataCode: 'DMK', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-02T22:05:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT2H25M',
                      id: '2',
                      number: '868',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
                {
                  duration: 'PT16H35M',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-05T20:00:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-05T16:25:00', iataCode: 'DMK', terminal: '1' },
                      duration: 'PT2H35M',
                      id: '7',
                      number: '869',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-06T13:00:00', iataCode: 'SYD', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-06T02:00:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT8H',
                      id: '8',
                      number: '2',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
              ],
              lastTicketingDate: '2020-08-04',
              nonHomogeneous: false,
              numberOfBookableSeats: 9,
              oneWay: false,
              price: {
                base: '334.00',
                currency: 'EUR',
                fees: [
                  { amount: '0.00', type: 'SUPPLIER' },
                  { amount: '0.00', type: 'TICKETING' },
                ],
                grandTotal: '546.70',
                total: '546.70',
              },
              pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
              source: 'GDS',
              travelerPricings: [
                {
                  fareDetailsBySegment: [
                    {
                      cabin: 'ECONOMY',
                      class: 'O',
                      fareBasis: 'O2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '1',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'O',
                      fareBasis: 'O2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '2',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'X',
                      fareBasis: 'X2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '7',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'H',
                      fareBasis: 'H2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '8',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '334.00', currency: 'EUR', total: '546.70' },
                  travelerId: '1',
                  travelerType: 'ADULT',
                },
              ],
              type: 'flight-offer',
              validatingAirlineCodes: ['HR'],
            },
            {
              id: '3',
              instantTicketingRequired: false,
              itineraries: [
                {
                  duration: 'PT13H30M',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-01T19:15:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-01T14:00:00', iataCode: 'SYD', terminal: '1' },
                      duration: 'PT8H15M',
                      id: '3',
                      number: '3',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-01T23:30:00', iataCode: 'DMK', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-01T22:05:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT2H25M',
                      id: '4',
                      number: '868',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
                {
                  duration: 'PT15H',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2021-02-06T02:50:00', iataCode: 'SIN', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-05T23:15:00', iataCode: 'DMK', terminal: '1' },
                      duration: 'PT2H35M',
                      id: '5',
                      number: '867',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                    {
                      aircraft: { code: '789' },
                      arrival: { at: '2021-02-06T18:15:00', iataCode: 'SYD', terminal: '1' },
                      blacklistedInEU: false,
                      carrierCode: 'TR',
                      departure: { at: '2021-02-06T06:55:00', iataCode: 'SIN', terminal: '1' },
                      duration: 'PT8H20M',
                      id: '6',
                      number: '12',
                      numberOfStops: 0,
                      operating: { carrierCode: 'TR' },
                    },
                  ],
                },
              ],
              lastTicketingDate: '2020-08-04',
              nonHomogeneous: false,
              numberOfBookableSeats: 9,
              oneWay: false,
              price: {
                base: '340.00',
                currency: 'EUR',
                fees: [
                  { amount: '0.00', type: 'SUPPLIER' },
                  { amount: '0.00', type: 'TICKETING' },
                ],
                grandTotal: '552.70',
                total: '552.70',
              },
              pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: true },
              source: 'GDS',
              travelerPricings: [
                {
                  fareDetailsBySegment: [
                    {
                      cabin: 'ECONOMY',
                      class: 'O',
                      fareBasis: 'O2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '3',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'X',
                      fareBasis: 'X2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '4',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'X',
                      fareBasis: 'X2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '5',
                    },
                    {
                      cabin: 'ECONOMY',
                      class: 'H',
                      fareBasis: 'H2TR24',
                      includedCheckedBags: { weight: 20, weightUnit: 'KG' },
                      segmentId: '6',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '340.00', currency: 'EUR', total: '552.70' },
                  travelerId: '1',
                  travelerType: 'ADULT',
                },
              ],
              type: 'flight-offer',
              validatingAirlineCodes: ['HR'],
            },
          ],
          dictionaries: {
            aircraft: { '789': 'BOEING 787-9', '77W': 'BOEING 777-300ER' },
            carriers: { TR: 'SCOOT' },
            currencies: { EUR: 'EURO' },
            locations: {
              DMK: { cityCode: 'BKK', countryCode: 'TH' },
              SIN: { cityCode: 'SIN', countryCode: 'SG' },
              SYD: { cityCode: 'SYD', countryCode: 'AU' },
            },
          },
          meta: {
            count: 3,
            links: {
              self: 'https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=SYD&destinationLocationCode=BKK&departureDate=2021-02-01&returnDate=2021-02-05&adults=1&max=3',
            },
          },
        },
      ],
    }),
  ),
})

export const postShoppingFlightOffersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-http-method-override': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('GET')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetFlightOffersQuerySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(FlightOfferSchema),
      dictionaries: Schema.optionalKey(DictionariesSchema),
      meta: Schema.optionalKey(CollectionMetaSchema),
      warnings: Schema.optionalKey(Schema.Array(IssueSchema)),
    }).annotate({
      jsonSchemaExamples: [
        {
          data: [
            {
              id: '1',
              instantTicketingRequired: false,
              itineraries: [
                {
                  duration: 'PT15H55M',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2020-08-02T13:10:00', iataCode: 'LHR', terminal: '5' },
                      blacklistedInEU: false,
                      carrierCode: 'BA',
                      departure: { at: '2020-08-01T21:50:00', iataCode: 'GIG', terminal: '2' },
                      duration: 'PT11H20M',
                      id: '1',
                      number: '248',
                      numberOfStops: 0,
                      operating: { carrierCode: 'BA' },
                    },
                    {
                      aircraft: { code: '321' },
                      arrival: { at: '2020-08-02T18:45:00', iataCode: 'MAD', terminal: '4S' },
                      blacklistedInEU: false,
                      carrierCode: 'BA',
                      departure: { at: '2020-08-02T15:15:00', iataCode: 'LHR', terminal: '5' },
                      duration: 'PT2H30M',
                      id: '2',
                      number: '462',
                      numberOfStops: 0,
                      operating: { carrierCode: 'BA' },
                    },
                  ],
                },
                {
                  duration: 'PT13H35M',
                  segments: [
                    {
                      aircraft: { code: '346' },
                      arrival: { at: '2020-08-06T05:40:00', iataCode: 'GRU', terminal: '3' },
                      blacklistedInEU: false,
                      carrierCode: 'IB',
                      departure: { at: '2020-08-05T23:55:00', iataCode: 'MAD', terminal: '4S' },
                      duration: 'PT10H45M',
                      id: '5',
                      number: '6827',
                      numberOfStops: 0,
                      operating: { carrierCode: 'IB' },
                    },
                    {
                      aircraft: { code: '320' },
                      arrival: { at: '2020-08-06T08:30:00', iataCode: 'GIG', terminal: '2' },
                      blacklistedInEU: false,
                      carrierCode: 'LA',
                      departure: { at: '2020-08-06T07:30:00', iataCode: 'GRU', terminal: '2' },
                      duration: 'PT1H',
                      id: '6',
                      number: '4508',
                      numberOfStops: 0,
                    },
                  ],
                },
              ],
              lastTicketingDate: '2020-01-16',
              nonHomogeneous: false,
              numberOfBookableSeats: 7,
              oneWay: false,
              price: {
                base: '3661.00',
                currency: 'USD',
                fees: [
                  { amount: '0.00', type: 'SUPPLIER' },
                  { amount: '0.00', type: 'TICKETING' },
                ],
                grandTotal: '3842.10',
                total: '3842.10',
              },
              pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: false },
              source: 'GDS',
              travelerPricings: [
                {
                  fareDetailsBySegment: [
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'R',
                      fareBasis: 'RNNZ60S3',
                      includedCheckedBags: { quantity: 2 },
                      segmentId: '1',
                    },
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'J',
                      fareBasis: 'RNNZ60S3',
                      includedCheckedBags: { quantity: 2 },
                      segmentId: '2',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      includedCheckedBags: { quantity: 1 },
                      segmentId: '5',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      includedCheckedBags: { quantity: 1 },
                      segmentId: '6',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '2088.00', currency: 'USD', total: '2178.55' },
                  travelerId: '1',
                  travelerType: 'ADULT',
                },
                {
                  fareDetailsBySegment: [
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'R',
                      fareBasis: 'RNNZ60S3',
                      segmentId: '1',
                    },
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'J',
                      fareBasis: 'RNNZ60S3',
                      segmentId: '2',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      segmentId: '5',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      segmentId: '6',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '1573.00', currency: 'USD', total: '1663.55' },
                  travelerId: '2',
                  travelerType: 'CHILD',
                },
              ],
              type: 'flight-offer',
              validatingAirlineCodes: ['BA'],
            },
            {
              id: '2',
              instantTicketingRequired: false,
              itineraries: [
                {
                  duration: 'PT15H55M',
                  segments: [
                    {
                      aircraft: { code: '788' },
                      arrival: { at: '2020-08-02T13:10:00', iataCode: 'LHR', terminal: '5' },
                      blacklistedInEU: false,
                      carrierCode: 'BA',
                      departure: { at: '2020-08-01T21:50:00', iataCode: 'GIG', terminal: '2' },
                      duration: 'PT11H20M',
                      id: '1',
                      number: '248',
                      numberOfStops: 0,
                      operating: { carrierCode: 'BA' },
                    },
                    {
                      aircraft: { code: '321' },
                      arrival: { at: '2020-08-02T18:45:00', iataCode: 'MAD', terminal: '4S' },
                      blacklistedInEU: false,
                      carrierCode: 'BA',
                      departure: { at: '2020-08-02T15:15:00', iataCode: 'LHR', terminal: '5' },
                      duration: 'PT2H30M',
                      id: '2',
                      number: '462',
                      numberOfStops: 0,
                      operating: { carrierCode: 'BA' },
                    },
                  ],
                },
                {
                  duration: 'PT19H5M',
                  segments: [
                    {
                      aircraft: { code: '346' },
                      arrival: { at: '2020-08-06T05:40:00', iataCode: 'GRU', terminal: '3' },
                      blacklistedInEU: false,
                      carrierCode: 'IB',
                      departure: { at: '2020-08-05T23:55:00', iataCode: 'MAD', terminal: '4S' },
                      duration: 'PT10H45M',
                      id: '3',
                      number: '6827',
                      numberOfStops: 0,
                      operating: { carrierCode: 'IB' },
                    },
                    {
                      aircraft: { code: '321' },
                      arrival: { at: '2020-08-06T14:00:00', iataCode: 'GIG', terminal: '2' },
                      blacklistedInEU: false,
                      carrierCode: 'LA',
                      departure: { at: '2020-08-06T13:00:00', iataCode: 'GRU', terminal: '2' },
                      duration: 'PT1H',
                      id: '4',
                      number: '4537',
                      numberOfStops: 0,
                    },
                  ],
                },
              ],
              lastTicketingDate: '2020-01-16',
              nonHomogeneous: false,
              numberOfBookableSeats: 7,
              oneWay: false,
              price: {
                base: '3661.00',
                currency: 'USD',
                fees: [
                  { amount: '0.00', type: 'SUPPLIER' },
                  { amount: '0.00', type: 'TICKETING' },
                ],
                grandTotal: '3842.10',
                total: '3842.10',
              },
              pricingOptions: { fareType: ['PUBLISHED'], includedCheckedBagsOnly: false },
              source: 'GDS',
              travelerPricings: [
                {
                  fareDetailsBySegment: [
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'R',
                      fareBasis: 'RNNZ60S3',
                      includedCheckedBags: { quantity: 2 },
                      segmentId: '1',
                    },
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'J',
                      fareBasis: 'RNNZ60S3',
                      includedCheckedBags: { quantity: 2 },
                      segmentId: '2',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      includedCheckedBags: { quantity: 1 },
                      segmentId: '3',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      includedCheckedBags: { quantity: 1 },
                      segmentId: '4',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '2088.00', currency: 'USD', total: '2178.55' },
                  travelerId: '1',
                  travelerType: 'ADULT',
                },
                {
                  fareDetailsBySegment: [
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'R',
                      fareBasis: 'RNNZ60S3',
                      segmentId: '1',
                    },
                    {
                      brandedFare: 'BUSINESS',
                      cabin: 'BUSINESS',
                      class: 'J',
                      fareBasis: 'RNNZ60S3',
                      segmentId: '2',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      segmentId: '3',
                    },
                    {
                      brandedFare: 'BAGSEAT',
                      cabin: 'ECONOMY',
                      class: 'V',
                      fareBasis: 'VDH0NNM3',
                      segmentId: '4',
                    },
                  ],
                  fareOption: 'STANDARD',
                  price: { base: '1573.00', currency: 'USD', total: '1663.55' },
                  travelerId: '2',
                  travelerType: 'CHILD',
                },
              ],
              type: 'flight-offer',
              validatingAirlineCodes: ['BA'],
            },
          ],
          dictionaries: {
            aircraft: {
              '320': 'AIRBUS INDUSTRIE A320-100/200',
              '321': 'AIRBUS INDUSTRIE A321',
              '346': 'AIRBUS INDUSTRIE A340-600',
              '788': 'BOEING 787-8',
            },
            carriers: { BA: 'BRITISH AIRWAYS', IB: 'IBERIA', LA: 'LATAM AIRLINES GROUP' },
            currencies: { USD: 'US DOLLAR' },
            locations: {
              GIG: { cityCode: 'RIO', countryCode: 'BR' },
              GRU: { cityCode: 'SAO', countryCode: 'BR' },
              LHR: { cityCode: 'LON', countryCode: 'GB' },
              MAD: { cityCode: 'MAD', countryCode: 'ES' },
            },
          },
          meta: { count: 2 },
        },
      ],
    }),
  ),
})
