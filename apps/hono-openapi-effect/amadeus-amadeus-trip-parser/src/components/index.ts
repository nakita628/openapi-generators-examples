import { Effect, Schema } from 'effect'

export const AddressSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Category of the contact element',
      jsonSchemaExamples: ['BUSINESS , PERSONAL , OTHER'],
    }),
  ),
  cityName: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z -]{1,35}/)).annotate({
      description: 'Full city name. Example: Dublin',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z]{2}/)).annotate({
      description: 'ISO 3166-1 country code',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
    }),
  ),
  postalBox: Schema.optionalKey(Schema.String.annotate({ description: 'E.g. BP 220' })),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Example: 74130' })),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State, province or country name',
      jsonSchemaExamples: ['Florida'],
    }),
  ),
  stateCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1,2}/)).annotate({
      description: 'State code (two character standard IATA state code)',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
    }),
  ),
})
  .annotate({ description: 'Address information' })
  .annotate({ identifier: 'address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AircraftSchema = Schema.Struct({
  aircraftDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'aircraft description (ex BOEING 737 ALL SERIES PASSENGER)',
    }),
  ),
  aircraftType: Schema.optionalKey(
    Schema.String.annotate({ description: 'aircraft type (ex 320, 777, ...)' }),
  ),
})
  .annotate({ description: 'description of the aircraft equipment' })
  .annotate({ identifier: 'aircraft' })

export type Aircraft = Schema.Schema.Type<typeof AircraftSchema>

export const ArrivalAirSchema = Schema.Struct({
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA Airport code', jsonSchemaExamples: ['JFK'] }),
  ),
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
      jsonSchemaExamples: ['2020-01-13T17:09:00'],
    }),
  ),
  terminal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Terminal name / number', jsonSchemaExamples: ['T2'] }),
  ),
})
  .annotate({ description: 'Departure or arrival information' })
  .annotate({ identifier: 'arrivalAir' })

export type ArrivalAir = Schema.Schema.Type<typeof ArrivalAirSchema>

export const ArrivalAirportLocationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'arrivalAirportLocation' })

export type ArrivalAirportLocation = Schema.Schema.Type<typeof ArrivalAirportLocationSchema>

export const WeightSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the weight value with the specified unit with decimal position.',
      jsonSchemaExamples: ['125,5'],
    }),
  ),
})
  .annotate({ description: 'An object representing weight and unit.' })
  .annotate({ identifier: 'weight' })

export type Weight = Schema.Schema.Type<typeof WeightSchema>

export const BaggagesSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of units' }),
  ),
  weight: Schema.optionalKey(WeightSchema),
}).annotate({ identifier: 'baggages' })

export type Baggages = Schema.Schema.Type<typeof BaggagesSchema>

export const DepartureAirSchema = Schema.Struct({
  checkInEndTime: Schema.optionalKey(Schema.String),
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA Airport code', jsonSchemaExamples: ['JFK'] }),
  ),
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
      jsonSchemaExamples: ['2020-01-13T17:09:00'],
    }),
  ),
  terminal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Terminal name / number', jsonSchemaExamples: ['T2'] }),
  ),
})
  .annotate({ description: 'Departure or arrival information' })
  .annotate({ identifier: 'departureAir' })

export type DepartureAir = Schema.Schema.Type<typeof DepartureAirSchema>

export const DepartureAirportLocationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'departureAirportLocation' })

export type DepartureAirportLocation = Schema.Schema.Type<typeof DepartureAirportLocationSchema>

export const CarrierSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Common name of the organization.' }),
  ),
})
  .annotate({ description: 'Includes the common name of the carrier (Operating or Marketing)' })
  .annotate({ identifier: 'carrier' })

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const FlightDesignatorSchema = Schema.Struct({
  carrierCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Two letter IATA standard carrier code',
      jsonSchemaExamples: ['6X'],
    }),
  ),
  flightNumber: Schema.optionalKey(
    Schema.String.annotate({ description: '1-4 digit number', jsonSchemaExamples: ['333'] }),
  ),
  operationalSuffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'the operational suffix', jsonSchemaExamples: ['A'] }),
  ),
}).annotate({ identifier: 'flightDesignator' })

export type FlightDesignator = Schema.Schema.Type<typeof FlightDesignatorSchema>

export const MarketingSchema = Schema.Struct({
  carrier: Schema.optionalKey(CarrierSchema),
  flightDesignator: Schema.optionalKey(FlightDesignatorSchema),
}).annotate({ identifier: 'marketing' })

export type Marketing = Schema.Schema.Type<typeof MarketingSchema>

export const MealSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code of the meal served on board' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 199, {
        expected: 'a string of at most 199 characters',
      }),
    ).annotate({ description: 'Description of the meal served on board' }),
  ),
}).annotate({ identifier: 'meal' })

export type Meal = Schema.Schema.Type<typeof MealSchema>

export const OperatingSchema = Schema.Struct({
  carrier: Schema.optionalKey(CarrierSchema),
  flightDesignator: Schema.optionalKey(FlightDesignatorSchema),
}).annotate({ identifier: 'operating' })

export type Operating = Schema.Schema.Type<typeof OperatingSchema>

export const SeatsSchema = Schema.Struct({
  cabin: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cabin code associated to the seat' }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'seats' })

export type Seats = Schema.Schema.Type<typeof SeatsSchema>

export const AssociationRefsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of related resource' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of related resource' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'associationRefs' })

export type AssociationRefs = Schema.Schema.Type<typeof AssociationRefsSchema>

export const AirDataSchema = Schema.Struct({
  aircraft: Schema.optionalKey(AircraftSchema),
  arrival: Schema.optionalKey(ArrivalAirSchema),
  arrivalAirportLocation: Schema.optionalKey(ArrivalAirportLocationSchema),
  baggages: Schema.optionalKey(BaggagesSchema),
  confirmationNumber: Schema.optionalKey(Schema.String),
  departure: Schema.optionalKey(DepartureAirSchema),
  departureAirportLocation: Schema.optionalKey(DepartureAirportLocationSchema),
  marketing: Schema.optionalKey(MarketingSchema),
  meal: Schema.optionalKey(MealSchema),
  operating: Schema.optionalKey(OperatingSchema),
  seats: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = SeatsSchema
        const M1 = Schema.Struct({
          associationRefs: Schema.optionalKey(Schema.Array(AssociationRefsSchema)),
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
      })(),
    ),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'airData' })

export type AirData = Schema.Schema.Type<typeof AirDataSchema>

export const AirSchema = Schema.Struct({ air: Schema.optionalKey(AirDataSchema) }).annotate({
  identifier: 'air',
})

export type Air = Schema.Schema.Type<typeof AirSchema>

export const ArrivalSchema = Schema.Struct({
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
  subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
})
  .annotate({ description: '\t\nDescription of a particular point or place in physical space' })
  .annotate({ identifier: 'arrival' })

export type Arrival = Schema.Schema.Type<typeof ArrivalSchema>

export const AssociatedEquipmentsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z]{1-70}/)).annotate({
      description: 'Equipment name',
    }),
  ),
})
  .annotate({
    description:
      'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
  })
  .annotate({ identifier: 'associatedEquipments' })

export type AssociatedEquipments = Schema.Schema.Type<typeof AssociatedEquipmentsSchema>

export const DescriptionSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free Text',
      jsonSchemaExamples: ['Do you need and example ?'],
    }),
  ),
})
  .annotate({
    description:
      '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
  })
  .annotate({ identifier: 'description' })

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const CancellationSchema = Schema.Struct({
  description: Schema.optionalKey(DescriptionSchema),
}).annotate({ identifier: 'cancellation' })

export type Cancellation = Schema.Schema.Type<typeof CancellationSchema>

export const PhoneSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['BUSINESS', 'PERSONAL', 'OTHER']).annotate({
      description: 'Category of the contact element',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
      description: 'Country code of the country (ISO3166-1). E.g. "US" for the United States',
      jsonSchemaExamples: ['FR'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/{0-9]{1,15}/)).annotate({
      description:
        'Phone number. Composed of digits only. The number of digits depends on the country.',
      jsonSchemaExamples: ['0336123123'],
    }),
  ),
})
  .annotate({ description: 'Phone information.' })
  .annotate({ identifier: 'phone' })

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const ContactSchema = Schema.Struct({ phone: Schema.optionalKey(PhoneSchema) }).annotate({
  identifier: 'contact',
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const DriverSchema = Schema.Struct({
  contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
}).annotate({ identifier: 'driver' })

export type Driver = Schema.Schema.Type<typeof DriverSchema>

export const LocationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const DropoffSchema = Schema.Struct({
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'local date and time compliant with ISO8601.' }),
  ),
  location: Schema.optionalKey(LocationSchema),
})
  .annotate({ description: 'dropoff location and time of the rented vehicle.' })
  .annotate({ identifier: 'dropoff' })

export type Dropoff = Schema.Schema.Type<typeof DropoffSchema>

export const PickupSchema = Schema.Struct({
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'local date and time compliant with ISO8601.' }),
  ),
  location: Schema.optionalKey(LocationSchema),
})
  .annotate({ description: '\t\nPick-up location and time of the rented vehicle.' })
  .annotate({ identifier: 'pickup' })

export type Pickup = Schema.Schema.Type<typeof PickupSchema>

export const CarVehicleSchema = Schema.Struct({
  acrissCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Association of car rental industry systems standards',
      jsonSchemaExamples: ['EDMR'],
    }),
  ),
  carModel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Car model name',
      jsonSchemaExamples: [' Polo or similar'],
    }),
  ),
  doors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of doors' }),
  ),
}).annotate({ identifier: 'carVehicle' })

export type CarVehicle = Schema.Schema.Type<typeof CarVehicleSchema>

export const CarDataSchema = Schema.Struct({
  associatedEquipments: Schema.optionalKey(Schema.Array(AssociatedEquipmentsSchema)),
  confirmationNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1-20}/)).annotate({
      description: 'Confirmation number',
    }),
  ),
  driver: Schema.optionalKey(DriverSchema),
  dropoff: Schema.optionalKey(DropoffSchema),
  pickup: Schema.optionalKey(PickupSchema),
  serviceProviderName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({ description: 'car provider information(Car rental compay name)' }),
  ),
  vehicle: Schema.optionalKey(CarVehicleSchema),
})
  .annotate({ description: 'Car Product' })
  .annotate({ identifier: 'carData' })

export type CarData = Schema.Schema.Type<typeof CarDataSchema>

export const CarSchema = Schema.Struct({ car: Schema.optionalKey(CarDataSchema) }).annotate({
  identifier: 'car',
})

export type Car = Schema.Schema.Type<typeof CarSchema>

export const ContactHotelSchema = Schema.Struct({
  phone: Schema.optionalKey(Schema.String.annotate({ description: 'phome number' })),
}).annotate({ identifier: 'contactHotel' })

export type ContactHotel = Schema.Schema.Type<typeof ContactHotelSchema>

export const DepartureSchema = Schema.Struct({
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
  subType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
    }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'departure' })

export type Departure = Schema.Schema.Type<typeof DepartureSchema>

export const EmailSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address (e.g. john@smith.com)' }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['BUSINESS', 'PERSONAL', 'OTHER']).annotate({
      description: 'Category of the contact element',
    }),
  ),
})
  .annotate({ description: 'Email information.' })
  .annotate({ identifier: 'email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const EndSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
  ),
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'end' })

export type End = Schema.Schema.Type<typeof EndSchema>

export const IssueSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      example: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A sample input to guide the user when resolving this issue',
        }),
      ),
      parameter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key of the URI path or query parameter that caused the error',
        }),
      ),
      pointer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
        }),
      ),
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  ),
})
  .annotate({ description: 'The Error Definition' })
  .annotate({ identifier: 'issue' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const Error400Schema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(IssueSchema)),
}).annotate({ identifier: 'error_400' })

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error500Schema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(IssueSchema)),
}).annotate({ identifier: 'error_500' })

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const Error501Schema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(IssueSchema)),
}).annotate({ identifier: 'error_501' })

export type Error501 = Schema.Schema.Type<typeof Error501Schema>

export const GuestsSchema = Schema.Struct({
  adults: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isMultipleOf(9),
    ).annotate({ description: 'number of adult guests (1-9) per room', jsonSchemaExamples: ['2'] }),
  ),
  childAge: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
    }),
  ),
}).annotate({ identifier: 'guests' })

export type Guests = Schema.Schema.Type<typeof GuestsSchema>

export const PoliciesSchema = Schema.Struct({
  cancellation: Schema.optionalKey(CancellationSchema),
})
  .annotate({ description: 'Booking Rules' })
  .annotate({ identifier: 'policies' })

export type Policies = Schema.Schema.Type<typeof PoliciesSchema>

export const TypeEstimatedSchema = Schema.Struct({
  bedType: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the bed' })),
  beds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of beds in the room (1-9)',
    }),
  ),
  category: Schema.optionalKey(Schema.String.annotate({ description: 'Category code' })),
})
  .annotate({
    description:
      '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
  })
  .annotate({ identifier: 'typeEstimated' })

export type TypeEstimated = Schema.Schema.Type<typeof TypeEstimatedSchema>

export const RoomSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z0-9*]{3}$/)).annotate({
      description:
        'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
    }),
  ),
  typeEstimated: Schema.optionalKey(TypeEstimatedSchema),
}).annotate({ identifier: 'room' })

export type Room = Schema.Schema.Type<typeof RoomSchema>

export const HotelDataSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  amenities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'amenities (list)' }),
  ),
  checkInDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
      jsonSchemaExamples: [' 2020-12-30'],
    }),
  ),
  checkOutDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
      jsonSchemaExamples: ['2020-12-31'],
    }),
  ),
  confirmationNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Confirmation number' }),
  ),
  contact: Schema.optionalKey(ContactHotelSchema),
  description: Schema.optionalKey(DescriptionSchema),
  guests: Schema.optionalKey(GuestsSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hotel Name', jsonSchemaExamples: ['Hotel de Paris'] }),
  ),
  policies: Schema.optionalKey(PoliciesSchema),
  room: Schema.optionalKey(RoomSchema),
  roomQuantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isMultipleOf(9),
    ).annotate({ description: 'number of rooms (1-9)', jsonSchemaExamples: ['1'] }),
  ),
})
  .annotate({ description: '\t\nHotel product' })
  .annotate({ identifier: 'hotelData' })

export type HotelData = Schema.Schema.Type<typeof HotelDataSchema>

export const HotelSchema = Schema.Struct({ hotel: Schema.optionalKey(HotelDataSchema) }).annotate({
  identifier: 'hotel',
})

export type Hotel = Schema.Schema.Type<typeof HotelSchema>

export const NameSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
  middleName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Middle name(s), for example "Lee" in "John Lee Smith".',
    }),
  ),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Name prefix (e.g. Doctor)' })),
  suffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name suffix (e.g. Junior, III, etc).' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
    }),
  ),
})
  .annotate({ description: 'Description of the name of a physical person' })
  .annotate({ identifier: 'name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PriceSchema = Schema.Struct({
  base: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'currency Code apply to all elements of the price' }),
  ),
  total: Schema.optionalKey(Schema.String.annotate({ description: 'Total = base + totalTaxes +' })),
  totalTaxes: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Price valuation information' })
  .annotate({ identifier: 'price' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const StakeholderSchema = Schema.Struct({
  age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Current age of the individual.',
      jsonSchemaExamples: ['40'],
    }),
  ),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The individual's date of birth.",
      jsonSchemaExamples: ['1978-10-05'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'item identifier',
      jsonSchemaExamples: ['ABCDEF-2019-10-05-PT-1'],
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  nationality: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nationality of the Stakeholder' }),
  ),
  passangerTypeCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description:
        '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
      jsonSchemaExamples: ['ADT'],
    }),
  ),
})
  .annotate({
    description:
      'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
  })
  .annotate({ identifier: 'stakeholder' })

export type Stakeholder = Schema.Schema.Type<typeof StakeholderSchema>

export const StartSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  iataCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'IATA location code', jsonSchemaExamples: ['PAR'] }),
  ),
  localDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      jsonSchemaExamples: ['Eiffel Tower'],
    }),
  ),
})
  .annotate({ description: 'Description of a particular point or place in physical space' })
  .annotate({ identifier: 'start' })

export type Start = Schema.Schema.Type<typeof StartSchema>

export const VehicleSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TGD'] })),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TGV 1253'] })),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
  vehicleType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
      jsonSchemaExamples: ['005'],
    }),
  ),
})
  .annotate({
    description:
      'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
  })
  .annotate({ identifier: 'vehicle' })

export type Vehicle = Schema.Schema.Type<typeof VehicleSchema>

export const TrainDataSchema = Schema.Struct({
  arrival: Schema.optionalKey(ArrivalSchema),
  arrivalDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
      jsonSchemaExamples: ['2017-03-02T08:00:00Z'],
    }),
  ),
  arrivalTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20'] })),
  bookingClass: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1-2}/)).annotate({
      description: 'Booking class',
    }),
  ),
  confirmNbr: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1-20}/)).annotate({
      description: 'Confirmation number',
    }),
  ),
  departure: Schema.optionalKey(DepartureSchema),
  departureDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
      jsonSchemaExamples: ['2017-03-02T08:00:00Z'],
    }),
  ),
  departureTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A'] })),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
      jsonSchemaExamples: ['PT4H7'],
    }),
  ),
  seats: Schema.optionalKey(Schema.Array(SeatsSchema)),
  serviceProviderName: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name' })),
  vehicle: Schema.optionalKey(VehicleSchema),
})
  .annotate({ description: 'Train Product' })
  .annotate({ identifier: 'trainData' })

export type TrainData = Schema.Schema.Type<typeof TrainDataSchema>

export const TrainSchema = Schema.Struct({ train: Schema.optionalKey(TrainDataSchema) }).annotate({
  identifier: 'train',
})

export type Train = Schema.Schema.Type<typeof TrainSchema>

export const TravelAgencySchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  email: Schema.optionalKey(EmailSchema),
  officeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Office name of the travel agency' }),
  ),
  phone: Schema.optionalKey(PhoneSchema),
})
  .annotate({ description: 'details on the travel agency owning the trip' })
  .annotate({ identifier: 'travelAgency' })

export type TravelAgency = Schema.Schema.Type<typeof TravelAgencySchema>

export const TripSchema = Schema.Struct({
  bookingDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'itinerary booking date' }),
  ),
  bookingNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ticket No(Specially for Air and Train segment)' }),
  ),
  creationDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Trip description' }),
  ),
  end: Schema.optionalKey(EndSchema),
  price: Schema.optionalKey(PriceSchema),
  products: Schema.optionalKey(
    Schema.Array(Schema.Union([AirSchema, HotelSchema, CarSchema, TrainSchema])),
  ),
  provider: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1-35}/)).annotate({
      description: 'information of the booking provider',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-f0-9]{6,10}/)).annotate({
      description: 'Reference of the Trip',
    }),
  ),
  stakeholders: Schema.optionalKey(Schema.Array(StakeholderSchema)),
  start: Schema.optionalKey(StartSchema),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Trip label or name' }),
  ),
  travelAgency: Schema.optionalKey(TravelAgencySchema),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'the resource name' })),
}).annotate({ identifier: 'trip' })

export type Trip = Schema.Schema.Type<typeof TripSchema>

export const WarningsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      example: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A sample input to guide the user when resolving this issue',
        }),
      ),
      parameter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key of the URI path or query parameter that caused the warning',
        }),
      ),
      pointer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
        }),
      ),
    }).annotate({ description: 'The Warning Source Definition' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  ),
})
  .annotate({ description: 'The Warning Definition' })
  .annotate({ identifier: 'warnings' })

export type Warnings = Schema.Schema.Type<typeof WarningsSchema>
