import { t } from 'elysia'

export const AdditionalServiceTypeSchema = t.UnionEnum(
  ['CHECKED_BAGS', 'MEALS', 'SEATS', 'OTHER_SERVICES'],
  { example: 'CHECKED_BAGS', description: 'additional service type', default: undefined },
)

export const AircraftEntrySchema = t.Object(
  { key: t.Optional(t.String()) },
  { additionalProperties: t.String({ description: 'the manufacturer/model of aircraft' }) },
)

export const AircraftEquipmentSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9]{3}',
        example: '318',
        description: 'IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n',
      }),
    ),
  },
  { description: 'information related to the aircraft' },
)

export const BaggageAllowanceSchema = t.Object(
  {
    quantity: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Total number of units' }),
    ),
    weight: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description: 'Weight of the baggage allowance',
      }),
    ),
    weightUnit: t.Optional(
      t.String({ example: 'KG', description: 'Code to qualify unit as pounds or kilos' }),
    ),
  },
  { description: 'baggageAllowance' },
)

export const CarrierEntrySchema = t.Object(
  { key: t.Optional(t.String()) },
  { additionalProperties: t.String({ description: 'the carrier name' }) },
)

export const TravelClassSchema = t.UnionEnum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'], {
  example: 'PREMIUM_ECONOMY',
  description:
    'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
  default: undefined,
})

export const Co2EmissionSchema = t.Object({
  cabin: t.Optional(TravelClassSchema),
  weight: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 90,
      description: 'Weight of Co2 emitted for the concerned segment',
    }),
  ),
  weightUnit: t.Optional(
    t.String({ example: 'KG', description: 'Code to qualify unit as pounds or kilos' }),
  ),
})

export const CollectionMetaSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    oneWayCombinations: t.Optional(
      t.Array(
        t.Object(
          {
            flightOfferIds: t.Optional(t.Array(t.String())),
            originDestinationId: t.Optional(t.String()),
          },
          { title: 'oneWayCombinations' },
        ),
      ),
    ),
  },
  { title: 'Collection_Meta' },
)

export const CollectionMetaLinkSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    links: t.Optional(
      t.Object(
        {
          first: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
          last: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
          next: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
          previous: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
          self: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
          up: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://test.api.amadeus.com/v1/area/resources?...',
            }),
          ),
        },
        {
          example: { self: 'https://test.api.amadeus.com/v1/area/resources?param=value' },
          title: 'CollectionLinks',
        },
      ),
    ),
  },
  { title: 'Collection_Meta' },
)

export const CoverageSchema = t.UnionEnum(
  ['MOST_SEGMENTS', 'AT_LEAST_ONE_SEGMENT', 'ALL_SEGMENTS'],
  {
    example: 'MOST_SEGMENTS',
    description:
      'part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)',
    default: undefined,
  },
)

export const CurrencyEntrySchema = t.Object(
  { key: t.String({ example: 'Euro' }) },
  { additionalProperties: t.String({ example: 'EUR' }) },
)

export const DateTimeRangeSchema = t.Object(
  {
    date: t.Date({
      example: '2018-09-22',
      description:
        'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
    }),
    dateWindow: t.Optional(
      t.String({
        pattern: '^[MPI][1-3]D',
        example: 'I3D',
        description:
          'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      }),
    ),
    time: t.Optional(
      t.String({ example: '10:30:00', description: 'Local time. hh:mm:ss format, e.g 10:30:00' }),
    ),
    timeWindow: t.Optional(
      t.String({
        pattern: '^([1-9]|10|11|12)H',
        example: '2H',
        description:
          '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      }),
    ),
  },
  { title: 'dateTimeRange' },
)

export const LocationValueSchema = t.Object({
  cityCode: t.Optional(
    t.String({ example: 'PAR', description: 'City code associated to the airport' }),
  ),
  countryCode: t.Optional(t.String({ example: 'FR', description: 'Country code of the airport' })),
})

export const LocationEntrySchema = t.Object(
  { key: t.String() },
  { additionalProperties: LocationValueSchema },
)

export const DictionariesSchema = t.Object({
  aircraft: t.Optional(AircraftEntrySchema),
  carriers: t.Optional(CarrierEntrySchema),
  currencies: t.Optional(CurrencyEntrySchema),
  locations: t.Optional(LocationEntrySchema),
})

export const IssueSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'an application-specific error code',
    }),
  ),
  detail: t.Optional(t.String({ description: 'explanation of the error' })),
  source: t.Optional(
    t.Object(
      {
        example: t.Optional(
          t.String({ description: 'a string indicating an example of the right value' }),
        ),
        parameter: t.Optional(
          t.String({
            description: 'a string indicating which URI query parameter caused the issue',
          }),
        ),
        pointer: t.Optional(
          t.String({
            description:
              'a JSON Pointer [RFC6901] to the associated entity in the request document',
          }),
        ),
      },
      {
        maxProperties: 1,
        title: 'Issue_Source',
        description: 'an object containing references to the source of the error',
      },
    ),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the HTTP status code applicable to this error',
    }),
  ),
  title: t.Optional(t.String({ description: 'a short summary of the error' })),
})

export const Error400Schema = t.Object(
  { errors: t.Array(IssueSchema) },
  {
    example: {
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
  },
)

export const Error500Schema = t.Object(
  { errors: t.Array(IssueSchema) },
  { example: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] } },
)

export const ExtendedPricingOptionsSchema = t.Object(
  {
    includedCheckedBagsOnly: t.Optional(
      t.Boolean({
        example: true,
        description: 'If true, returns the flight-offers with included checked bags only',
      }),
    ),
  },
  { title: 'pricingOptions', description: 'fare filter options' },
)

export const FeeTypeSchema = t.UnionEnum(['TICKETING', 'FORM_OF_PAYMENT', 'SUPPLIER'], {
  example: 'TICKETING',
  description: 'type of fee',
  default: undefined,
})

export const FeeSchema = t.Object(
  { amount: t.Optional(t.String({ example: '332.70' })), type: t.Optional(FeeTypeSchema) },
  { description: 'a fee' },
)

export const TaxSchema = t.Object(
  {
    amount: t.Optional(t.String({ example: '332.70' })),
    code: t.Optional(t.String({ example: 'MX' })),
  },
  { description: 'a tax' },
)

export const PriceSchema = t.Object({
  base: t.Optional(t.String({ example: '632.70', description: 'Amount without taxes' })),
  currency: t.Optional(t.String({ example: 'USD' })),
  fees: t.Optional(t.Array(FeeSchema, { description: 'List of applicable fees' })),
  refundableTaxes: t.Optional(
    t.String({ example: '200.00', description: 'The amount of taxes which are refundable' }),
  ),
  taxes: t.Optional(t.Array(TaxSchema)),
  total: t.Optional(t.String({ example: '932.70', description: 'Total amount paid by the user' })),
})

export const ExtendedPriceSchema = t.Intersect(
  [
    t.Object({
      additionalServices: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(t.String({ example: '332.70' })),
              type: t.Optional(AdditionalServiceTypeSchema),
            },
            { title: 'AdditionalService' },
          ),
          { title: 'AdditionalServices' },
        ),
      ),
      billingCurrency: t.Optional(
        t.String({
          example: 'EUR',
          description: 'Currency of the payment. It may be different than the requested currency',
        }),
      ),
      grandTotal: t.Optional(
        t.String({
          example: '987.00',
          description:
            'Total amount paid by the user (including fees and selected additional services).',
        }),
      ),
      margin: t.Optional(
        t.String({
          example: '1.00',
          description:
            'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
        }),
      ),
    }),
    PriceSchema,
  ],
  { title: 'Price', description: 'price information' },
)

export const OriginalFlightEndPointSchema = t.Object(
  {
    iataCode: t.Optional(
      t.String({
        example: 'JFK',
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
      }),
    ),
    terminal: t.Optional(t.String({ example: 'T2', description: 'terminal name / number' })),
  },
  { description: 'departure or arrival information' },
)

export const FlightEndPointSchema = t.Intersect(
  [
    OriginalFlightEndPointSchema,
    t.Object({
      at: t.Optional(
        t.Date({
          example: '2017-10-23T20:00:00',
          description:
            'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        }),
      ),
    }),
  ],
  { title: 'FlightEndPoint', description: 'departure or arrival information' },
)

export const OperatingFlightSchema = t.Object(
  {
    carrierCode: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        example: 'DL',
        description: 'providing the airline / carrier code',
      }),
    ),
  },
  { description: 'information about the operating flight' },
)

export const OriginalFlightStopSchema = t.Object(
  {
    duration: t.Optional(
      t.String({
        example: 'PT2H10M',
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
      }),
    ),
    iataCode: t.Optional(
      t.String({
        example: 'JFK',
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
      }),
    ),
  },
  { description: 'details of stops for direct or change of gauge flights' },
)

export const FlightStopSchema = t.Intersect(
  [
    OriginalFlightStopSchema,
    t.Object({
      arrivalAt: t.Optional(
        t.Date({
          example: '2017-10-23T20:00:00',
          description:
            'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        }),
      ),
      departureAt: t.Optional(
        t.Date({
          example: '2017-10-23T20:00:00',
          description:
            'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
        }),
      ),
    }),
  ],
  { title: 'FlightStop', description: 'details of stops for direct or change of gauge flights' },
)

export const FlightSegmentSchema = t.Object(
  {
    aircraft: t.Optional(AircraftEquipmentSchema),
    arrival: t.Optional(FlightEndPointSchema),
    carrierCode: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        example: 'DL',
        description: 'providing the airline / carrier code',
      }),
    ),
    departure: t.Optional(FlightEndPointSchema),
    duration: t.Optional(
      t.String({
        example: 'PT2H10M',
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
      }),
    ),
    number: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 4,
        example: '212',
        description: 'the flight number as assigned by the carrier',
      }),
    ),
    operating: t.Optional(OperatingFlightSchema),
    stops: t.Optional(
      t.Array(FlightStopSchema, {
        description:
          'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
      }),
    ),
  },
  {
    description:
      'defining a flight segment; including both operating and marketing details when applicable',
  },
)

export const SegmentSchema = t.Intersect([
  t.Object({
    blacklistedInEU: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
      }),
    ),
    co2Emissions: t.Optional(
      t.Array(Co2EmissionSchema, { minItems: 1, description: 'Co2 informations' }),
    ),
    id: t.Optional(t.String({ example: 1, description: 'Id of the segment' })),
    numberOfStops: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 0, description: 'Number of stops' }),
    ),
  }),
  FlightSegmentSchema,
])

export const PricingOptionsFareTypeSchema = t.Array(
  t.UnionEnum(['PUBLISHED', 'NEGOTIATED', 'CORPORATE'], { default: undefined }),
  { example: ['PUBLISHED'], description: 'type of fare of the flight-offer' },
)

export const FlightOfferSourceSchema = t.Literal('GDS', {
  example: 'GDS',
  description: 'source of the flight offer',
})

export const ServiceNameSchema = t.UnionEnum(['PRIORITY_BOARDING', 'AIRPORT_CHECKIN'], {
  example: 'PRIORITY_BOARDING',
  description: 'type of service',
  default: undefined,
})

export const SliceDiceIndicatorSchema = t.UnionEnum(
  ['LOCAL_AVAILABILITY', 'SUB_OD_AVAILABILITY_1', 'SUB_OD_AVAILABILITY_2'],
  {
    description:
      'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
    default: undefined,
  },
)

export const TravelerPricingFareOptionSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'STANDARD',
    description:
      'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
    default: undefined,
  },
)

export const TravelerTypeSchema = t.UnionEnum(
  ['ADULT', 'CHILD', 'SENIOR', 'YOUNG', 'HELD_INFANT', 'SEATED_INFANT', 'STUDENT'],
  {
    example: 'ADULT',
    description:
      'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
    default: undefined,
  },
)

export const FlightOfferSchema = t.Object(
  {
    disablePricing: t.Optional(
      t.Boolean({
        example: false,
        description:
          'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
      }),
    ),
    id: t.String({ example: '1', description: 'Id of the flight offer' }),
    instantTicketingRequired: t.Optional(
      t.Boolean({
        example: false,
        description: 'If true, inform that a ticketing will be required at booking step.',
      }),
    ),
    itineraries: t.Optional(
      t.Array(
        t.Object(
          {
            duration: t.Optional(
              t.String({
                example: 'PT2H10M',
                description:
                  'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
              }),
            ),
            segments: t.Array(SegmentSchema, { minItems: 1, maxItems: 9, title: 'Segments' }),
          },
          { title: 'Itineraries' },
        ),
        { minItems: 1, maxItems: 250 },
      ),
    ),
    lastTicketingDate: t.Optional(
      t.String({
        example: '2018-06-19T00:00:00.000Z',
        description:
          'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
      }),
    ),
    nonHomogeneous: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
      }),
    ),
    numberOfBookableSeats: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 9,
        example: 9,
        description: 'Number of seats bookable in a single request. Can not be higher than 9.',
      }),
    ),
    oneWay: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
      }),
    ),
    paymentCardRequired: t.Optional(
      t.Boolean({
        example: false,
        description: 'If true, a payment card is mandatory to book this flight offer',
      }),
    ),
    price: t.Optional(ExtendedPriceSchema),
    pricingOptions: t.Optional(
      t.Object(
        {
          fareType: t.Optional(PricingOptionsFareTypeSchema),
          includedCheckedBagsOnly: t.Optional(
            t.Boolean({
              example: true,
              description: 'If true, returns the flight-offers with included checked bags only',
            }),
          ),
          noPenaltyFare: t.Optional(
            t.Boolean({
              example: true,
              description: 'If true, returns the flight-offers with no penalty fares only',
            }),
          ),
          noRestrictionFare: t.Optional(
            t.Boolean({
              example: true,
              description: 'If true, returns the flight-offers with no restriction fares only',
            }),
          ),
          refundableFare: t.Optional(
            t.Boolean({
              example: true,
              description: 'If true, returns the flight-offers with refundable fares only',
            }),
          ),
        },
        { title: 'PricingOptions' },
      ),
    ),
    source: t.Optional(FlightOfferSourceSchema),
    travelerPricings: t.Optional(
      t.Array(
        t.Object(
          {
            associatedAdultId: t.Optional(
              t.String({
                description:
                  'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
              }),
            ),
            fareDetailsBySegment: t.Array(
              t.Object(
                {
                  additionalServices: t.Optional(
                    t.Object(
                      {
                        chargeableCheckedBags: t.Optional(BaggageAllowanceSchema),
                        chargeableSeatNumber: t.Optional(
                          t.String({
                            pattern: '[1-9][0-9]{0,2}[A-Z]?',
                            example: '33D',
                            description: 'seat number',
                          }),
                        ),
                        otherServices: t.Optional(
                          t.Array(ServiceNameSchema, {
                            example: ['PRIORITY_BOARDING'],
                            description: 'Other services to add',
                          }),
                        ),
                      },
                      { title: 'AdditionalServicesRequest' },
                    ),
                  ),
                  allotmentDetails: t.Optional(
                    t.Object(
                      { tourName: t.Optional(t.String()), tourReference: t.Optional(t.String()) },
                      { title: 'AllotmentDetails' },
                    ),
                  ),
                  brandedFare: t.Optional(
                    t.String({
                      example: 'LIGHTONE',
                      description:
                        'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
                    }),
                  ),
                  cabin: t.Optional(TravelClassSchema),
                  class: t.Optional(
                    t.String({
                      pattern: '[A-Z]{1}',
                      example: 'A',
                      description:
                        'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                    }),
                  ),
                  fareBasis: t.Optional(
                    t.String({
                      pattern: '[[A-Z0-9]{1,18}',
                      example: 'ANNNNF4K',
                      description:
                        'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                    }),
                  ),
                  includedCheckedBags: t.Optional(BaggageAllowanceSchema),
                  isAllotment: t.Optional(
                    t.Boolean({
                      example: true,
                      description: 'True if the corresponding booking class is in an allotment',
                    }),
                  ),
                  segmentId: t.String({ example: '1', description: 'Id of the segment' }),
                  sliceDiceIndicator: t.Optional(SliceDiceIndicatorSchema),
                },
                { title: 'FareDetailsBySegment', description: 'Fare details of the segment' },
              ),
              { minItems: 1, maxItems: 18 },
            ),
            fareOption: TravelerPricingFareOptionSchema,
            price: t.Optional(PriceSchema),
            travelerId: t.String({ example: '1', description: 'Id of the traveler' }),
            travelerType: TravelerTypeSchema,
          },
          { title: 'TravelerPricing' },
        ),
        {
          minItems: 1,
          maxItems: 18,
          title: 'TravelerPricings',
          description: 'Fare information for each traveler/segment',
        },
      ),
    ),
    type: t.String({ example: 'flight-offer', description: 'the resource name' }),
    validatingAirlineCodes: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 9,
        example: ['AF'],
        description: 'This option ensures that the system will only consider these airlines.',
      }),
    ),
  },
  { title: 'Flight-offer' },
)

export const OriginDestinationSchema = t.Object({
  alternativeDestinationsCodes: t.Optional(
    t.Array(t.String({ title: 'code' }), {
      minItems: 1,
      maxItems: 2,
      description:
        'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    }),
  ),
  alternativeOriginsCodes: t.Optional(
    t.Array(t.String({ title: 'code' }), {
      minItems: 1,
      maxItems: 2,
      example: ['LON', 'MUC'],
      description:
        'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    }),
  ),
  arrivalDateTimeRange: t.Optional(DateTimeRangeSchema),
  departureDateTimeRange: t.Optional(DateTimeRangeSchema),
  destinationLocationCode: t.Optional(
    t.String({
      example: 'NYC',
      description:
        'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    }),
  ),
  destinationRadius: t.Optional(
    t.Number({
      example: 200,
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
    }),
  ),
  excludedConnectionPoints: t.Optional(
    t.Array(t.String({ title: 'code' }), {
      minItems: 1,
      maxItems: 3,
      example: ['MRS'],
      description:
        'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
    }),
  ),
  id: t.Optional(t.String({ example: 1 })),
  includedConnectionPoints: t.Optional(
    t.Array(t.String({ title: 'code' }), {
      minItems: 1,
      maxItems: 2,
      example: ['MRS'],
      description:
        'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
    }),
  ),
  originLocationCode: t.Optional(
    t.String({
      example: 'PAR',
      description:
        'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    }),
  ),
  originRadius: t.Optional(
    t.Number({
      example: 200,
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
    }),
  ),
})

export const SearchCriteriaSchema = t.Object({
  addOneWayOffers: t.Optional(
    t.Boolean({
      example: true,
      description: 'This option allows activate the one-way combinable feature',
    }),
  ),
  additionalInformation: t.Optional(
    t.Object(
      {
        brandedFares: t.Optional(
          t.Boolean({
            example: true,
            description:
              'If true, returns the fare family name for each flight-offer which supports fare family',
          }),
        ),
        chargeableCheckedBags: t.Optional(
          t.Boolean({
            example: true,
            description:
              'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
          }),
        ),
      },
      { title: 'AdditionalInformation' },
    ),
  ),
  allowAlternativeFareOptions: t.Optional(
    t.Boolean({
      example: true,
      description:
        'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
    }),
  ),
  excludeAllotments: t.Optional(
    t.Boolean({
      example: false,
      description:
        'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
    }),
  ),
  flightFilters: t.Optional(
    t.Object(
      {
        busSegmentAllowed: t.Optional(
          t.Boolean({
            example: true,
            description: 'This flag enable/disable filtering of bus segment',
          }),
        ),
        cabinRestrictions: t.Optional(
          t.Array(
            t.Object(
              {
                cabin: t.Optional(TravelClassSchema),
                coverage: t.Optional(CoverageSchema),
                originDestinationIds: t.Optional(
                  t.Array(t.String(), {
                    example: [1, 2],
                    title: 'originDestinationIds',
                    description:
                      'The list of originDestination identifiers for which the cabinRestriction applies',
                  }),
                ),
              },
              { title: 'CabinRestriction' },
            ),
            {
              minItems: 1,
              maxItems: 6,
              title: 'CabinRestrictions',
              description: 'Restriction towards cabins.',
            },
          ),
        ),
        carrierRestrictions: t.Optional(
          t.Object(
            {
              blacklistedInEUAllowed: t.Optional(
                t.Boolean({
                  description:
                    'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
                }),
              ),
              excludedCarrierCodes: t.Optional(
                t.Array(t.String(), {
                  minItems: 1,
                  maxItems: 99,
                  description:
                    'This option ensures that the system will only consider these airlines.',
                }),
              ),
              includedCarrierCodes: t.Optional(
                t.Array(t.String(), {
                  minItems: 1,
                  maxItems: 99,
                  description:
                    'This option ensures that the system will only consider these airlines.',
                }),
              ),
            },
            { title: 'CarrierRestrictions', description: 'Restriction towards carriers.' },
          ),
        ),
        connectionRestriction: t.Optional(
          t.Object(
            {
              airportChangeAllowed: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Allow to change airport during connection',
                }),
              ),
              maxNumberOfConnections: t.Optional(
                t.Number({
                  example: 2,
                  description:
                    'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
                }),
              ),
              technicalStopsAllowed: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'This option allows the single segment to have one or more intermediate stops (technical stops).',
                }),
              ),
            },
            {
              title: 'ConnectionRestriction',
              description: 'Restriction towards number of connections.',
            },
          ),
        ),
        crossBorderAllowed: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
          }),
        ),
        maxFlightTime: t.Optional(
          t.Number({
            example: 200,
            description:
              'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
          }),
        ),
        moreOvernightsAllowed: t.Optional(
          t.Boolean({
            example: false,
            description:
              'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
          }),
        ),
        railSegmentAllowed: t.Optional(
          t.Boolean({
            example: true,
            description: 'This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)',
          }),
        ),
        returnToDepartureAirport: t.Optional(
          t.Boolean({
            example: false,
            description:
              'This option force to retrieve flight-offer with a departure and a return in the same airport',
          }),
        ),
      },
      { title: 'FlightFilters' },
    ),
  ),
  maxFlightOffers: t.Optional(
    t.Number({
      example: 250,
      description: 'Maximum number of flight offers returned (Max 250)',
      default: 250,
    }),
  ),
  maxPrice: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
    }),
  ),
  oneFlightOfferPerDay: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
    }),
  ),
  pricingOptions: t.Optional(ExtendedPricingOptionsSchema),
})

export const TravelerSchema = t.Object({
  associatedAdultId: t.Optional(
    t.String({
      description:
        'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
    }),
  ),
  id: t.String({ example: 1 }),
  travelerType: TravelerTypeSchema,
})

export const GetFlightOffersQuerySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        example: 'EUR',
        description:
          'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
      }),
    ),
    originDestinations: t.Array(OriginDestinationSchema, {
      minItems: 1,
      maxItems: 6,
      title: 'originDestinations',
      description:
        'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
    }),
    searchCriteria: t.Optional(SearchCriteriaSchema),
    sources: t.Array(FlightOfferSourceSchema, {
      minItems: 1,
      title: 'sources',
      description:
        'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
    }),
    travelers: t.Array(TravelerSchema, { minItems: 1, maxItems: 18, title: 'travelers' }),
  },
  {
    example: {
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
    title: 'getFlightOffersQuery',
  },
)
