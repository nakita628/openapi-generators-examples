import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AdditionalServiceTypeSchema = Type.Union(
  [
    Type.Literal('CHECKED_BAGS'),
    Type.Literal('MEALS'),
    Type.Literal('SEATS'),
    Type.Literal('OTHER_SERVICES'),
  ],
  {
    ref: 'AdditionalServiceType',
    description: 'additional service type',
    examples: ['CHECKED_BAGS'],
  },
)

export type AdditionalServiceType = Static<typeof AdditionalServiceTypeSchema>

export const AircraftEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()) },
  {
    ref: 'AircraftEntry',
    additionalProperties: Type.String({ description: 'the manufacturer/model of aircraft' }),
  },
)

export type AircraftEntry = Static<typeof AircraftEntrySchema>

export const AircraftEquipmentSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        pattern: '[a-zA-Z0-9]{3}',
        description: 'IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n',
        examples: ['318'],
      }),
    ),
  },
  { ref: 'AircraftEquipment', description: 'information related to the aircraft' },
)

export type AircraftEquipment = Static<typeof AircraftEquipmentSchema>

export const BaggageAllowanceSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Integer({ description: 'Total number of units', examples: [1] })),
    weight: Type.Optional(
      Type.Integer({ description: 'Weight of the baggage allowance', examples: [20] }),
    ),
    weightUnit: Type.Optional(
      Type.String({ description: 'Code to qualify unit as pounds or kilos', examples: ['KG'] }),
    ),
  },
  { ref: 'BaggageAllowance', description: 'baggageAllowance' },
)

export type BaggageAllowance = Static<typeof BaggageAllowanceSchema>

export const CarrierEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()) },
  { ref: 'CarrierEntry', additionalProperties: Type.String({ description: 'the carrier name' }) },
)

export type CarrierEntry = Static<typeof CarrierEntrySchema>

export const TravelClassSchema = Type.Union(
  [
    Type.Literal('ECONOMY'),
    Type.Literal('PREMIUM_ECONOMY'),
    Type.Literal('BUSINESS'),
    Type.Literal('FIRST'),
  ],
  {
    ref: 'TravelClass',
    description:
      'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
    examples: ['PREMIUM_ECONOMY'],
  },
)

export type TravelClass = Static<typeof TravelClassSchema>

export const Co2EmissionSchema = Type.Object(
  {
    cabin: Type.Optional(TravelClassSchema),
    weight: Type.Optional(
      Type.Integer({
        description: 'Weight of Co2 emitted for the concerned segment',
        examples: [90],
      }),
    ),
    weightUnit: Type.Optional(
      Type.String({ description: 'Code to qualify unit as pounds or kilos', examples: ['KG'] }),
    ),
  },
  { ref: 'Co2Emission' },
)

export type Co2Emission = Static<typeof Co2EmissionSchema>

export const CollectionMetaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [1] })),
    oneWayCombinations: Type.Optional(
      Type.Array(
        Type.Object({
          flightOfferIds: Type.Optional(Type.Array(Type.String())),
          originDestinationId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Collection_Meta' },
)

export type CollectionMeta = Static<typeof CollectionMetaSchema>

export const CollectionMetaLinkSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [1] })),
    links: Type.Optional(
      Type.Object(
        {
          first: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
          last: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
          next: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
          previous: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
          self: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
          up: Type.Optional(
            Type.String({
              format: 'uri',
              examples: ['https://test.api.amadeus.com/v1/area/resources?...'],
            }),
          ),
        },
        { examples: [{ self: 'https://test.api.amadeus.com/v1/area/resources?param=value' }] },
      ),
    ),
  },
  { ref: 'Collection_Meta_Link' },
)

export type CollectionMetaLink = Static<typeof CollectionMetaLinkSchema>

export const CoverageSchema = Type.Union(
  [
    Type.Literal('MOST_SEGMENTS'),
    Type.Literal('AT_LEAST_ONE_SEGMENT'),
    Type.Literal('ALL_SEGMENTS'),
  ],
  {
    ref: 'Coverage',
    description:
      'part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)',
    examples: ['MOST_SEGMENTS'],
  },
)

export type Coverage = Static<typeof CoverageSchema>

export const CurrencyEntrySchema = Type.Object(
  { key: Type.String({ examples: ['Euro'] }) },
  { ref: 'CurrencyEntry', additionalProperties: Type.String({ examples: ['EUR'] }) },
)

export type CurrencyEntry = Static<typeof CurrencyEntrySchema>

export const DateTimeRangeSchema = Type.Object(
  {
    date: Type.String({
      format: 'date',
      description:
        'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
      examples: ['2018-09-22'],
    }),
    dateWindow: Type.Optional(
      Type.String({
        pattern: '^[MPI][1-3]D',
        description:
          'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
        examples: ['I3D'],
      }),
    ),
    time: Type.Optional(
      Type.String({
        description: 'Local time. hh:mm:ss format, e.g 10:30:00',
        examples: ['10:30:00'],
      }),
    ),
    timeWindow: Type.Optional(
      Type.String({
        pattern: '^([1-9]|10|11|12)H',
        description:
          '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
        examples: ['2H'],
      }),
    ),
  },
  { ref: 'DateTimeRange' },
)

export type DateTimeRange = Static<typeof DateTimeRangeSchema>

export const LocationValueSchema = Type.Object(
  {
    cityCode: Type.Optional(
      Type.String({ description: 'City code associated to the airport', examples: ['PAR'] }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'Country code of the airport', examples: ['FR'] }),
    ),
  },
  { ref: 'LocationValue' },
)

export type LocationValue = Static<typeof LocationValueSchema>

export const LocationEntrySchema = Type.Object(
  { key: Type.String() },
  { ref: 'LocationEntry', additionalProperties: LocationValueSchema },
)

export type LocationEntry = Static<typeof LocationEntrySchema>

export const DictionariesSchema = Type.Object(
  {
    aircraft: Type.Optional(AircraftEntrySchema),
    carriers: Type.Optional(CarrierEntrySchema),
    currencies: Type.Optional(CurrencyEntrySchema),
    locations: Type.Optional(LocationEntrySchema),
  },
  { ref: 'Dictionaries' },
)

export type Dictionaries = Static<typeof DictionariesSchema>

export const IssueSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'an application-specific error code' })),
    detail: Type.Optional(Type.String({ description: 'explanation of the error' })),
    source: Type.Optional(
      Type.Object(
        {
          example: Type.Optional(
            Type.String({ description: 'a string indicating an example of the right value' }),
          ),
          parameter: Type.Optional(
            Type.String({
              description: 'a string indicating which URI query parameter caused the issue',
            }),
          ),
          pointer: Type.Optional(
            Type.String({
              description:
                'a JSON Pointer [RFC6901] to the associated entity in the request document',
            }),
          ),
        },
        {
          maxProperties: 1,
          description: 'an object containing references to the source of the error',
        },
      ),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'the HTTP status code applicable to this error' }),
    ),
    title: Type.Optional(Type.String({ description: 'a short summary of the error' })),
  },
  { ref: 'Issue' },
)

export type Issue = Static<typeof IssueSchema>

export const Error400Schema = Type.Object(
  { errors: Type.Array(IssueSchema) },
  {
    ref: 'Error_400',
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
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error500Schema = Type.Object(
  { errors: Type.Array(IssueSchema) },
  {
    ref: 'Error_500',
    examples: [{ errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] }],
  },
)

export type Error500 = Static<typeof Error500Schema>

export const ExtendedPricingOptionsSchema = Type.Object(
  {
    includedCheckedBagsOnly: Type.Optional(
      Type.Boolean({
        description: 'If true, returns the flight-offers with included checked bags only',
        examples: [true],
      }),
    ),
  },
  { ref: 'ExtendedPricingOptions', description: 'fare filter options' },
)

export type ExtendedPricingOptions = Static<typeof ExtendedPricingOptionsSchema>

export const FeeTypeSchema = Type.Union(
  [Type.Literal('TICKETING'), Type.Literal('FORM_OF_PAYMENT'), Type.Literal('SUPPLIER')],
  { ref: 'FeeType', description: 'type of fee', examples: ['TICKETING'] },
)

export type FeeType = Static<typeof FeeTypeSchema>

export const FeeSchema = Type.Object(
  {
    amount: Type.Optional(Type.String({ examples: ['332.70'] })),
    type: Type.Optional(FeeTypeSchema),
  },
  { ref: 'Fee', description: 'a fee' },
)

export type Fee = Static<typeof FeeSchema>

export const TaxSchema = Type.Object(
  {
    amount: Type.Optional(Type.String({ examples: ['332.70'] })),
    code: Type.Optional(Type.String({ examples: ['MX'] })),
  },
  { ref: 'Tax', description: 'a tax' },
)

export type Tax = Static<typeof TaxSchema>

export const PriceSchema = Type.Object(
  {
    base: Type.Optional(Type.String({ description: 'Amount without taxes', examples: ['632.70'] })),
    currency: Type.Optional(Type.String({ examples: ['USD'] })),
    fees: Type.Optional(Type.Array(FeeSchema, { description: 'List of applicable fees' })),
    refundableTaxes: Type.Optional(
      Type.String({
        description: 'The amount of taxes which are refundable',
        examples: ['200.00'],
      }),
    ),
    taxes: Type.Optional(Type.Array(TaxSchema)),
    total: Type.Optional(
      Type.String({ description: 'Total amount paid by the user', examples: ['932.70'] }),
    ),
  },
  { ref: 'Price' },
)

export type Price = Static<typeof PriceSchema>

export const ExtendedPriceSchema = Type.Intersect(
  [
    Type.Object({
      additionalServices: Type.Optional(
        Type.Array(
          Type.Object({
            amount: Type.Optional(Type.String({ examples: ['332.70'] })),
            type: Type.Optional(AdditionalServiceTypeSchema),
          }),
        ),
      ),
      billingCurrency: Type.Optional(
        Type.String({
          description: 'Currency of the payment. It may be different than the requested currency',
          examples: ['EUR'],
        }),
      ),
      grandTotal: Type.Optional(
        Type.String({
          description:
            'Total amount paid by the user (including fees and selected additional services).',
          examples: ['987.00'],
        }),
      ),
      margin: Type.Optional(
        Type.String({
          description:
            'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
          examples: ['1.00'],
        }),
      ),
    }),
    PriceSchema,
  ],
  { ref: 'Extended_Price', description: 'price information' },
)

export type ExtendedPrice = Static<typeof ExtendedPriceSchema>

export const OriginalFlightEndPointSchema = Type.Object(
  {
    iataCode: Type.Optional(
      Type.String({
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        examples: ['JFK'],
      }),
    ),
    terminal: Type.Optional(
      Type.String({ description: 'terminal name / number', examples: ['T2'] }),
    ),
  },
  { ref: 'OriginalFlightEndPoint', description: 'departure or arrival information' },
)

export type OriginalFlightEndPoint = Static<typeof OriginalFlightEndPointSchema>

export const FlightEndPointSchema = Type.Intersect(
  [
    OriginalFlightEndPointSchema,
    Type.Object({
      at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        }),
      ),
    }),
  ],
  { ref: 'FlightEndPoint', description: 'departure or arrival information' },
)

export type FlightEndPoint = Static<typeof FlightEndPointSchema>

export const OperatingFlightSchema = Type.Object(
  {
    carrierCode: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description: 'providing the airline / carrier code',
        examples: ['DL'],
      }),
    ),
  },
  { ref: 'OperatingFlight', description: 'information about the operating flight' },
)

export type OperatingFlight = Static<typeof OperatingFlightSchema>

export const OriginalFlightStopSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        examples: ['PT2H10M'],
      }),
    ),
    iataCode: Type.Optional(
      Type.String({
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        examples: ['JFK'],
      }),
    ),
  },
  {
    ref: 'OriginalFlightStop',
    description: 'details of stops for direct or change of gauge flights',
  },
)

export type OriginalFlightStop = Static<typeof OriginalFlightStopSchema>

export const FlightStopSchema = Type.Intersect(
  [
    OriginalFlightStopSchema,
    Type.Object({
      arrivalAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        }),
      ),
      departureAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        }),
      ),
    }),
  ],
  { ref: 'FlightStop', description: 'details of stops for direct or change of gauge flights' },
)

export type FlightStop = Static<typeof FlightStopSchema>

export const FlightSegmentSchema = Type.Object(
  {
    aircraft: Type.Optional(AircraftEquipmentSchema),
    arrival: Type.Optional(FlightEndPointSchema),
    carrierCode: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description: 'providing the airline / carrier code',
        examples: ['DL'],
      }),
    ),
    departure: Type.Optional(FlightEndPointSchema),
    duration: Type.Optional(
      Type.String({
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        examples: ['PT2H10M'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 4,
        description: 'the flight number as assigned by the carrier',
        examples: ['212'],
      }),
    ),
    operating: Type.Optional(OperatingFlightSchema),
    stops: Type.Optional(
      Type.Array(FlightStopSchema, {
        description:
          'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
      }),
    ),
  },
  {
    ref: 'FlightSegment',
    description:
      'defining a flight segment; including both operating and marketing details when applicable',
  },
)

export type FlightSegment = Static<typeof FlightSegmentSchema>

export const SegmentSchema = Type.Intersect(
  [
    Type.Object({
      blacklistedInEU: Type.Optional(
        Type.Boolean({
          description:
            'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
          examples: [false],
        }),
      ),
      co2Emissions: Type.Optional(
        Type.Array(Co2EmissionSchema, { minItems: 1, description: 'Co2 informations' }),
      ),
      id: Type.Optional(Type.String({ description: 'Id of the segment', examples: [1] })),
      numberOfStops: Type.Optional(Type.Integer({ description: 'Number of stops', examples: [0] })),
    }),
    FlightSegmentSchema,
  ],
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const PricingOptionsFareTypeSchema = Type.Array(
  Type.Union([Type.Literal('PUBLISHED'), Type.Literal('NEGOTIATED'), Type.Literal('CORPORATE')]),
  {
    ref: 'PricingOptionsFareType',
    description: 'type of fare of the flight-offer',
    examples: [['PUBLISHED']],
  },
)

export type PricingOptionsFareType = Static<typeof PricingOptionsFareTypeSchema>

export const FlightOfferSourceSchema = Type.Literal('GDS', {
  ref: 'FlightOfferSource',
  description: 'source of the flight offer',
  examples: ['GDS'],
})

export type FlightOfferSource = Static<typeof FlightOfferSourceSchema>

export const ServiceNameSchema = Type.Union(
  [Type.Literal('PRIORITY_BOARDING'), Type.Literal('AIRPORT_CHECKIN')],
  { ref: 'ServiceName', description: 'type of service', examples: ['PRIORITY_BOARDING'] },
)

export type ServiceName = Static<typeof ServiceNameSchema>

export const SliceDiceIndicatorSchema = Type.Union(
  [
    Type.Literal('LOCAL_AVAILABILITY'),
    Type.Literal('SUB_OD_AVAILABILITY_1'),
    Type.Literal('SUB_OD_AVAILABILITY_2'),
  ],
  {
    ref: 'SliceDiceIndicator',
    description:
      'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
  },
)

export type SliceDiceIndicator = Static<typeof SliceDiceIndicatorSchema>

export const TravelerPricingFareOptionSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('INCLUSIVE_TOUR'),
    Type.Literal('SPANISH_MELILLA_RESIDENT'),
    Type.Literal('SPANISH_CEUTA_RESIDENT'),
    Type.Literal('SPANISH_CANARY_RESIDENT'),
    Type.Literal('SPANISH_BALEARIC_RESIDENT'),
    Type.Literal('AIR_FRANCE_METROPOLITAN_DISCOUNT_PASS'),
    Type.Literal('AIR_FRANCE_DOM_DISCOUNT_PASS'),
    Type.Literal('AIR_FRANCE_COMBINED_DISCOUNT_PASS'),
    Type.Literal('AIR_FRANCE_FAMILY'),
    Type.Literal('ADULT_WITH_COMPANION'),
    Type.Literal('COMPANION'),
  ],
  {
    ref: 'TravelerPricingFareOption',
    description:
      'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
    examples: ['STANDARD'],
  },
)

export type TravelerPricingFareOption = Static<typeof TravelerPricingFareOptionSchema>

export const TravelerTypeSchema = Type.Union(
  [
    Type.Literal('ADULT'),
    Type.Literal('CHILD'),
    Type.Literal('SENIOR'),
    Type.Literal('YOUNG'),
    Type.Literal('HELD_INFANT'),
    Type.Literal('SEATED_INFANT'),
    Type.Literal('STUDENT'),
  ],
  {
    ref: 'TravelerType',
    description:
      'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
    examples: ['ADULT'],
  },
)

export type TravelerType = Static<typeof TravelerTypeSchema>

export const FlightOfferSchema = Type.Object(
  {
    disablePricing: Type.Optional(
      Type.Boolean({
        description:
          'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
        examples: [false],
      }),
    ),
    id: Type.String({ description: 'Id of the flight offer', examples: ['1'] }),
    instantTicketingRequired: Type.Optional(
      Type.Boolean({
        description: 'If true, inform that a ticketing will be required at booking step.',
        examples: [false],
      }),
    ),
    itineraries: Type.Optional(
      Type.Array(
        Type.Object({
          duration: Type.Optional(
            Type.String({
              description:
                'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
              examples: ['PT2H10M'],
            }),
          ),
          segments: Type.Array(SegmentSchema, { minItems: 1, maxItems: 9 }),
        }),
        { minItems: 1, maxItems: 250 },
      ),
    ),
    lastTicketingDate: Type.Optional(
      Type.String({
        description:
          'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
        examples: ['2018-06-19T00:00:00.000Z'],
      }),
    ),
    nonHomogeneous: Type.Optional(
      Type.Boolean({
        description:
          'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
        examples: [false],
      }),
    ),
    numberOfBookableSeats: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 9,
        description: 'Number of seats bookable in a single request. Can not be higher than 9.',
        examples: [9],
      }),
    ),
    oneWay: Type.Optional(
      Type.Boolean({
        description:
          'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
        examples: [false],
      }),
    ),
    paymentCardRequired: Type.Optional(
      Type.Boolean({
        description: 'If true, a payment card is mandatory to book this flight offer',
        examples: [false],
      }),
    ),
    price: Type.Optional(ExtendedPriceSchema),
    pricingOptions: Type.Optional(
      Type.Object({
        fareType: Type.Optional(PricingOptionsFareTypeSchema),
        includedCheckedBagsOnly: Type.Optional(
          Type.Boolean({
            description: 'If true, returns the flight-offers with included checked bags only',
            examples: [true],
          }),
        ),
        noPenaltyFare: Type.Optional(
          Type.Boolean({
            description: 'If true, returns the flight-offers with no penalty fares only',
            examples: [true],
          }),
        ),
        noRestrictionFare: Type.Optional(
          Type.Boolean({
            description: 'If true, returns the flight-offers with no restriction fares only',
            examples: [true],
          }),
        ),
        refundableFare: Type.Optional(
          Type.Boolean({
            description: 'If true, returns the flight-offers with refundable fares only',
            examples: [true],
          }),
        ),
      }),
    ),
    source: Type.Optional(FlightOfferSourceSchema),
    travelerPricings: Type.Optional(
      Type.Array(
        Type.Object({
          associatedAdultId: Type.Optional(
            Type.String({
              description:
                'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
            }),
          ),
          fareDetailsBySegment: Type.Array(
            Type.Object(
              {
                additionalServices: Type.Optional(
                  Type.Object({
                    chargeableCheckedBags: Type.Optional(BaggageAllowanceSchema),
                    chargeableSeatNumber: Type.Optional(
                      Type.String({
                        pattern: '[1-9][0-9]{0,2}[A-Z]?',
                        description: 'seat number',
                        examples: ['33D'],
                      }),
                    ),
                    otherServices: Type.Optional(
                      Type.Array(ServiceNameSchema, {
                        description: 'Other services to add',
                        examples: [['PRIORITY_BOARDING']],
                      }),
                    ),
                  }),
                ),
                allotmentDetails: Type.Optional(
                  Type.Object({
                    tourName: Type.Optional(Type.String()),
                    tourReference: Type.Optional(Type.String()),
                  }),
                ),
                brandedFare: Type.Optional(
                  Type.String({
                    description:
                      'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
                    examples: ['LIGHTONE'],
                  }),
                ),
                cabin: Type.Optional(TravelClassSchema),
                class: Type.Optional(
                  Type.String({
                    pattern: '[A-Z]{1}',
                    description:
                      'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                    examples: ['A'],
                  }),
                ),
                fareBasis: Type.Optional(
                  Type.String({
                    pattern: '[[A-Z0-9]{1,18}',
                    description:
                      'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                    examples: ['ANNNNF4K'],
                  }),
                ),
                includedCheckedBags: Type.Optional(BaggageAllowanceSchema),
                isAllotment: Type.Optional(
                  Type.Boolean({
                    description: 'True if the corresponding booking class is in an allotment',
                    examples: [true],
                  }),
                ),
                segmentId: Type.String({ description: 'Id of the segment', examples: ['1'] }),
                sliceDiceIndicator: Type.Optional(SliceDiceIndicatorSchema),
              },
              { description: 'Fare details of the segment' },
            ),
            { minItems: 1, maxItems: 18 },
          ),
          fareOption: TravelerPricingFareOptionSchema,
          price: Type.Optional(PriceSchema),
          travelerId: Type.String({ description: 'Id of the traveler', examples: ['1'] }),
          travelerType: TravelerTypeSchema,
        }),
        { minItems: 1, maxItems: 18, description: 'Fare information for each traveler/segment' },
      ),
    ),
    type: Type.String({ description: 'the resource name', examples: ['flight-offer'] }),
    validatingAirlineCodes: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 9,
        description: 'This option ensures that the system will only consider these airlines.',
        examples: [['AF']],
      }),
    ),
  },
  { ref: 'FlightOffer' },
)

export type FlightOffer = Static<typeof FlightOfferSchema>

export const OriginDestinationSchema = Type.Object(
  {
    alternativeDestinationsCodes: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 2,
        description:
          'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      }),
    ),
    alternativeOriginsCodes: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 2,
        description:
          'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
        examples: [['LON', 'MUC']],
      }),
    ),
    arrivalDateTimeRange: Type.Optional(DateTimeRangeSchema),
    departureDateTimeRange: Type.Optional(DateTimeRangeSchema),
    destinationLocationCode: Type.Optional(
      Type.String({
        description:
          'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
        examples: ['NYC'],
      }),
    ),
    destinationRadius: Type.Optional(
      Type.Number({
        description:
          'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
        examples: [200],
      }),
    ),
    excludedConnectionPoints: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 3,
        description:
          'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
        examples: [['MRS']],
      }),
    ),
    id: Type.Optional(Type.String({ examples: [1] })),
    includedConnectionPoints: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 2,
        description:
          'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
        examples: [['MRS']],
      }),
    ),
    originLocationCode: Type.Optional(
      Type.String({
        description:
          'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
        examples: ['PAR'],
      }),
    ),
    originRadius: Type.Optional(
      Type.Number({
        description:
          'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
        examples: [200],
      }),
    ),
  },
  { ref: 'OriginDestination' },
)

export type OriginDestination = Static<typeof OriginDestinationSchema>

export const SearchCriteriaSchema = Type.Object(
  {
    addOneWayOffers: Type.Optional(
      Type.Boolean({
        description: 'This option allows activate the one-way combinable feature',
        examples: [true],
      }),
    ),
    additionalInformation: Type.Optional(
      Type.Object({
        brandedFares: Type.Optional(
          Type.Boolean({
            description:
              'If true, returns the fare family name for each flight-offer which supports fare family',
            examples: [true],
          }),
        ),
        chargeableCheckedBags: Type.Optional(
          Type.Boolean({
            description:
              'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
            examples: [true],
          }),
        ),
      }),
    ),
    allowAlternativeFareOptions: Type.Optional(
      Type.Boolean({
        description:
          'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
        examples: [true],
      }),
    ),
    excludeAllotments: Type.Optional(
      Type.Boolean({
        description:
          'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
        examples: [false],
      }),
    ),
    flightFilters: Type.Optional(
      Type.Object({
        busSegmentAllowed: Type.Optional(
          Type.Boolean({
            description: 'This flag enable/disable filtering of bus segment',
            examples: [true],
          }),
        ),
        cabinRestrictions: Type.Optional(
          Type.Array(
            Type.Object({
              cabin: Type.Optional(TravelClassSchema),
              coverage: Type.Optional(CoverageSchema),
              originDestinationIds: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'The list of originDestination identifiers for which the cabinRestriction applies',
                  examples: [[1, 2]],
                }),
              ),
            }),
            { minItems: 1, maxItems: 6, description: 'Restriction towards cabins.' },
          ),
        ),
        carrierRestrictions: Type.Optional(
          Type.Object(
            {
              blacklistedInEUAllowed: Type.Optional(
                Type.Boolean({
                  description:
                    'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
                }),
              ),
              excludedCarrierCodes: Type.Optional(
                Type.Array(Type.String(), {
                  minItems: 1,
                  maxItems: 99,
                  description:
                    'This option ensures that the system will only consider these airlines.',
                }),
              ),
              includedCarrierCodes: Type.Optional(
                Type.Array(Type.String(), {
                  minItems: 1,
                  maxItems: 99,
                  description:
                    'This option ensures that the system will only consider these airlines.',
                }),
              ),
            },
            { description: 'Restriction towards carriers.' },
          ),
        ),
        connectionRestriction: Type.Optional(
          Type.Object(
            {
              airportChangeAllowed: Type.Optional(
                Type.Boolean({
                  description: 'Allow to change airport during connection',
                  examples: [false],
                }),
              ),
              maxNumberOfConnections: Type.Optional(
                Type.Number({
                  description:
                    'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
                  examples: [2],
                }),
              ),
              technicalStopsAllowed: Type.Optional(
                Type.Boolean({
                  description:
                    'This option allows the single segment to have one or more intermediate stops (technical stops).',
                  examples: [true],
                }),
              ),
            },
            { description: 'Restriction towards number of connections.' },
          ),
        ),
        crossBorderAllowed: Type.Optional(
          Type.Boolean({
            description:
              'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
            examples: [false],
          }),
        ),
        maxFlightTime: Type.Optional(
          Type.Number({
            description:
              'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
            examples: [200],
          }),
        ),
        moreOvernightsAllowed: Type.Optional(
          Type.Boolean({
            description:
              'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
            examples: [false],
          }),
        ),
        railSegmentAllowed: Type.Optional(
          Type.Boolean({
            description: 'This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)',
            examples: [true],
          }),
        ),
        returnToDepartureAirport: Type.Optional(
          Type.Boolean({
            description:
              'This option force to retrieve flight-offer with a departure and a return in the same airport',
            examples: [false],
          }),
        ),
      }),
    ),
    maxFlightOffers: Type.Optional(
      Type.Number({
        description: 'Maximum number of flight offers returned (Max 250)',
        examples: [250],
        default: 250,
      }),
    ),
    maxPrice: Type.Optional(
      Type.Integer({
        description:
          'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
        examples: [100],
      }),
    ),
    oneFlightOfferPerDay: Type.Optional(
      Type.Boolean({
        description:
          'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
        examples: [true],
      }),
    ),
    pricingOptions: Type.Optional(ExtendedPricingOptionsSchema),
  },
  { ref: 'SearchCriteria' },
)

export type SearchCriteria = Static<typeof SearchCriteriaSchema>

export const TravelerSchema = Type.Object(
  {
    associatedAdultId: Type.Optional(
      Type.String({
        description:
          'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
      }),
    ),
    id: Type.String({ examples: [1] }),
    travelerType: TravelerTypeSchema,
  },
  { ref: 'Traveler' },
)

export type Traveler = Static<typeof TravelerSchema>

export const GetFlightOffersQuerySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
        examples: ['EUR'],
      }),
    ),
    originDestinations: Type.Array(OriginDestinationSchema, {
      minItems: 1,
      maxItems: 6,
      description:
        'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
    }),
    searchCriteria: Type.Optional(SearchCriteriaSchema),
    sources: Type.Array(FlightOfferSourceSchema, {
      minItems: 1,
      description:
        'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
    }),
    travelers: Type.Array(TravelerSchema, { minItems: 1, maxItems: 18 }),
  },
  {
    ref: 'GetFlightOffersQuery',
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
  },
)

export type GetFlightOffersQuery = Static<typeof GetFlightOffersQuerySchema>

export const GetOverrideParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'GET' }))),
)

export const _500Response = {
  content: {
    'application/vnd.amadeus+json': { schema: resolver(toStandardSchemaV1(Error500Schema)) },
  },
  description: 'Unexpected error',
}
export const _400SearchResponse = {
  content: {
    'application/vnd.amadeus+json': { schema: resolver(toStandardSchemaV1(Error400Schema)) },
  },
  description:
    'code    | title                                 \n------- | ------------------------------------- \n425     | INVALID DATE\n477     | INVALID FORMAT\n2668    | PARAMETER COMBINATION INVALID/RESTRICTED\n4926    | INVALID DATA RECEIVED\n10661   | MAXIMUM NUMBER OF OCCURRENCES EXCEEDED \n32171   | MANDATORY DATA MISSING\n',
}
export const GETAirOffersReplyResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              data: Type.Array(FlightOfferSchema),
              dictionaries: Type.Optional(DictionariesSchema),
              meta: Type.Optional(CollectionMetaLinkSchema),
              warnings: Type.Optional(Type.Array(IssueSchema)),
            },
            {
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
                              arrival: {
                                at: '2021-02-02T00:30:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-01T19:15:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              duration: 'PT8H15M',
                              id: '1',
                              number: '13',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '788' },
                              arrival: {
                                at: '2021-02-02T23:30:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-02T22:05:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
                              arrival: {
                                at: '2021-02-06T02:50:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-05T23:15:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              duration: 'PT2H35M',
                              id: '5',
                              number: '867',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '789' },
                              arrival: {
                                at: '2021-02-06T18:15:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-06T06:55:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
                              arrival: {
                                at: '2021-02-02T00:30:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-01T19:15:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              duration: 'PT8H15M',
                              id: '1',
                              number: '13',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '788' },
                              arrival: {
                                at: '2021-02-02T23:30:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-02T22:05:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
                              arrival: {
                                at: '2021-02-05T20:00:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-05T16:25:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              duration: 'PT2H35M',
                              id: '7',
                              number: '869',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '788' },
                              arrival: {
                                at: '2021-02-06T13:00:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-06T02:00:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
                              arrival: {
                                at: '2021-02-01T19:15:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-01T14:00:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              duration: 'PT8H15M',
                              id: '3',
                              number: '3',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '788' },
                              arrival: {
                                at: '2021-02-01T23:30:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-01T22:05:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
                              arrival: {
                                at: '2021-02-06T02:50:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-05T23:15:00',
                                iataCode: 'DMK',
                                terminal: '1',
                              },
                              duration: 'PT2H35M',
                              id: '5',
                              number: '867',
                              numberOfStops: 0,
                              operating: { carrierCode: 'TR' },
                            },
                            {
                              aircraft: { code: '789' },
                              arrival: {
                                at: '2021-02-06T18:15:00',
                                iataCode: 'SYD',
                                terminal: '1',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'TR',
                              departure: {
                                at: '2021-02-06T06:55:00',
                                iataCode: 'SIN',
                                terminal: '1',
                              },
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
            },
          ),
        ),
      ),
    },
  },
  description: 'Successful Operation',
}
export const ReturnAirOffersResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              data: Type.Array(FlightOfferSchema),
              dictionaries: Type.Optional(DictionariesSchema),
              meta: Type.Optional(CollectionMetaSchema),
              warnings: Type.Optional(Type.Array(IssueSchema)),
            },
            {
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
                              arrival: {
                                at: '2020-08-02T13:10:00',
                                iataCode: 'LHR',
                                terminal: '5',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'BA',
                              departure: {
                                at: '2020-08-01T21:50:00',
                                iataCode: 'GIG',
                                terminal: '2',
                              },
                              duration: 'PT11H20M',
                              id: '1',
                              number: '248',
                              numberOfStops: 0,
                              operating: { carrierCode: 'BA' },
                            },
                            {
                              aircraft: { code: '321' },
                              arrival: {
                                at: '2020-08-02T18:45:00',
                                iataCode: 'MAD',
                                terminal: '4S',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'BA',
                              departure: {
                                at: '2020-08-02T15:15:00',
                                iataCode: 'LHR',
                                terminal: '5',
                              },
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
                              arrival: {
                                at: '2020-08-06T05:40:00',
                                iataCode: 'GRU',
                                terminal: '3',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'IB',
                              departure: {
                                at: '2020-08-05T23:55:00',
                                iataCode: 'MAD',
                                terminal: '4S',
                              },
                              duration: 'PT10H45M',
                              id: '5',
                              number: '6827',
                              numberOfStops: 0,
                              operating: { carrierCode: 'IB' },
                            },
                            {
                              aircraft: { code: '320' },
                              arrival: {
                                at: '2020-08-06T08:30:00',
                                iataCode: 'GIG',
                                terminal: '2',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'LA',
                              departure: {
                                at: '2020-08-06T07:30:00',
                                iataCode: 'GRU',
                                terminal: '2',
                              },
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
                              arrival: {
                                at: '2020-08-02T13:10:00',
                                iataCode: 'LHR',
                                terminal: '5',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'BA',
                              departure: {
                                at: '2020-08-01T21:50:00',
                                iataCode: 'GIG',
                                terminal: '2',
                              },
                              duration: 'PT11H20M',
                              id: '1',
                              number: '248',
                              numberOfStops: 0,
                              operating: { carrierCode: 'BA' },
                            },
                            {
                              aircraft: { code: '321' },
                              arrival: {
                                at: '2020-08-02T18:45:00',
                                iataCode: 'MAD',
                                terminal: '4S',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'BA',
                              departure: {
                                at: '2020-08-02T15:15:00',
                                iataCode: 'LHR',
                                terminal: '5',
                              },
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
                              arrival: {
                                at: '2020-08-06T05:40:00',
                                iataCode: 'GRU',
                                terminal: '3',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'IB',
                              departure: {
                                at: '2020-08-05T23:55:00',
                                iataCode: 'MAD',
                                terminal: '4S',
                              },
                              duration: 'PT10H45M',
                              id: '3',
                              number: '6827',
                              numberOfStops: 0,
                              operating: { carrierCode: 'IB' },
                            },
                            {
                              aircraft: { code: '321' },
                              arrival: {
                                at: '2020-08-06T14:00:00',
                                iataCode: 'GIG',
                                terminal: '2',
                              },
                              blacklistedInEU: false,
                              carrierCode: 'LA',
                              departure: {
                                at: '2020-08-06T13:00:00',
                                iataCode: 'GRU',
                                terminal: '2',
                              },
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
            },
          ),
        ),
      ),
    },
  },
  description: 'Successful Operation',
}
