import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CollectionMetaLinkSchema,
  CollectionMetaSchema,
  DictionariesSchema,
  FlightOfferSchema,
  GetFlightOffersQuerySchema,
  IssueSchema,
} from '../components'

const t = initTRPC.create()

export const shoppingRouter = t.router({
  getShoppingFlightOffers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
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
          adults: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(9),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          children: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9),
            ),
          ),
          infants: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9),
            ),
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
          nonStop: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          currencyCode: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{3}/))),
          maxPrice: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShoppingFlightOffers: t.procedure
    .input(Schema.toStandardSchemaV1(GetFlightOffersQuerySchema))
    .output(
      Schema.toStandardSchemaV1(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
