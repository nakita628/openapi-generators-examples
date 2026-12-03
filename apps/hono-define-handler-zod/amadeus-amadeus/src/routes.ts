import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdditionalServiceTypeSchema = z
  .enum(['CHECKED_BAGS', 'MEALS', 'SEATS', 'OTHER_SERVICES'])
  .meta({ description: 'additional service type', examples: ['CHECKED_BAGS'] })

export type AdditionalServiceType = z.infer<typeof AdditionalServiceTypeSchema>

export const AircraftEntrySchema = z
  .looseObject({ key: z.string().exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        z.string().meta({ description: 'the manufacturer/model of aircraft' }).safeParse(value)
          .success,
    ),
  )

export type AircraftEntry = z.infer<typeof AircraftEntrySchema>

export const AircraftEquipmentSchema = z
  .object({
    code: z
      .string()
      .regex(/[a-zA-Z0-9]{3}/)
      .meta({
        description: 'IATA aircraft code (http://www.flugzeuginfo.net/table_accodes_iata_en.php)\n',
        examples: ['318'],
      })
      .exactOptional(),
  })
  .meta({ description: 'information related to the aircraft' })

export type AircraftEquipment = z.infer<typeof AircraftEquipmentSchema>

export const BaggageAllowanceSchema = z
  .object({
    quantity: z
      .int()
      .meta({ description: 'Total number of units', examples: [1] })
      .exactOptional(),
    weight: z
      .int()
      .meta({ description: 'Weight of the baggage allowance', examples: [20] })
      .exactOptional(),
    weightUnit: z
      .string()
      .meta({ description: 'Code to qualify unit as pounds or kilos', examples: ['KG'] })
      .exactOptional(),
  })
  .meta({ description: 'baggageAllowance' })

export type BaggageAllowance = z.infer<typeof BaggageAllowanceSchema>

export const CarrierEntrySchema = z
  .looseObject({ key: z.string().exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        z.string().meta({ description: 'the carrier name' }).safeParse(value).success,
    ),
  )

export type CarrierEntry = z.infer<typeof CarrierEntrySchema>

export const TravelClassSchema = z
  .enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'])
  .meta({
    description:
      'quality of service offered in the cabin where the seat is located in this flight. Economy, premium economy, business or first class',
    examples: ['PREMIUM_ECONOMY'],
  })

export type TravelClass = z.infer<typeof TravelClassSchema>

export const Co2EmissionSchema = z.object({
  cabin: TravelClassSchema.exactOptional(),
  weight: z
    .int()
    .meta({ description: 'Weight of Co2 emitted for the concerned segment', examples: [90] })
    .exactOptional(),
  weightUnit: z
    .string()
    .meta({ description: 'Code to qualify unit as pounds or kilos', examples: ['KG'] })
    .exactOptional(),
})

export type Co2Emission = z.infer<typeof Co2EmissionSchema>

export const CollectionMetaSchema = z.object({
  count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  oneWayCombinations: z
    .array(
      z.object({
        flightOfferIds: z.array(z.string()).exactOptional(),
        originDestinationId: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type CollectionMeta = z.infer<typeof CollectionMetaSchema>

export const CollectionMetaLinkSchema = z.object({
  count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  links: z
    .object({
      first: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
      last: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
      next: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
      previous: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
      self: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
      up: z
        .url()
        .meta({ examples: ['https://test.api.amadeus.com/v1/area/resources?...'] })
        .exactOptional(),
    })
    .meta({ examples: [{ self: 'https://test.api.amadeus.com/v1/area/resources?param=value' }] })
    .exactOptional(),
})

export type CollectionMetaLink = z.infer<typeof CollectionMetaLinkSchema>

export const CoverageSchema = z
  .enum(['MOST_SEGMENTS', 'AT_LEAST_ONE_SEGMENT', 'ALL_SEGMENTS'])
  .meta({
    description:
      'part of the trip covered by the travel class restriction (ALL_SEGMENTS if ommited)',
    examples: ['MOST_SEGMENTS'],
  })

export type Coverage = z.infer<typeof CoverageSchema>

export const CurrencyEntrySchema = z
  .looseObject({ key: z.string().meta({ examples: ['Euro'] }) })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['key'].includes(key) ||
        z
          .string()
          .meta({ examples: ['EUR'] })
          .safeParse(value).success,
    ),
  )

export type CurrencyEntry = z.infer<typeof CurrencyEntrySchema>

export const DateTimeRangeSchema = z.object({
  date: z.iso
    .date()
    .meta({
      description:
        'Dates are specified in the [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-DD format, e.g. 2018-12-25',
      examples: ['2018-09-22'],
    }),
  dateWindow: z
    .string()
    .regex(/^[MPI][1-3]D/)
    .meta({
      description:
        'Either 1, 2 or 3 extra days around the local date (IxD for +/- x days - Ex: I3D), Either 1 to 3 days after the local date (PxD for +x days - Ex: P3D), or 1 to 3 days before the local date (MxD for -x days - Ex: M3D)\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      examples: ['I3D'],
    })
    .exactOptional(),
  time: z
    .string()
    .meta({ description: 'Local time. hh:mm:ss format, e.g 10:30:00', examples: ['10:30:00'] })
    .exactOptional(),
  timeWindow: z
    .string()
    .regex(/^([1-9]|10|11|12)H/)
    .meta({
      description:
        '1 to 12 hours around (both +and -) the local time. Possibly limited by the number of extra days when specified, i.e.  in some situations, it may not be used to exceed the maximum date range. [1-12]H format, e.g. 6H\n\nCan not be combined with "originRadius" or "destinationRadius".\n',
      examples: ['2H'],
    })
    .exactOptional(),
})

export type DateTimeRange = z.infer<typeof DateTimeRangeSchema>

export const LocationValueSchema = z.object({
  cityCode: z
    .string()
    .meta({ description: 'City code associated to the airport', examples: ['PAR'] })
    .exactOptional(),
  countryCode: z
    .string()
    .meta({ description: 'Country code of the airport', examples: ['FR'] })
    .exactOptional(),
})

export type LocationValue = z.infer<typeof LocationValueSchema>

export const LocationEntrySchema = z
  .looseObject({ key: z.string() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['key'].includes(key) || LocationValueSchema.safeParse(value).success,
    ),
  )

export type LocationEntry = z.infer<typeof LocationEntrySchema>

export const DictionariesSchema = z.object({
  aircraft: AircraftEntrySchema.exactOptional(),
  carriers: CarrierEntrySchema.exactOptional(),
  currencies: CurrencyEntrySchema.exactOptional(),
  locations: LocationEntrySchema.exactOptional(),
})

export type Dictionaries = z.infer<typeof DictionariesSchema>

export const IssueSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'an application-specific error code' })
    .exactOptional(),
  detail: z.string().meta({ description: 'explanation of the error' }).exactOptional(),
  source: z
    .looseObject({
      example: z
        .string()
        .meta({ description: 'a string indicating an example of the right value' })
        .exactOptional(),
      parameter: z
        .string()
        .meta({ description: 'a string indicating which URI query parameter caused the issue' })
        .exactOptional(),
      pointer: z
        .string()
        .meta({
          description: 'a JSON Pointer [RFC6901] to the associated entity in the request document',
        })
        .exactOptional(),
    })
    .refine((val) => Object.keys(val).length <= 1)
    .meta({ description: 'an object containing references to the source of the error' })
    .exactOptional(),
  status: z
    .int()
    .meta({ description: 'the HTTP status code applicable to this error' })
    .exactOptional(),
  title: z.string().meta({ description: 'a short summary of the error' }).exactOptional(),
})

export type Issue = z.infer<typeof IssueSchema>

export const Error400Schema = z
  .object({ errors: z.array(IssueSchema) })
  .meta({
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
  })

export type Error400 = z.infer<typeof Error400Schema>

export const Error500Schema = z
  .object({ errors: z.array(IssueSchema) })
  .meta({
    examples: [{ errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] }],
  })

export type Error500 = z.infer<typeof Error500Schema>

export const ExtendedPricingOptionsSchema = z
  .object({
    includedCheckedBagsOnly: z
      .boolean()
      .meta({
        description: 'If true, returns the flight-offers with included checked bags only',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'fare filter options' })

export type ExtendedPricingOptions = z.infer<typeof ExtendedPricingOptionsSchema>

export const FeeTypeSchema = z
  .enum(['TICKETING', 'FORM_OF_PAYMENT', 'SUPPLIER'])
  .meta({ description: 'type of fee', examples: ['TICKETING'] })

export type FeeType = z.infer<typeof FeeTypeSchema>

export const FeeSchema = z
  .object({
    amount: z
      .string()
      .meta({ examples: ['332.70'] })
      .exactOptional(),
    type: FeeTypeSchema.exactOptional(),
  })
  .meta({ description: 'a fee' })

export type Fee = z.infer<typeof FeeSchema>

export const TaxSchema = z
  .object({
    amount: z
      .string()
      .meta({ examples: ['332.70'] })
      .exactOptional(),
    code: z
      .string()
      .meta({ examples: ['MX'] })
      .exactOptional(),
  })
  .meta({ description: 'a tax' })

export type Tax = z.infer<typeof TaxSchema>

export const PriceSchema = z.object({
  base: z
    .string()
    .meta({ description: 'Amount without taxes', examples: ['632.70'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ examples: ['USD'] })
    .exactOptional(),
  fees: z.array(FeeSchema).meta({ description: 'List of applicable fees' }).exactOptional(),
  refundableTaxes: z
    .string()
    .meta({ description: 'The amount of taxes which are refundable', examples: ['200.00'] })
    .exactOptional(),
  taxes: z.array(TaxSchema).exactOptional(),
  total: z
    .string()
    .meta({ description: 'Total amount paid by the user', examples: ['932.70'] })
    .exactOptional(),
})

export type Price = z.infer<typeof PriceSchema>

export const ExtendedPriceSchema = z
  .intersection(
    z.object({
      additionalServices: z
        .array(
          z.object({
            amount: z
              .string()
              .meta({ examples: ['332.70'] })
              .exactOptional(),
            type: AdditionalServiceTypeSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      billingCurrency: z
        .string()
        .meta({
          description: 'Currency of the payment. It may be different than the requested currency',
          examples: ['EUR'],
        })
        .exactOptional(),
      grandTotal: z
        .string()
        .meta({
          description:
            'Total amount paid by the user (including fees and selected additional services).',
          examples: ['987.00'],
        })
        .exactOptional(),
      margin: z
        .string()
        .meta({
          description:
            'BOOK step ONLY - The price margin percentage (plus or minus) that the booking can tolerate. When set to 0, then no price magin is tolerated.',
          examples: ['1.00'],
        })
        .exactOptional(),
    }),
    PriceSchema,
  )
  .meta({ description: 'price information' })

export type ExtendedPrice = z.infer<typeof ExtendedPriceSchema>

export const OriginalFlightEndPointSchema = z
  .object({
    iataCode: z
      .string()
      .meta({
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        examples: ['JFK'],
      })
      .exactOptional(),
    terminal: z
      .string()
      .meta({ description: 'terminal name / number', examples: ['T2'] })
      .exactOptional(),
  })
  .meta({ description: 'departure or arrival information' })

export type OriginalFlightEndPoint = z.infer<typeof OriginalFlightEndPointSchema>

export const FlightEndPointSchema = z
  .intersection(
    OriginalFlightEndPointSchema,
    z.object({
      at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'local date and time in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'departure or arrival information' })

export type FlightEndPoint = z.infer<typeof FlightEndPointSchema>

export const OperatingFlightSchema = z
  .object({
    carrierCode: z
      .string()
      .min(1)
      .max(2)
      .meta({ description: 'providing the airline / carrier code', examples: ['DL'] })
      .exactOptional(),
  })
  .meta({ description: 'information about the operating flight' })

export type OperatingFlight = z.infer<typeof OperatingFlightSchema>

export const OriginalFlightStopSchema = z
  .object({
    duration: z
      .string()
      .meta({
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        examples: ['PT2H10M'],
      })
      .exactOptional(),
    iataCode: z
      .string()
      .meta({
        description:
          '[IATA airline codes](http://www.iata.org/publications/Pages/code-search.aspx)',
        examples: ['JFK'],
      })
      .exactOptional(),
  })
  .meta({ description: 'details of stops for direct or change of gauge flights' })

export type OriginalFlightStop = z.infer<typeof OriginalFlightStopSchema>

export const FlightStopSchema = z
  .intersection(
    OriginalFlightStopSchema,
    z.object({
      arrivalAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'arrival at the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        })
        .exactOptional(),
      departureAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'departure from the stop in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) YYYY-MM-ddThh:mm:ss format, e.g. 2017-02-10T20:40:00',
          examples: ['2017-10-23T20:00:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'details of stops for direct or change of gauge flights' })

export type FlightStop = z.infer<typeof FlightStopSchema>

export const FlightSegmentSchema = z
  .object({
    aircraft: AircraftEquipmentSchema.exactOptional(),
    arrival: FlightEndPointSchema.exactOptional(),
    carrierCode: z
      .string()
      .min(1)
      .max(2)
      .meta({ description: 'providing the airline / carrier code', examples: ['DL'] })
      .exactOptional(),
    departure: FlightEndPointSchema.exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'stop duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M',
        examples: ['PT2H10M'],
      })
      .exactOptional(),
    number: z
      .string()
      .min(1)
      .max(4)
      .meta({ description: 'the flight number as assigned by the carrier', examples: ['212'] })
      .exactOptional(),
    operating: OperatingFlightSchema.exactOptional(),
    stops: z
      .array(FlightStopSchema)
      .meta({
        description:
          'information regarding the different stops composing the flight segment. E.g. technical stop, change of gauge...',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'defining a flight segment; including both operating and marketing details when applicable',
  })

export type FlightSegment = z.infer<typeof FlightSegmentSchema>

export const SegmentSchema = z.intersection(
  z.object({
    blacklistedInEU: z
      .boolean()
      .meta({
        description:
          'When the flight has a marketing or/and operating airline that is identified as blacklisted by the European Commission. \n\nTo improve travel safety, the European Commission regularly updates the list of the banned carriers from operating in Europe. It allows any Travel Agency located in the European Union to easily identify and hide any travel recommendation based on some unsafe airlines. \nThe [list of the banned airlines](https://ec.europa.eu/transport/sites/transport/files/air-safety-list_en.pdf) is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline   \n',
        examples: [false],
      })
      .exactOptional(),
    co2Emissions: z
      .array(Co2EmissionSchema)
      .min(1)
      .meta({ description: 'Co2 informations' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Id of the segment', examples: [1] })
      .exactOptional(),
    numberOfStops: z
      .int()
      .meta({ description: 'Number of stops', examples: [0] })
      .exactOptional(),
  }),
  FlightSegmentSchema,
)

export type Segment = z.infer<typeof SegmentSchema>

export const PricingOptionsFareTypeSchema = z
  .array(z.enum(['PUBLISHED', 'NEGOTIATED', 'CORPORATE']))
  .meta({ description: 'type of fare of the flight-offer', examples: [['PUBLISHED']] })

export type PricingOptionsFareType = z.infer<typeof PricingOptionsFareTypeSchema>

export const FlightOfferSourceSchema = z
  .literal('GDS')
  .meta({ description: 'source of the flight offer', examples: ['GDS'] })

export type FlightOfferSource = z.infer<typeof FlightOfferSourceSchema>

export const ServiceNameSchema = z
  .enum(['PRIORITY_BOARDING', 'AIRPORT_CHECKIN'])
  .meta({ description: 'type of service', examples: ['PRIORITY_BOARDING'] })

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const SliceDiceIndicatorSchema = z
  .enum(['LOCAL_AVAILABILITY', 'SUB_OD_AVAILABILITY_1', 'SUB_OD_AVAILABILITY_2'])
  .meta({
    description:
      'slice and Dice indicator, such as Local Availability, Sub OnD(Origin and Destination) 1 Availability and Sub OnD 2 Availability',
  })

export type SliceDiceIndicator = z.infer<typeof SliceDiceIndicatorSchema>

export const TravelerPricingFareOptionSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'option specifying a group of fares, which may be valid under certain conditons\nCan be used to specify special fare discount for a passenger\n',
    examples: ['STANDARD'],
  })

export type TravelerPricingFareOption = z.infer<typeof TravelerPricingFareOptionSchema>

export const TravelerTypeSchema = z
  .enum(['ADULT', 'CHILD', 'SENIOR', 'YOUNG', 'HELD_INFANT', 'SEATED_INFANT', 'STUDENT'])
  .meta({
    description:
      'traveler type\nage restrictions : CHILD < 12y, HELD_INFANT < 2y, SEATED_INFANT < 2y, SENIOR >=60y\n',
    examples: ['ADULT'],
  })

export type TravelerType = z.infer<typeof TravelerTypeSchema>

export const FlightOfferSchema = z.object({
  disablePricing: z
    .boolean()
    .meta({
      description:
        'BOOK step ONLY - If true, allows to book a PNR without pricing. Only for the source "GDS"',
      examples: [false],
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Id of the flight offer', examples: ['1'] }),
  instantTicketingRequired: z
    .boolean()
    .meta({
      description: 'If true, inform that a ticketing will be required at booking step.',
      examples: [false],
    })
    .exactOptional(),
  itineraries: z
    .array(
      z.object({
        duration: z
          .string()
          .meta({
            description:
              'duration in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) PnYnMnDTnHnMnS format, e.g. PT2H10M for a duration of 2h10m',
            examples: ['PT2H10M'],
          })
          .exactOptional(),
        segments: z.array(SegmentSchema).min(1).max(9),
      }),
    )
    .min(1)
    .max(250)
    .exactOptional(),
  lastTicketingDate: z
    .string()
    .meta({
      description:
        'If booked on the same day as the search (with respect to timezone), this flight offer is guaranteed to be thereafter valid for ticketing until this date (included). Unspecified when it does not make sense for this flight offer (e.g. no control over ticketing once booked). YYYY-MM-DD format, e.g. 2019-06-07',
      examples: ['2018-06-19T00:00:00.000Z'],
    })
    .exactOptional(),
  nonHomogeneous: z
    .boolean()
    .meta({
      description:
        'If true, upon completion of the booking, this pricing solution is expected to yield multiple records (a record contains booking information confirmed and stored, typically a Passenger Name Record (PNR), in the provider GDS or system)',
      examples: [false],
    })
    .exactOptional(),
  numberOfBookableSeats: z
    .number()
    .min(1)
    .max(9)
    .meta({
      description: 'Number of seats bookable in a single request. Can not be higher than 9.',
      examples: [9],
    })
    .exactOptional(),
  oneWay: z
    .boolean()
    .meta({
      description:
        'If true, the flight offer fulfills only one originDestination and has to be combined with other oneWays to complete the whole journey.',
      examples: [false],
    })
    .exactOptional(),
  paymentCardRequired: z
    .boolean()
    .meta({
      description: 'If true, a payment card is mandatory to book this flight offer',
      examples: [false],
    })
    .exactOptional(),
  price: ExtendedPriceSchema.exactOptional(),
  pricingOptions: z
    .object({
      fareType: PricingOptionsFareTypeSchema.exactOptional(),
      includedCheckedBagsOnly: z
        .boolean()
        .meta({
          description: 'If true, returns the flight-offers with included checked bags only',
          examples: [true],
        })
        .exactOptional(),
      noPenaltyFare: z
        .boolean()
        .meta({
          description: 'If true, returns the flight-offers with no penalty fares only',
          examples: [true],
        })
        .exactOptional(),
      noRestrictionFare: z
        .boolean()
        .meta({
          description: 'If true, returns the flight-offers with no restriction fares only',
          examples: [true],
        })
        .exactOptional(),
      refundableFare: z
        .boolean()
        .meta({
          description: 'If true, returns the flight-offers with refundable fares only',
          examples: [true],
        })
        .exactOptional(),
    })
    .exactOptional(),
  source: FlightOfferSourceSchema.exactOptional(),
  travelerPricings: z
    .array(
      z.object({
        associatedAdultId: z
          .string()
          .meta({
            description:
              'if type="HELD_INFANT", corresponds to the adult traveler\'s id who will share the seat',
          })
          .exactOptional(),
        fareDetailsBySegment: z
          .array(
            z
              .object({
                additionalServices: z
                  .object({
                    chargeableCheckedBags: BaggageAllowanceSchema.exactOptional(),
                    chargeableSeatNumber: z
                      .string()
                      .regex(/[1-9][0-9]{0,2}[A-Z]?/)
                      .meta({ description: 'seat number', examples: ['33D'] })
                      .exactOptional(),
                    otherServices: z
                      .array(ServiceNameSchema)
                      .meta({
                        description: 'Other services to add',
                        examples: [['PRIORITY_BOARDING']],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                allotmentDetails: z
                  .object({
                    tourName: z.string().exactOptional(),
                    tourReference: z.string().exactOptional(),
                  })
                  .exactOptional(),
                brandedFare: z
                  .string()
                  .meta({
                    description:
                      'The name of the Fare Family corresponding to the fares. Only for the GDS provider and if the airline has fare families filled',
                    examples: ['LIGHTONE'],
                  })
                  .exactOptional(),
                cabin: TravelClassSchema.exactOptional(),
                class: z
                  .string()
                  .regex(/[A-Z]{1}/)
                  .meta({
                    description:
                      'The code of the booking class, a.k.a. class of service or Reservations/Booking Designator (RBD)',
                    examples: ['A'],
                  })
                  .exactOptional(),
                fareBasis: z
                  .string()
                  .regex(/[[A-Z0-9]{1,18}/)
                  .meta({
                    description:
                      'Fare basis specifying the rules of a fare. Usually, though not always, is composed of the booking class code followed by a set of letters and digits representing other characteristics of the ticket, such as refundability, minimum stay requirements, discounts or special promotional elements.',
                    examples: ['ANNNNF4K'],
                  })
                  .exactOptional(),
                includedCheckedBags: BaggageAllowanceSchema.exactOptional(),
                isAllotment: z
                  .boolean()
                  .meta({
                    description: 'True if the corresponding booking class is in an allotment',
                    examples: [true],
                  })
                  .exactOptional(),
                segmentId: z.string().meta({ description: 'Id of the segment', examples: ['1'] }),
                sliceDiceIndicator: SliceDiceIndicatorSchema.exactOptional(),
              })
              .meta({ description: 'Fare details of the segment' }),
          )
          .min(1)
          .max(18),
        fareOption: TravelerPricingFareOptionSchema,
        price: PriceSchema.exactOptional(),
        travelerId: z.string().meta({ description: 'Id of the traveler', examples: ['1'] }),
        travelerType: TravelerTypeSchema,
      }),
    )
    .min(1)
    .max(18)
    .meta({ description: 'Fare information for each traveler/segment' })
    .exactOptional(),
  type: z.string().meta({ description: 'the resource name', examples: ['flight-offer'] }),
  validatingAirlineCodes: z
    .array(z.string())
    .min(1)
    .max(9)
    .meta({
      description: 'This option ensures that the system will only consider these airlines.',
      examples: [['AF']],
    })
    .exactOptional(),
})

export type FlightOffer = z.infer<typeof FlightOfferSchema>

export const OriginDestinationSchema = z.object({
  alternativeDestinationsCodes: z
    .array(z.string())
    .min(1)
    .max(2)
    .meta({
      description:
        'Set of alternative destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
    })
    .exactOptional(),
  alternativeOriginsCodes: z
    .array(z.string())
    .min(1)
    .max(2)
    .meta({
      description:
        'Set of alternative origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      examples: [['LON', 'MUC']],
    })
    .exactOptional(),
  arrivalDateTimeRange: DateTimeRangeSchema.exactOptional(),
  departureDateTimeRange: DateTimeRangeSchema.exactOptional(),
  destinationLocationCode: z
    .string()
    .meta({
      description:
        'Destination location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      examples: ['NYC'],
    })
    .exactOptional(),
  destinationRadius: z
    .number()
    .meta({
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      examples: [200],
    })
    .exactOptional(),
  excludedConnectionPoints: z
    .array(z.string())
    .min(1)
    .max(3)
    .meta({
      description:
        'List of excluded connections points. Any FlightOffer with these connections points will be present in response. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
      examples: [['MRS']],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: [1] })
    .exactOptional(),
  includedConnectionPoints: z
    .array(z.string())
    .min(1)
    .max(2)
    .meta({
      description:
        'List of included connections points. When an includedViaPoints option is specified, all FlightOffer returned must at least go via this Connecting Point. Currently, only the locations defined in IATA are supported. Used only by the AMADEUS provider',
      examples: [['MRS']],
    })
    .exactOptional(),
  originLocationCode: z
    .string()
    .meta({
      description:
        'Origin location, such as a city or an airport. Currently, only the locations defined in [IATA](http://www.iata.org/publications/Pages/code-search.aspx) are supported.',
      examples: ['PAR'],
    })
    .exactOptional(),
  originRadius: z
    .number()
    .meta({
      description:
        'Include other possible locations around the point, located less than this distance in kilometers away. Max:300\n\nCan not be combined with "dateWindow" or "timeWindow".\n',
      examples: [200],
    })
    .exactOptional(),
})

export type OriginDestination = z.infer<typeof OriginDestinationSchema>

export const SearchCriteriaSchema = z.object({
  addOneWayOffers: z
    .boolean()
    .meta({
      description: 'This option allows activate the one-way combinable feature',
      examples: [true],
    })
    .exactOptional(),
  additionalInformation: z
    .object({
      brandedFares: z
        .boolean()
        .meta({
          description:
            'If true, returns the fare family name for each flight-offer which supports fare family',
          examples: [true],
        })
        .exactOptional(),
      chargeableCheckedBags: z
        .boolean()
        .meta({
          description:
            'If true, returns the price of the first additional bag when the airline is an "Amadeus Ancillary Services" member.',
          examples: [true],
        })
        .exactOptional(),
    })
    .exactOptional(),
  allowAlternativeFareOptions: z
    .boolean()
    .meta({
      description:
        'This option allows to default to a standard fareOption if no offers are found for the selected fareOption.',
      examples: [true],
    })
    .exactOptional(),
  excludeAllotments: z
    .boolean()
    .meta({
      description:
        'This option allows to exclude the isAllotment flag associated to a booking class in the search response when it exist.',
      examples: [false],
    })
    .exactOptional(),
  flightFilters: z
    .object({
      busSegmentAllowed: z
        .boolean()
        .meta({
          description: 'This flag enable/disable filtering of bus segment',
          examples: [true],
        })
        .exactOptional(),
      cabinRestrictions: z
        .array(
          z.object({
            cabin: TravelClassSchema.exactOptional(),
            coverage: CoverageSchema.exactOptional(),
            originDestinationIds: z
              .array(z.string())
              .meta({
                description:
                  'The list of originDestination identifiers for which the cabinRestriction applies',
                examples: [[1, 2]],
              })
              .exactOptional(),
          }),
        )
        .min(1)
        .max(6)
        .meta({ description: 'Restriction towards cabins.' })
        .exactOptional(),
      carrierRestrictions: z
        .object({
          blacklistedInEUAllowed: z
            .boolean()
            .meta({
              description:
                'This flag enable/disable filtering of blacklisted airline by EU. The list of the banned airlines is published in the Official Journal of the European Union, where they are included as annexes A and B to the Commission Regulation. The blacklist of an airline can concern all its flights or some specific aircraft types pertaining to the airline',
            })
            .exactOptional(),
          excludedCarrierCodes: z
            .array(z.string())
            .min(1)
            .max(99)
            .meta({
              description: 'This option ensures that the system will only consider these airlines.',
            })
            .exactOptional(),
          includedCarrierCodes: z
            .array(z.string())
            .min(1)
            .max(99)
            .meta({
              description: 'This option ensures that the system will only consider these airlines.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Restriction towards carriers.' })
        .exactOptional(),
      connectionRestriction: z
        .object({
          airportChangeAllowed: z
            .boolean()
            .meta({ description: 'Allow to change airport during connection', examples: [false] })
            .exactOptional(),
          maxNumberOfConnections: z
            .number()
            .meta({
              description:
                'The maximal number of connections for each itinerary. Value can be 0, 1 or 2.',
              examples: [2],
            })
            .exactOptional(),
          technicalStopsAllowed: z
            .boolean()
            .meta({
              description:
                'This option allows the single segment to have one or more intermediate stops (technical stops).',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({ description: 'Restriction towards number of connections.' })
        .exactOptional(),
      crossBorderAllowed: z
        .boolean()
        .meta({
          description:
            'Allows to search a location outside the borders when a radius around a location is specified. Default is false.',
          examples: [false],
        })
        .exactOptional(),
      maxFlightTime: z
        .number()
        .meta({
          description:
            'This option allows to modify the value for the Elapsed Flying Time (EFT) masterPricer option',
          examples: [200],
        })
        .exactOptional(),
      moreOvernightsAllowed: z
        .boolean()
        .meta({
          description:
            'This flag enables/disables the possibility to have more overnight flights in Low Fare Search',
          examples: [false],
        })
        .exactOptional(),
      railSegmentAllowed: z
        .boolean()
        .meta({
          description: 'This flag enable/disable filtering of rail segment (TGV AIR, RAIL ...)',
          examples: [true],
        })
        .exactOptional(),
      returnToDepartureAirport: z
        .boolean()
        .meta({
          description:
            'This option force to retrieve flight-offer with a departure and a return in the same airport',
          examples: [false],
        })
        .exactOptional(),
    })
    .exactOptional(),
  maxFlightOffers: z
    .number()
    .default(250)
    .meta({ description: 'Maximum number of flight offers returned (Max 250)', examples: [250] })
    .exactOptional(),
  maxPrice: z
    .int()
    .meta({
      description:
        'maximum price per traveler. By default, no limit is applied. If specified, the value should be a positive number with no decimals',
      examples: [100],
    })
    .exactOptional(),
  oneFlightOfferPerDay: z
    .boolean()
    .meta({
      description:
        'Requests the system to find at least one flight-offer per day, if possible, when a range of dates is specified. Default is false.',
      examples: [true],
    })
    .exactOptional(),
  pricingOptions: ExtendedPricingOptionsSchema.exactOptional(),
})

export type SearchCriteria = z.infer<typeof SearchCriteriaSchema>

export const TravelerSchema = z.object({
  associatedAdultId: z
    .string()
    .meta({
      description:
        'if type="HELD_INFANT", corresponds to the adult travelers\'s id who will share the seat',
    })
    .exactOptional(),
  id: z.string().meta({ examples: [1] }),
  travelerType: TravelerTypeSchema,
})

export type Traveler = z.infer<typeof TravelerSchema>

export const GetFlightOffersQuerySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description:
          'The currency code, as defined in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), to reflect the currency in which this amount is expressed.',
        examples: ['EUR'],
      })
      .exactOptional(),
    originDestinations: z
      .array(OriginDestinationSchema)
      .min(1)
      .max(6)
      .meta({
        description:
          'Origins and Destinations must be properly ordered in time (chronological order in accordance with the timezone of each location) to describe the journey consistently. Dates and times must not be past nor more than 365 days in the future, according to provider settings.Number of Origins and Destinations must not exceed the limit defined in provider settings.',
      }),
    searchCriteria: SearchCriteriaSchema.exactOptional(),
    sources: z
      .array(FlightOfferSourceSchema)
      .min(1)
      .meta({
        description:
          'Allows enable one or more sources. If present in the list, these sources will be called by the system.',
      }),
    travelers: z.array(TravelerSchema).min(1).max(18),
  })
  .meta({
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
  })

export type GetFlightOffersQuery = z.infer<typeof GetFlightOffersQuerySchema>

export const GetOverrideParamsSchema = z.string().default('GET')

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
      schema: z
        .object({
          data: z.array(FlightOfferSchema),
          dictionaries: DictionariesSchema.exactOptional(),
          meta: CollectionMetaLinkSchema.exactOptional(),
          warnings: z.array(IssueSchema).exactOptional(),
        })
        .meta({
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
    },
  },
  description: 'Successful Operation',
}
export const ReturnAirOffersResponse = {
  content: {
    'application/vnd.amadeus+json': {
      schema: z
        .object({
          data: z.array(FlightOfferSchema),
          dictionaries: DictionariesSchema.exactOptional(),
          meta: CollectionMetaSchema.exactOptional(),
          warnings: z.array(IssueSchema).exactOptional(),
        })
        .meta({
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
    },
  },
  description: 'Successful Operation',
}

export const getShoppingFlightOffersHandler = defineHandler({
  query: z.object({
    originLocationCode: z.string().regex(/[A-Z]{3}/),
    destinationLocationCode: z.string().regex(/[A-Z]{3}/),
    departureDate: z.iso.date(),
    returnDate: z.iso.date().exactOptional(),
    adults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(9),
      )
      .default(1),
    children: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9),
      )
      .exactOptional(),
    infants: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9),
      )
      .exactOptional(),
    travelClass: z.enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']).exactOptional(),
    includedAirlineCodes: z
      .string()
      .regex(/[0-9A-Z]{2}/)
      .exactOptional(),
    excludedAirlineCodes: z
      .string()
      .regex(/[0-9A-Z]{2}/)
      .exactOptional(),
    nonStop: z.stringbool().default(false).exactOptional(),
    currencyCode: z
      .string()
      .regex(/[A-Z]{3}/)
      .exactOptional(),
    maxPrice: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(250)
      .exactOptional(),
  }),
  response: z
    .object({
      data: z.array(FlightOfferSchema),
      dictionaries: DictionariesSchema.exactOptional(),
      meta: CollectionMetaLinkSchema.exactOptional(),
      warnings: z.array(IssueSchema).exactOptional(),
    })
    .meta({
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
})

export const postShoppingFlightOffersHandler = defineHandler({
  header: z.object({ 'x-http-method-override': z.string().default('GET') }),
  json: GetFlightOffersQuerySchema,
  response: z
    .object({
      data: z.array(FlightOfferSchema),
      dictionaries: DictionariesSchema.exactOptional(),
      meta: CollectionMetaSchema.exactOptional(),
      warnings: z.array(IssueSchema).exactOptional(),
    })
    .meta({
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
})
