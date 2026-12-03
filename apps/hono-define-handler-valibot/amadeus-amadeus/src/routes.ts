import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdditionalServiceTypeSchema = v.pipe(
  v.picklist(['CHECKED_BAGS', 'MEALS', 'SEATS', 'OTHER_SERVICES']),
  v.description('additional service type'),
  v.metadata({ examples: ['CHECKED_BAGS'] }),
)

export type AdditionalServiceType = v.InferOutput<typeof AdditionalServiceTypeSchema>

export const AircraftEntrySchema = v.pipe(
  v.partial(v.looseObject({ key: v.string() })),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        v.safeParse(v.pipe(v.string(), v.description('the manufacturer/model of aircraft')), value)
          .success,
    ),
  ),
)

export type AircraftEntry = v.InferOutput<typeof AircraftEntrySchema>

export const AircraftEquipmentSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{3}/)),
        v.description(
          'IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n',
        ),
        v.metadata({ examples: ['318'] }),
      ),
    }),
  ),
  v.description('information related to the aircraft'),
)

export type AircraftEquipment = v.InferOutput<typeof AircraftEquipmentSchema>

export const BaggageAllowanceSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of units'),
        v.metadata({ examples: [1] }),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Weight of the baggage allowance'),
        v.metadata({ examples: [20] }),
      ),
      weightUnit: v.pipe(
        v.string(),
        v.description('Code to qualify unit as pounds or kilos'),
        v.metadata({ examples: ['KG'] }),
      ),
    }),
  ),
  v.description('baggageAllowance'),
)

export type BaggageAllowance = v.InferOutput<typeof BaggageAllowanceSchema>

export const CarrierEntrySchema = v.pipe(
  v.partial(v.looseObject({ key: v.string() })),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        v.safeParse(v.pipe(v.string(), v.description('the carrier name')), value).success,
    ),
  ),
)

export type CarrierEntry = v.InferOutput<typeof CarrierEntrySchema>

export const TravelClassSchema = v.pipe(
  v.picklist(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']),
  v.description(
    'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
  ),
  v.metadata({ examples: ['PREMIUM_ECONOMY'] }),
)

export type TravelClass = v.InferOutput<typeof TravelClassSchema>

export const Co2EmissionSchema = v.partial(
  v.object({
    cabin: TravelClassSchema,
    weight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Weight of Co2 emitted for the concerned segment'),
      v.metadata({ examples: [90] }),
    ),
    weightUnit: v.pipe(
      v.string(),
      v.description('Code to qualify unit as pounds or kilos'),
      v.metadata({ examples: ['KG'] }),
    ),
  }),
)

export type Co2Emission = v.InferOutput<typeof Co2EmissionSchema>

export const CollectionMetaSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    oneWayCombinations: v.array(
      v.partial(v.object({ flightOfferIds: v.array(v.string()), originDestinationId: v.string() })),
    ),
  }),
)

export type CollectionMeta = v.InferOutput<typeof CollectionMetaSchema>

export const CollectionMetaLinkSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    links: v.pipe(
      v.partial(
        v.object({
          first: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
          last: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
          previous: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
          self: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
          up: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] }),
          ),
        }),
      ),
      v.metadata({
        examples: [{ self: 'https://test.api.amadeus.com/v1/area/resources?param=value' }],
      }),
    ),
  }),
)

export type CollectionMetaLink = v.InferOutput<typeof CollectionMetaLinkSchema>

export const CoverageSchema = v.pipe(
  v.picklist(['MOST_SEGMENTS', 'AT_LEAST_ONE_SEGMENT', 'ALL_SEGMENTS']),
  v.description(
    'part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)',
  ),
  v.metadata({ examples: ['MOST_SEGMENTS'] }),
)

export type Coverage = v.InferOutput<typeof CoverageSchema>

export const CurrencyEntrySchema = v.pipe(
  v.looseObject({ key: v.pipe(v.string(), v.metadata({ examples: ['Euro'] })) }),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        v.safeParse(v.pipe(v.string(), v.metadata({ examples: ['EUR'] })), value).success,
    ),
  ),
)

export type CurrencyEntry = v.InferOutput<typeof CurrencyEntrySchema>

export const DateTimeRangeSchema = v.object({
  date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description(
      'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
    ),
    v.metadata({ examples: ['2018-09-22'] }),
  ),
  dateWindow: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[MPI][1-3]D/)),
      v.description(
        'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      ),
      v.metadata({ examples: ['I3D'] }),
    ),
  ),
  time: v.optional(
    v.pipe(
      v.string(),
      v.description('Local time. hh:mm:ss format, e.g 10:30:00'),
      v.metadata({ examples: ['10:30:00'] }),
    ),
  ),
  timeWindow: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^([1-9]|10|11|12)H/)),
      v.description(
        '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      ),
      v.metadata({ examples: ['2H'] }),
    ),
  ),
})

export type DateTimeRange = v.InferOutput<typeof DateTimeRangeSchema>

export const LocationValueSchema = v.partial(
  v.object({
    cityCode: v.pipe(
      v.string(),
      v.description('City code associated to the airport'),
      v.metadata({ examples: ['PAR'] }),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description('Country code of the airport'),
      v.metadata({ examples: ['FR'] }),
    ),
  }),
)

export type LocationValue = v.InferOutput<typeof LocationValueSchema>

export const LocationEntrySchema = v.pipe(
  v.looseObject({ key: v.string() }),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) => ['key'].includes(key) || v.safeParse(LocationValueSchema, value).success,
    ),
  ),
)

export type LocationEntry = v.InferOutput<typeof LocationEntrySchema>

export const DictionariesSchema = v.partial(
  v.object({
    aircraft: AircraftEntrySchema,
    carriers: CarrierEntrySchema,
    currencies: CurrencyEntrySchema,
    locations: LocationEntrySchema,
  }),
)

export type Dictionaries = v.InferOutput<typeof DictionariesSchema>

export const IssueSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('an application-specific error code'),
    ),
    detail: v.pipe(v.string(), v.description('explanation of the error')),
    source: v.pipe(
      v.pipe(
        v.partial(
          v.looseObject({
            example: v.pipe(
              v.string(),
              v.description('a string indicating an example of the right value'),
            ),
            parameter: v.pipe(
              v.string(),
              v.description('a string indicating which URI query parameter caused the issue'),
            ),
            pointer: v.pipe(
              v.string(),
              v.description(
                'a JSON Pointer [RFC6901] to the associated entity in the request document',
              ),
            ),
          }),
        ),
        v.check((input) => Object.keys(input).length <= 1),
      ),
      v.description('an object containing references to the source of the error'),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the HTTP status code applicable to this error'),
    ),
    title: v.pipe(v.string(), v.description('a short summary of the error')),
  }),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const Error400Schema = v.pipe(
  v.object({ errors: v.array(IssueSchema) }),
  v.metadata({
    examples: [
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
  }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error500Schema = v.pipe(
  v.object({ errors: v.array(IssueSchema) }),
  v.metadata({
    examples: [{ errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] }],
  }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const ExtendedPricingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      includedCheckedBagsOnly: v.pipe(
        v.boolean(),
        v.description('If true, returns the flight-offers with included checked bags only'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('fare filter options'),
)

export type ExtendedPricingOptions = v.InferOutput<typeof ExtendedPricingOptionsSchema>

export const FeeTypeSchema = v.pipe(
  v.picklist(['TICKETING', 'FORM_OF_PAYMENT', 'SUPPLIER']),
  v.description('type of fee'),
  v.metadata({ examples: ['TICKETING'] }),
)

export type FeeType = v.InferOutput<typeof FeeTypeSchema>

export const FeeSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.string(), v.metadata({ examples: ['332.70'] })),
      type: FeeTypeSchema,
    }),
  ),
  v.description('a fee'),
)

export type Fee = v.InferOutput<typeof FeeSchema>

export const TaxSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.string(), v.metadata({ examples: ['332.70'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['MX'] })),
    }),
  ),
  v.description('a tax'),
)

export type Tax = v.InferOutput<typeof TaxSchema>

export const PriceSchema = v.partial(
  v.object({
    base: v.pipe(
      v.string(),
      v.description('Amount without taxes'),
      v.metadata({ examples: ['632.70'] }),
    ),
    currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
    fees: v.pipe(v.array(FeeSchema), v.description('List of applicable fees')),
    refundableTaxes: v.pipe(
      v.string(),
      v.description('The amount of taxes which are refundable'),
      v.metadata({ examples: ['200.00'] }),
    ),
    taxes: v.array(TaxSchema),
    total: v.pipe(
      v.string(),
      v.description('Total amount paid by the user'),
      v.metadata({ examples: ['932.70'] }),
    ),
  }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const ExtendedPriceSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        additionalServices: v.array(
          v.partial(
            v.object({
              amount: v.pipe(v.string(), v.metadata({ examples: ['332.70'] })),
              type: AdditionalServiceTypeSchema,
            }),
          ),
        ),
        billingCurrency: v.pipe(
          v.string(),
          v.description('Currency of the payment. It may be different than the requested currency'),
          v.metadata({ examples: ['EUR'] }),
        ),
        grandTotal: v.pipe(
          v.string(),
          v.description(
            'Total amount paid by the user (including fees and selected additional services).',
          ),
          v.metadata({ examples: ['987.00'] }),
        ),
        margin: v.pipe(
          v.string(),
          v.description(
            'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
          ),
          v.metadata({ examples: ['1.00'] }),
        ),
      }),
    ),
    PriceSchema,
  ]),
  v.description('price information'),
)

export type ExtendedPrice = v.InferOutput<typeof ExtendedPriceSchema>

export const OriginalFlightEndPointSchema = v.pipe(
  v.partial(
    v.object({
      iataCode: v.pipe(
        v.string(),
        v.description(
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        ),
        v.metadata({ examples: ['JFK'] }),
      ),
      terminal: v.pipe(
        v.string(),
        v.description('terminal name / number'),
        v.metadata({ examples: ['T2'] }),
      ),
    }),
  ),
  v.description('departure or arrival information'),
)

export type OriginalFlightEndPoint = v.InferOutput<typeof OriginalFlightEndPointSchema>

export const FlightEndPointSchema = v.pipe(
  v.intersect([
    OriginalFlightEndPointSchema,
    v.partial(
      v.object({
        at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          ),
          v.metadata({ examples: ['2017-10-23T20:00:00'] }),
        ),
      }),
    ),
  ]),
  v.description('departure or arrival information'),
)

export type FlightEndPoint = v.InferOutput<typeof FlightEndPointSchema>

export const OperatingFlightSchema = v.pipe(
  v.partial(
    v.object({
      carrierCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('providing the airline / carrier code'),
        v.metadata({ examples: ['DL'] }),
      ),
    }),
  ),
  v.description('information about the operating flight'),
)

export type OperatingFlight = v.InferOutput<typeof OperatingFlightSchema>

export const OriginalFlightStopSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description(
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        ),
        v.metadata({ examples: ['PT2H10M'] }),
      ),
      iataCode: v.pipe(
        v.string(),
        v.description(
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        ),
        v.metadata({ examples: ['JFK'] }),
      ),
    }),
  ),
  v.description('details of stops for direct or change of gauge flights'),
)

export type OriginalFlightStop = v.InferOutput<typeof OriginalFlightStopSchema>

export const FlightStopSchema = v.pipe(
  v.intersect([
    OriginalFlightStopSchema,
    v.partial(
      v.object({
        arrivalAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          ),
          v.metadata({ examples: ['2017-10-23T20:00:00'] }),
        ),
        departureAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          ),
          v.metadata({ examples: ['2017-10-23T20:00:00'] }),
        ),
      }),
    ),
  ]),
  v.description('details of stops for direct or change of gauge flights'),
)

export type FlightStop = v.InferOutput<typeof FlightStopSchema>

export const FlightSegmentSchema = v.pipe(
  v.partial(
    v.object({
      aircraft: AircraftEquipmentSchema,
      arrival: FlightEndPointSchema,
      carrierCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('providing the airline / carrier code'),
        v.metadata({ examples: ['DL'] }),
      ),
      departure: FlightEndPointSchema,
      duration: v.pipe(
        v.string(),
        v.description(
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        ),
        v.metadata({ examples: ['PT2H10M'] }),
      ),
      number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
        v.description('the flight number as assigned by the carrier'),
        v.metadata({ examples: ['212'] }),
      ),
      operating: OperatingFlightSchema,
      stops: v.pipe(
        v.array(FlightStopSchema),
        v.description(
          'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
        ),
      ),
    }),
  ),
  v.description(
    'defining a flight segment; including both operating and marketing details when applicable',
  ),
)

export type FlightSegment = v.InferOutput<typeof FlightSegmentSchema>

export const SegmentSchema = v.intersect([
  v.partial(
    v.object({
      blacklistedInEU: v.pipe(
        v.boolean(),
        v.description(
          'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
        ),
        v.metadata({ examples: [false] }),
      ),
      co2Emissions: v.pipe(
        v.pipe(v.array(Co2EmissionSchema), v.minLength(1)),
        v.description('Co2 informations'),
      ),
      id: v.pipe(v.string(), v.description('Id of the segment'), v.metadata({ examples: [1] })),
      numberOfStops: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of stops'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  FlightSegmentSchema,
])

export type Segment = v.InferOutput<typeof SegmentSchema>

export const PricingOptionsFareTypeSchema = v.pipe(
  v.array(v.picklist(['PUBLISHED', 'NEGOTIATED', 'CORPORATE'])),
  v.description('type of fare of the flight-offer'),
  v.metadata({ examples: [['PUBLISHED']] }),
)

export type PricingOptionsFareType = v.InferOutput<typeof PricingOptionsFareTypeSchema>

export const FlightOfferSourceSchema = v.pipe(
  v.literal('GDS'),
  v.description('source of the flight offer'),
  v.metadata({ examples: ['GDS'] }),
)

export type FlightOfferSource = v.InferOutput<typeof FlightOfferSourceSchema>

export const ServiceNameSchema = v.pipe(
  v.picklist(['PRIORITY_BOARDING', 'AIRPORT_CHECKIN']),
  v.description('type of service'),
  v.metadata({ examples: ['PRIORITY_BOARDING'] }),
)

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const SliceDiceIndicatorSchema = v.pipe(
  v.picklist(['LOCAL_AVAILABILITY', 'SUB_OD_AVAILABILITY_1', 'SUB_OD_AVAILABILITY_2']),
  v.description(
    'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
  ),
)

export type SliceDiceIndicator = v.InferOutput<typeof SliceDiceIndicatorSchema>

export const TravelerPricingFareOptionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
  ),
  v.metadata({ examples: ['STANDARD'] }),
)

export type TravelerPricingFareOption = v.InferOutput<typeof TravelerPricingFareOptionSchema>

export const TravelerTypeSchema = v.pipe(
  v.picklist(['ADULT', 'CHILD', 'SENIOR', 'YOUNG', 'HELD_INFANT', 'SEATED_INFANT', 'STUDENT']),
  v.description(
    'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
  ),
  v.metadata({ examples: ['ADULT'] }),
)

export type TravelerType = v.InferOutput<typeof TravelerTypeSchema>

export const FlightOfferSchema = v.object({
  disablePricing: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  id: v.pipe(v.string(), v.description('Id of the flight offer'), v.metadata({ examples: ['1'] })),
  instantTicketingRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, inform that a ticketing will be required at booking step.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  itineraries: v.optional(
    v.pipe(
      v.array(
        v.object({
          duration: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
              ),
              v.metadata({ examples: ['PT2H10M'] }),
            ),
          ),
          segments: v.pipe(v.array(SegmentSchema), v.minLength(1), v.maxLength(9)),
        }),
      ),
      v.minLength(1),
      v.maxLength(250),
    ),
  ),
  lastTicketingDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
      ),
      v.metadata({ examples: ['2018-06-19T00:00:00.000Z'] }),
    ),
  ),
  nonHomogeneous: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  numberOfBookableSeats: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(1), v.maxValue(9)),
      v.description('Number of seats bookable in a single request. Can not be higher than 9.'),
      v.metadata({ examples: [9] }),
    ),
  ),
  oneWay: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  paymentCardRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, a payment card is mandatory to book this flight offer'),
      v.metadata({ examples: [false] }),
    ),
  ),
  price: v.optional(ExtendedPriceSchema),
  pricingOptions: v.optional(
    v.partial(
      v.object({
        fareType: PricingOptionsFareTypeSchema,
        includedCheckedBagsOnly: v.pipe(
          v.boolean(),
          v.description('If true, returns the flight-offers with included checked bags only'),
          v.metadata({ examples: [true] }),
        ),
        noPenaltyFare: v.pipe(
          v.boolean(),
          v.description('If true, returns the flight-offers with no penalty fares only'),
          v.metadata({ examples: [true] }),
        ),
        noRestrictionFare: v.pipe(
          v.boolean(),
          v.description('If true, returns the flight-offers with no restriction fares only'),
          v.metadata({ examples: [true] }),
        ),
        refundableFare: v.pipe(
          v.boolean(),
          v.description('If true, returns the flight-offers with refundable fares only'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ),
  source: v.optional(FlightOfferSourceSchema),
  travelerPricings: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.object({
            associatedAdultId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
                ),
              ),
            ),
            fareDetailsBySegment: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    additionalServices: v.optional(
                      v.partial(
                        v.object({
                          chargeableCheckedBags: BaggageAllowanceSchema,
                          chargeableSeatNumber: v.pipe(
                            v.pipe(v.string(), v.regex(/[1-9][0-9]{0,2}[A-Z]?/)),
                            v.description('seat number'),
                            v.metadata({ examples: ['33D'] }),
                          ),
                          otherServices: v.pipe(
                            v.array(ServiceNameSchema),
                            v.description('Other services to add'),
                            v.metadata({ examples: [['PRIORITY_BOARDING']] }),
                          ),
                        }),
                      ),
                    ),
                    allotmentDetails: v.optional(
                      v.partial(v.object({ tourName: v.string(), tourReference: v.string() })),
                    ),
                    brandedFare: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
                        ),
                        v.metadata({ examples: ['LIGHTONE'] }),
                      ),
                    ),
                    cabin: v.optional(TravelClassSchema),
                    class: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/[A-Z]{1}/)),
                        v.description(
                          'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                        ),
                        v.metadata({ examples: ['A'] }),
                      ),
                    ),
                    fareBasis: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/[[A-Z0-9]{1,18}/)),
                        v.description(
                          'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                        ),
                        v.metadata({ examples: ['ANNNNF4K'] }),
                      ),
                    ),
                    includedCheckedBags: v.optional(BaggageAllowanceSchema),
                    isAllotment: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('True if the corresponding booking class is in an allotment'),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    segmentId: v.pipe(
                      v.string(),
                      v.description('Id of the segment'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    sliceDiceIndicator: v.optional(SliceDiceIndicatorSchema),
                  }),
                  v.description('Fare details of the segment'),
                ),
              ),
              v.minLength(1),
              v.maxLength(18),
            ),
            fareOption: TravelerPricingFareOptionSchema,
            price: v.optional(PriceSchema),
            travelerId: v.pipe(
              v.string(),
              v.description('Id of the traveler'),
              v.metadata({ examples: ['1'] }),
            ),
            travelerType: TravelerTypeSchema,
          }),
        ),
        v.minLength(1),
        v.maxLength(18),
      ),
      v.description('Fare information for each traveler/segment'),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description('the resource name'),
    v.metadata({ examples: ['flight-offer'] }),
  ),
  validatingAirlineCodes: v.optional(
    v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(9)),
      v.description('This option ensures that the system will only consider these airlines.'),
      v.metadata({ examples: [['AF']] }),
    ),
  ),
})

export type FlightOffer = v.InferOutput<typeof FlightOfferSchema>

export const OriginDestinationSchema = v.partial(
  v.object({
    alternativeDestinationsCodes: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2)),
      v.description(
        'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      ),
    ),
    alternativeOriginsCodes: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2)),
      v.description(
        'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      ),
      v.metadata({ examples: [['LON', 'MUC']] }),
    ),
    arrivalDateTimeRange: DateTimeRangeSchema,
    departureDateTimeRange: DateTimeRangeSchema,
    destinationLocationCode: v.pipe(
      v.string(),
      v.description(
        'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      ),
      v.metadata({ examples: ['NYC'] }),
    ),
    destinationRadius: v.pipe(
      v.number(),
      v.description(
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      ),
      v.metadata({ examples: [200] }),
    ),
    excludedConnectionPoints: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
      v.description(
        'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
      ),
      v.metadata({ examples: [['MRS']] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: [1] })),
    includedConnectionPoints: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2)),
      v.description(
        'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
      ),
      v.metadata({ examples: [['MRS']] }),
    ),
    originLocationCode: v.pipe(
      v.string(),
      v.description(
        'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      ),
      v.metadata({ examples: ['PAR'] }),
    ),
    originRadius: v.pipe(
      v.number(),
      v.description(
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      ),
      v.metadata({ examples: [200] }),
    ),
  }),
)

export type OriginDestination = v.InferOutput<typeof OriginDestinationSchema>

export const SearchCriteriaSchema = v.object({
  addOneWayOffers: v.optional(
    v.pipe(
      v.boolean(),
      v.description('This option allows activate the one-way combinable feature'),
      v.metadata({ examples: [true] }),
    ),
  ),
  additionalInformation: v.optional(
    v.partial(
      v.object({
        brandedFares: v.pipe(
          v.boolean(),
          v.description(
            'If true, returns the fare family name for each flight-offer which supports fare family',
          ),
          v.metadata({ examples: [true] }),
        ),
        chargeableCheckedBags: v.pipe(
          v.boolean(),
          v.description(
            'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ),
  allowAlternativeFareOptions: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  excludeAllotments: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  flightFilters: v.optional(
    v.partial(
      v.object({
        busSegmentAllowed: v.pipe(
          v.boolean(),
          v.description('This flag enable/disable filtering of bus segment'),
          v.metadata({ examples: [true] }),
        ),
        cabinRestrictions: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  cabin: TravelClassSchema,
                  coverage: CoverageSchema,
                  originDestinationIds: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of originDestination identifiers for which the cabinRestriction applies',
                    ),
                    v.metadata({ examples: [[1, 2]] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
            v.maxLength(6),
          ),
          v.description('Restriction towards cabins.'),
        ),
        carrierRestrictions: v.pipe(
          v.partial(
            v.object({
              blacklistedInEUAllowed: v.pipe(
                v.boolean(),
                v.description(
                  'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
                ),
              ),
              excludedCarrierCodes: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(99)),
                v.description(
                  'This option ensures that the system will only consider these airlines.',
                ),
              ),
              includedCarrierCodes: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(99)),
                v.description(
                  'This option ensures that the system will only consider these airlines.',
                ),
              ),
            }),
          ),
          v.description('Restriction towards carriers.'),
        ),
        connectionRestriction: v.pipe(
          v.partial(
            v.object({
              airportChangeAllowed: v.pipe(
                v.boolean(),
                v.description('Allow to change airport during connection'),
                v.metadata({ examples: [false] }),
              ),
              maxNumberOfConnections: v.pipe(
                v.number(),
                v.description(
                  'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
                ),
                v.metadata({ examples: [2] }),
              ),
              technicalStopsAllowed: v.pipe(
                v.boolean(),
                v.description(
                  'This option allows the single segment to have one or more intermediate stops (technical stops).',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description('Restriction towards number of connections.'),
        ),
        crossBorderAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
          ),
          v.metadata({ examples: [false] }),
        ),
        maxFlightTime: v.pipe(
          v.number(),
          v.description(
            'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
          ),
          v.metadata({ examples: [200] }),
        ),
        moreOvernightsAllowed: v.pipe(
          v.boolean(),
          v.description(
            'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
          ),
          v.metadata({ examples: [false] }),
        ),
        railSegmentAllowed: v.pipe(
          v.boolean(),
          v.description('This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)'),
          v.metadata({ examples: [true] }),
        ),
        returnToDepartureAirport: v.pipe(
          v.boolean(),
          v.description(
            'This option force to retrieve flight-offer with a departure and a return in the same airport',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ),
  maxFlightOffers: v.pipe(
    v.optional(v.number(), 250),
    v.description('Maximum number of flight offers returned (Max 250)'),
    v.metadata({ examples: [250] }),
  ),
  maxPrice: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
      ),
      v.metadata({ examples: [100] }),
    ),
  ),
  oneFlightOfferPerDay: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  pricingOptions: v.optional(ExtendedPricingOptionsSchema),
})

export type SearchCriteria = v.InferOutput<typeof SearchCriteriaSchema>

export const TravelerSchema = v.object({
  associatedAdultId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: [1] })),
  travelerType: TravelerTypeSchema,
})

export type Traveler = v.InferOutput<typeof TravelerSchema>

export const GetFlightOffersQuerySchema = v.pipe(
  v.object({
    currencyCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
        ),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    originDestinations: v.pipe(
      v.pipe(v.array(OriginDestinationSchema), v.minLength(1), v.maxLength(6)),
      v.description(
        'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
      ),
    ),
    searchCriteria: v.optional(SearchCriteriaSchema),
    sources: v.pipe(
      v.pipe(v.array(FlightOfferSourceSchema), v.minLength(1)),
      v.description(
        'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
      ),
    ),
    travelers: v.pipe(v.array(TravelerSchema), v.minLength(1), v.maxLength(18)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type GetFlightOffersQuery = v.InferOutput<typeof GetFlightOffersQuerySchema>

export const GetOverrideParamsSchema = v.optional(v.string(), 'GET')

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
      schema: v.pipe(
        v.object({
          data: v.array(FlightOfferSchema),
          dictionaries: v.optional(DictionariesSchema),
          meta: v.optional(CollectionMetaLinkSchema),
          warnings: v.optional(v.array(IssueSchema)),
        }),
        v.metadata({
          examples: [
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
    },
  },
  description: 'Successful Operation',
}
export const ReturnAirOffersResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: v.pipe(
        v.object({
          data: v.array(FlightOfferSchema),
          dictionaries: v.optional(DictionariesSchema),
          meta: v.optional(CollectionMetaSchema),
          warnings: v.optional(v.array(IssueSchema)),
        }),
        v.metadata({
          examples: [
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
    },
  },
  description: 'Successful Operation',
}

export const getShoppingFlightOffersHandler = defineHandler({
  query: v.object({
    originLocationCode: v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
    destinationLocationCode: v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
    departureDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    returnDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    adults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 9 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(9),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    children: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 9 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(9),
      ),
    ),
    infants: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 9 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(9),
      ),
    ),
    travelClass: v.optional(v.picklist(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'])),
    includedAirlineCodes: v.optional(v.pipe(v.string(), v.regex(/[0-9A-Z]{2}/))),
    excludedAirlineCodes: v.optional(v.pipe(v.string(), v.regex(/[0-9A-Z]{2}/))),
    nonStop: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    currencyCode: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{3}/))),
    maxPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    max: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
  }),
  response: v.pipe(
    v.object({
      data: v.array(FlightOfferSchema),
      dictionaries: v.optional(DictionariesSchema),
      meta: v.optional(CollectionMetaLinkSchema),
      warnings: v.optional(v.array(IssueSchema)),
    }),
    v.metadata({
      examples: [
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
  header: v.object({ 'x-http-method-override': v.optional(v.string(), 'GET') }),
  json: GetFlightOffersQuerySchema,
  response: v.pipe(
    v.object({
      data: v.array(FlightOfferSchema),
      dictionaries: v.optional(DictionariesSchema),
      meta: v.optional(CollectionMetaSchema),
      warnings: v.optional(v.array(IssueSchema)),
    }),
    v.metadata({
      examples: [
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
