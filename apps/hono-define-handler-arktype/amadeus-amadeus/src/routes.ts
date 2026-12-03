import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdditionalServiceTypeSchema = type(
  "'CHECKED_BAGS' | 'MEALS' | 'SEATS' | 'OTHER_SERVICES'",
).describe('additional service type')

export type AdditionalServiceType = typeof AdditionalServiceTypeSchema.infer

export const AircraftEntrySchema = type({ 'key?': 'string' }).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['key'].includes(key) ||
      type('string').describe('the manufacturer/model of aircraft').allows(value),
  ),
)

export type AircraftEntry = typeof AircraftEntrySchema.infer

export const AircraftEquipmentSchema = type({
  'code?': type('string')
    .and(/[a-zA-Z0-9]{3}/)
    .describe('IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n'),
}).describe('information related to the aircraft')

export type AircraftEquipment = typeof AircraftEquipmentSchema.infer

export const BaggageAllowanceSchema = type({
  'quantity?': type('number.integer').describe('Total number of units'),
  'weight?': type('number.integer').describe('Weight of the baggage allowance'),
  'weightUnit?': type('string').describe('Code to qualify unit as pounds or kilos'),
}).describe('baggageAllowance')

export type BaggageAllowance = typeof BaggageAllowanceSchema.infer

export const CarrierEntrySchema = type({ 'key?': 'string' }).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['key'].includes(key) || type('string').describe('the carrier name').allows(value),
  ),
)

export type CarrierEntry = typeof CarrierEntrySchema.infer

export const TravelClassSchema = type(
  "'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'",
).describe(
  'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
)

export type TravelClass = typeof TravelClassSchema.infer

export const Co2EmissionSchema = type({
  'cabin?': TravelClassSchema,
  'weight?': type('number.integer').describe('Weight of Co2 emitted for the concerned segment'),
  'weightUnit?': type('string').describe('Code to qualify unit as pounds or kilos'),
})

export type Co2Emission = typeof Co2EmissionSchema.infer

export const CollectionMetaSchema = type({
  'count?': 'number.integer',
  'oneWayCombinations?': type(
    type({ 'flightOfferIds?': 'string[]', 'originDestinationId?': 'string' }),
  ).array(),
})

export type CollectionMeta = typeof CollectionMetaSchema.infer

export const CollectionMetaLinkSchema = type({
  'count?': 'number.integer',
  'links?': type({
    'first?': 'string.url',
    'last?': 'string.url',
    'next?': 'string.url',
    'previous?': 'string.url',
    'self?': 'string.url',
    'up?': 'string.url',
  }),
})

export type CollectionMetaLink = typeof CollectionMetaLinkSchema.infer

export const CoverageSchema = type(
  "'MOST_SEGMENTS' | 'AT_LEAST_ONE_SEGMENT' | 'ALL_SEGMENTS'",
).describe('part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)')

export type Coverage = typeof CoverageSchema.infer

export const CurrencyEntrySchema = type({ key: 'string' }).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['key'].includes(key) || type('string').allows(value),
  ),
)

export type CurrencyEntry = typeof CurrencyEntrySchema.infer

export const DateTimeRangeSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
  ),
  'dateWindow?': type('string')
    .and(/^[MPI][1-3]D/)
    .describe(
      'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
    ),
  'time?': type('string').describe('Local time. hh:mm:ss format, e.g 10:30:00'),
  'timeWindow?': type('string')
    .and(/^([1-9]|10|11|12)H/)
    .describe(
      '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
    ),
})

export type DateTimeRange = typeof DateTimeRangeSchema.infer

export const LocationValueSchema = type({
  'cityCode?': type('string').describe('City code associated to the airport'),
  'countryCode?': type('string').describe('Country code of the airport'),
})

export type LocationValue = typeof LocationValueSchema.infer

export const LocationEntrySchema = type({ key: 'string' }).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['key'].includes(key) || LocationValueSchema.allows(value),
  ),
)

export type LocationEntry = typeof LocationEntrySchema.infer

export const DictionariesSchema = type({
  'aircraft?': AircraftEntrySchema,
  'carriers?': CarrierEntrySchema,
  'currencies?': CurrencyEntrySchema,
  'locations?': LocationEntrySchema,
})

export type Dictionaries = typeof DictionariesSchema.infer

export const IssueSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('an application-specific error code'),
  'detail?': type('string').describe('explanation of the error'),
  'source?': type({
    'example?': type('string').describe('a string indicating an example of the right value'),
    'parameter?': type('string').describe(
      'a string indicating which URI query parameter caused the issue',
    ),
    'pointer?': type('string').describe(
      'a JSON Pointer [RFC6901] to the associated entity in the request document',
    ),
  })
    .narrow((data) => Object.keys(data).length <= 1)
    .describe('an object containing references to the source of the error'),
  'status?': type('number.integer').describe('the HTTP status code applicable to this error'),
  'title?': type('string').describe('a short summary of the error'),
})

export type Issue = typeof IssueSchema.infer

export const Error400Schema = type({ errors: type(IssueSchema).array() })

export type Error400 = typeof Error400Schema.infer

export const Error500Schema = type({ errors: type(IssueSchema).array() })

export type Error500 = typeof Error500Schema.infer

export const ExtendedPricingOptionsSchema = type({
  'includedCheckedBagsOnly?': type('boolean').describe(
    'If true, returns the flight-offers with included checked bags only',
  ),
}).describe('fare filter options')

export type ExtendedPricingOptions = typeof ExtendedPricingOptionsSchema.infer

export const FeeTypeSchema = type("'TICKETING' | 'FORM_OF_PAYMENT' | 'SUPPLIER'").describe(
  'type of fee',
)

export type FeeType = typeof FeeTypeSchema.infer

export const FeeSchema = type({ 'amount?': 'string', 'type?': FeeTypeSchema }).describe('a fee')

export type Fee = typeof FeeSchema.infer

export const TaxSchema = type({ 'amount?': 'string', 'code?': 'string' }).describe('a tax')

export type Tax = typeof TaxSchema.infer

export const PriceSchema = type({
  'base?': type('string').describe('Amount without taxes'),
  'currency?': 'string',
  'fees?': type(FeeSchema).array().describe('List of applicable fees'),
  'refundableTaxes?': type('string').describe('The amount of taxes which are refundable'),
  'taxes?': type(TaxSchema).array(),
  'total?': type('string').describe('Total amount paid by the user'),
})

export type Price = typeof PriceSchema.infer

export const ExtendedPriceSchema = type(
  type({
    'additionalServices?': type(
      type({ 'amount?': 'string', 'type?': AdditionalServiceTypeSchema }),
    ).array(),
    'billingCurrency?': type('string').describe(
      'Currency of the payment. It may be different than the requested currency',
    ),
    'grandTotal?': type('string').describe(
      'Total amount paid by the user (including fees and selected additional services).',
    ),
    'margin?': type('string').describe(
      'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
    ),
  }),
)
  .and(PriceSchema)
  .describe('price information')

export type ExtendedPrice = typeof ExtendedPriceSchema.infer

export const OriginalFlightEndPointSchema = type({
  'iataCode?': type('string').describe(
    '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
  ),
  'terminal?': type('string').describe('terminal name / number'),
}).describe('departure or arrival information')

export type OriginalFlightEndPoint = typeof OriginalFlightEndPointSchema.infer

export const FlightEndPointSchema = type(OriginalFlightEndPointSchema)
  .and(
    type({
      'at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
      ),
    }),
  )
  .describe('departure or arrival information')

export type FlightEndPoint = typeof FlightEndPointSchema.infer

export const OperatingFlightSchema = type({
  'carrierCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('providing the airline / carrier code'),
}).describe('information about the operating flight')

export type OperatingFlight = typeof OperatingFlightSchema.infer

export const OriginalFlightStopSchema = type({
  'duration?': type('string').describe(
    'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
  ),
  'iataCode?': type('string').describe(
    '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
  ),
}).describe('details of stops for direct or change of gauge flights')

export type OriginalFlightStop = typeof OriginalFlightStopSchema.infer

export const FlightStopSchema = type(OriginalFlightStopSchema)
  .and(
    type({
      'arrivalAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
      ),
      'departureAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
      ),
    }),
  )
  .describe('details of stops for direct or change of gauge flights')

export type FlightStop = typeof FlightStopSchema.infer

export const FlightSegmentSchema = type({
  'aircraft?': AircraftEquipmentSchema,
  'arrival?': FlightEndPointSchema,
  'carrierCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('providing the airline / carrier code'),
  'departure?': FlightEndPointSchema,
  'duration?': type('string').describe(
    'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
  ),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('the flight number as assigned by the carrier'),
  'operating?': OperatingFlightSchema,
  'stops?': type(FlightStopSchema)
    .array()
    .describe(
      'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
    ),
}).describe(
  'defining a flight segment; including both operating and marketing details when applicable',
)

export type FlightSegment = typeof FlightSegmentSchema.infer

export const SegmentSchema = type(
  type({
    'blacklistedInEU?': type('boolean').describe(
      'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
    ),
    'co2Emissions?': type(type(Co2EmissionSchema).array())
      .and(type('unknown[] >= 1'))
      .describe('Co2 informations'),
    'id?': type('string').describe('Id of the segment'),
    'numberOfStops?': type('number.integer').describe('Number of stops'),
  }),
).and(FlightSegmentSchema)

export type Segment = typeof SegmentSchema.infer

export const PricingOptionsFareTypeSchema = type("'PUBLISHED' | 'NEGOTIATED' | 'CORPORATE'")
  .array()
  .describe('type of fare of the flight-offer')

export type PricingOptionsFareType = typeof PricingOptionsFareTypeSchema.infer

export const FlightOfferSourceSchema = type("'GDS'").describe('source of the flight offer')

export type FlightOfferSource = typeof FlightOfferSourceSchema.infer

export const ServiceNameSchema = type("'PRIORITY_BOARDING' | 'AIRPORT_CHECKIN'").describe(
  'type of service',
)

export type ServiceName = typeof ServiceNameSchema.infer

export const SliceDiceIndicatorSchema = type(
  "'LOCAL_AVAILABILITY' | 'SUB_OD_AVAILABILITY_1' | 'SUB_OD_AVAILABILITY_2'",
).describe(
  'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
)

export type SliceDiceIndicator = typeof SliceDiceIndicatorSchema.infer

export const TravelerPricingFareOptionSchema = type(
  "'STANDARD' | 'INCLUSIVE_TOUR' | 'SPANISH_MELILLA_RESIDENT' | 'SPANISH_CEUTA_RESIDENT' | 'SPANISH_CANARY_RESIDENT' | 'SPANISH_BALEARIC_RESIDENT' | 'AIR_FRANCE_METROPOLITAN_DISCOUNT_PASS' | 'AIR_FRANCE_DOM_DISCOUNT_PASS' | 'AIR_FRANCE_COMBINED_DISCOUNT_PASS' | 'AIR_FRANCE_FAMILY' | 'ADULT_WITH_COMPANION' | 'COMPANION'",
).describe(
  'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
)

export type TravelerPricingFareOption = typeof TravelerPricingFareOptionSchema.infer

export const TravelerTypeSchema = type(
  "'ADULT' | 'CHILD' | 'SENIOR' | 'YOUNG' | 'HELD_INFANT' | 'SEATED_INFANT' | 'STUDENT'",
).describe(
  'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
)

export type TravelerType = typeof TravelerTypeSchema.infer

export const FlightOfferSchema = type({
  'disablePricing?': type('boolean').describe(
    'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
  ),
  id: type('string').describe('Id of the flight offer'),
  'instantTicketingRequired?': type('boolean').describe(
    'If true, inform that a ticketing will be required at booking step.',
  ),
  'itineraries?': type(
    type(
      type({
        'duration?': type('string').describe(
          'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
        ),
        segments: type(type(SegmentSchema).array()).and(type('1 <= unknown[] <= 9')),
      }),
    ).array(),
  ).and(type('1 <= unknown[] <= 250')),
  'lastTicketingDate?': type('string').describe(
    'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
  ),
  'nonHomogeneous?': type('boolean').describe(
    'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
  ),
  'numberOfBookableSeats?': type('number >= 1 & number <= 9').describe(
    'Number of seats bookable in a single request. Can not be higher than 9.',
  ),
  'oneWay?': type('boolean').describe(
    'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
  ),
  'paymentCardRequired?': type('boolean').describe(
    'If true, a payment card is mandatory to book this flight offer',
  ),
  'price?': ExtendedPriceSchema,
  'pricingOptions?': type({
    'fareType?': PricingOptionsFareTypeSchema,
    'includedCheckedBagsOnly?': type('boolean').describe(
      'If true, returns the flight-offers with included checked bags only',
    ),
    'noPenaltyFare?': type('boolean').describe(
      'If true, returns the flight-offers with no penalty fares only',
    ),
    'noRestrictionFare?': type('boolean').describe(
      'If true, returns the flight-offers with no restriction fares only',
    ),
    'refundableFare?': type('boolean').describe(
      'If true, returns the flight-offers with refundable fares only',
    ),
  }),
  'source?': FlightOfferSourceSchema,
  'travelerPricings?': type(
    type(
      type({
        'associatedAdultId?': type('string').describe(
          'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
        ),
        fareDetailsBySegment: type(
          type(
            type({
              'additionalServices?': type({
                'chargeableCheckedBags?': BaggageAllowanceSchema,
                'chargeableSeatNumber?': type('string')
                  .and(/[1-9][0-9]{0,2}[A-Z]?/)
                  .describe('seat number'),
                'otherServices?': type(ServiceNameSchema).array().describe('Other services to add'),
              }),
              'allotmentDetails?': type({ 'tourName?': 'string', 'tourReference?': 'string' }),
              'brandedFare?': type('string').describe(
                'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
              ),
              'cabin?': TravelClassSchema,
              'class?': type('string')
                .and(/[A-Z]{1}/)
                .describe(
                  'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                ),
              'fareBasis?': type('string')
                .and(/[[A-Z0-9]{1,18}/)
                .describe(
                  'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                ),
              'includedCheckedBags?': BaggageAllowanceSchema,
              'isAllotment?': type('boolean').describe(
                'True if the corresponding booking class is in an allotment',
              ),
              segmentId: type('string').describe('Id of the segment'),
              'sliceDiceIndicator?': SliceDiceIndicatorSchema,
            }).describe('Fare details of the segment'),
          ).array(),
        ).and(type('1 <= unknown[] <= 18')),
        fareOption: TravelerPricingFareOptionSchema,
        'price?': PriceSchema,
        travelerId: type('string').describe('Id of the traveler'),
        travelerType: TravelerTypeSchema,
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 18'))
    .describe('Fare information for each traveler/segment'),
  type: type('string').describe('the resource name'),
  'validatingAirlineCodes?': type('string[]')
    .and(type('1 <= unknown[] <= 9'))
    .describe('This option ensures that the system will only consider these airlines.'),
})

export type FlightOffer = typeof FlightOfferSchema.infer

export const OriginDestinationSchema = type({
  'alternativeDestinationsCodes?': type('string[]')
    .and(type('1 <= unknown[] <= 2'))
    .describe(
      'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    ),
  'alternativeOriginsCodes?': type('string[]')
    .and(type('1 <= unknown[] <= 2'))
    .describe(
      'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    ),
  'arrivalDateTimeRange?': DateTimeRangeSchema,
  'departureDateTimeRange?': DateTimeRangeSchema,
  'destinationLocationCode?': type('string').describe(
    'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
  ),
  'destinationRadius?': type('number').describe(
    'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
  ),
  'excludedConnectionPoints?': type('string[]')
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
    ),
  'id?': 'string',
  'includedConnectionPoints?': type('string[]')
    .and(type('1 <= unknown[] <= 2'))
    .describe(
      'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
    ),
  'originLocationCode?': type('string').describe(
    'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
  ),
  'originRadius?': type('number').describe(
    'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
  ),
})

export type OriginDestination = typeof OriginDestinationSchema.infer

export const SearchCriteriaSchema = type({
  'addOneWayOffers?': type('boolean').describe(
    'This option allows activate the one-way combinable feature',
  ),
  'additionalInformation?': type({
    'brandedFares?': type('boolean').describe(
      'If true, returns the fare family name for each flight-offer which supports fare family',
    ),
    'chargeableCheckedBags?': type('boolean').describe(
      'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
    ),
  }),
  'allowAlternativeFareOptions?': type('boolean').describe(
    'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
  ),
  'excludeAllotments?': type('boolean').describe(
    'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
  ),
  'flightFilters?': type({
    'busSegmentAllowed?': type('boolean').describe(
      'This flag enable/disable filtering of bus segment',
    ),
    'cabinRestrictions?': type(
      type(
        type({
          'cabin?': TravelClassSchema,
          'coverage?': CoverageSchema,
          'originDestinationIds?': type('string[]').describe(
            'The list of originDestination identifiers for which the cabinRestriction applies',
          ),
        }),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 6'))
      .describe('Restriction towards cabins.'),
    'carrierRestrictions?': type({
      'blacklistedInEUAllowed?': type('boolean').describe(
        'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
      ),
      'excludedCarrierCodes?': type('string[]')
        .and(type('1 <= unknown[] <= 99'))
        .describe('This option ensures that the system will only consider these airlines.'),
      'includedCarrierCodes?': type('string[]')
        .and(type('1 <= unknown[] <= 99'))
        .describe('This option ensures that the system will only consider these airlines.'),
    }).describe('Restriction towards carriers.'),
    'connectionRestriction?': type({
      'airportChangeAllowed?': type('boolean').describe(
        'Allow to change airport during connection',
      ),
      'maxNumberOfConnections?': type('number').describe(
        'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
      ),
      'technicalStopsAllowed?': type('boolean').describe(
        'This option allows the single segment to have one or more intermediate stops (technical stops).',
      ),
    }).describe('Restriction towards number of connections.'),
    'crossBorderAllowed?': type('boolean').describe(
      'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
    ),
    'maxFlightTime?': type('number').describe(
      'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
    ),
    'moreOvernightsAllowed?': type('boolean').describe(
      'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
    ),
    'railSegmentAllowed?': type('boolean').describe(
      'This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)',
    ),
    'returnToDepartureAirport?': type('boolean').describe(
      'This option force to retrieve flight-offer with a departure and a return in the same airport',
    ),
  }),
  'maxFlightOffers?': type('number').describe('Maximum number of flight offers returned (Max 250)'),
  'maxPrice?': type('number.integer').describe(
    'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
  ),
  'oneFlightOfferPerDay?': type('boolean').describe(
    'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
  ),
  'pricingOptions?': ExtendedPricingOptionsSchema,
})

export type SearchCriteria = typeof SearchCriteriaSchema.infer

export const TravelerSchema = type({
  'associatedAdultId?': type('string').describe(
    'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
  ),
  id: 'string',
  travelerType: TravelerTypeSchema,
})

export type Traveler = typeof TravelerSchema.infer

export const GetFlightOffersQuerySchema = type({
  'currencyCode?': type('string').describe(
    'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
  ),
  originDestinations: type(type(OriginDestinationSchema).array())
    .and(type('1 <= unknown[] <= 6'))
    .describe(
      'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
    ),
  'searchCriteria?': SearchCriteriaSchema,
  sources: type(type(FlightOfferSourceSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
    ),
  travelers: type(type(TravelerSchema).array()).and(type('1 <= unknown[] <= 18')),
})

export type GetFlightOffersQuery = typeof GetFlightOffersQuerySchema.infer

export const GetOverrideParamsSchema = type('string')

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
      schema: type({
        data: type(FlightOfferSchema).array(),
        'dictionaries?': DictionariesSchema,
        'meta?': CollectionMetaLinkSchema,
        'warnings?': type(IssueSchema).array(),
      }),
    },
  },
  description: 'Successful Operation',
}
export const ReturnAirOffersResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: type({
        data: type(FlightOfferSchema).array(),
        'dictionaries?': DictionariesSchema,
        'meta?': CollectionMetaSchema,
        'warnings?': type(IssueSchema).array(),
      }),
    },
  },
  description: 'Successful Operation',
}

export const getShoppingFlightOffersHandler = defineHandler({
  query: {
    '~standard': type({
      originLocationCode: type('string').and(/[A-Z]{3}/),
      destinationLocationCode: type('string').and(/[A-Z]{3}/),
      departureDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'returnDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      adults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9'),
      'children?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9'),
      'infants?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9'),
      'travelClass?': "'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'",
      'includedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
      'excludedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
      'nonStop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currencyCode?': type('string').and(/[A-Z]{3}/),
      'maxPrice?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(FlightOfferSchema).array(),
      'dictionaries?': DictionariesSchema,
      'meta?': CollectionMetaLinkSchema,
      'warnings?': type(IssueSchema).array(),
    })['~standard'],
  },
})

export const postShoppingFlightOffersHandler = defineHandler({
  header: { '~standard': type({ 'x-http-method-override': 'string' })['~standard'] },
  json: { '~standard': GetFlightOffersQuerySchema['~standard'] },
  response: {
    '~standard': type({
      data: type(FlightOfferSchema).array(),
      'dictionaries?': DictionariesSchema,
      'meta?': CollectionMetaSchema,
      'warnings?': type(IssueSchema).array(),
    })['~standard'],
  },
})
