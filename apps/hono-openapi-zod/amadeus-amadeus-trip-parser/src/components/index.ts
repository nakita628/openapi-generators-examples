import * as z from 'zod'

export const AddressSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'Category of the contact element',
        examples: ['BUSINESS , PERSONAL , OTHER'],
      })
      .exactOptional(),
    cityName: z
      .string()
      .regex(/[a-zA-Z -]{1,35}/)
      .meta({ description: 'Full city name. Example: Dublin' })
      .exactOptional(),
    countryCode: z
      .string()
      .regex(/[a-zA-Z]{2}/)
      .meta({ description: 'ISO 3166-1 country code' })
      .exactOptional(),
    lines: z
      .array(z.string())
      .meta({
        description:
          'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
      })
      .exactOptional(),
    postalBox: z.string().meta({ description: 'E.g. BP 220' }).exactOptional(),
    postalCode: z.string().meta({ description: 'Example: 74130' }).exactOptional(),
    state: z
      .string()
      .meta({ description: 'State, province or country name', examples: ['Florida'] })
      .exactOptional(),
    stateCode: z
      .string()
      .regex(/[a-zA-Z0-9]{1,2}/)
      .meta({ description: 'State code (two character standard IATA state code)' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Address information' })
  .meta({ ref: 'address' })

export type Address = z.infer<typeof AddressSchema>

export const AircraftSchema = z
  .object({
    aircraftDescription: z
      .string()
      .meta({ description: 'aircraft description (ex BOEING 737 ALL SERIES PASSENGER)' })
      .exactOptional(),
    aircraftType: z
      .string()
      .meta({ description: 'aircraft type (ex 320, 777, ...)' })
      .exactOptional(),
  })
  .meta({ description: 'description of the aircraft equipment' })
  .meta({ ref: 'aircraft' })

export type Aircraft = z.infer<typeof AircraftSchema>

export const ArrivalAirSchema = z
  .object({
    iataCode: z
      .string()
      .meta({ description: 'IATA Airport code', examples: ['JFK'] })
      .exactOptional(),
    localDateTime: z
      .string()
      .meta({
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
        examples: ['2020-01-13T17:09:00'],
      })
      .exactOptional(),
    terminal: z
      .string()
      .meta({ description: 'Terminal name / number', examples: ['T2'] })
      .exactOptional(),
  })
  .meta({ description: 'Departure or arrival information' })
  .meta({ ref: 'arrivalAir' })

export type ArrivalAir = z.infer<typeof ArrivalAirSchema>

export const ArrivalAirportLocationSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'arrivalAirportLocation' })

export type ArrivalAirportLocation = z.infer<typeof ArrivalAirportLocationSchema>

export const WeightSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Defines the weight value with the specified unit with decimal position.',
        examples: ['125,5'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object representing weight and unit.' })
  .meta({ ref: 'weight' })

export type Weight = z.infer<typeof WeightSchema>

export const BaggagesSchema = z
  .object({
    quantity: z.int().meta({ description: 'Total number of units' }).exactOptional(),
    weight: WeightSchema.exactOptional(),
  })
  .meta({ ref: 'baggages' })

export type Baggages = z.infer<typeof BaggagesSchema>

export const DepartureAirSchema = z
  .object({
    checkInEndTime: z.string().exactOptional(),
    iataCode: z
      .string()
      .meta({ description: 'IATA Airport code', examples: ['JFK'] })
      .exactOptional(),
    localDateTime: z
      .string()
      .meta({
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
        examples: ['2020-01-13T17:09:00'],
      })
      .exactOptional(),
    terminal: z
      .string()
      .meta({ description: 'Terminal name / number', examples: ['T2'] })
      .exactOptional(),
  })
  .meta({ description: 'Departure or arrival information' })
  .meta({ ref: 'departureAir' })

export type DepartureAir = z.infer<typeof DepartureAirSchema>

export const DepartureAirportLocationSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'departureAirportLocation' })

export type DepartureAirportLocation = z.infer<typeof DepartureAirportLocationSchema>

export const CarrierSchema = z
  .object({
    name: z.string().meta({ description: 'Common name of the organization.' }).exactOptional(),
  })
  .meta({ description: 'Includes the common name of the carrier (Operating or Marketing)' })
  .meta({ ref: 'carrier' })

export type Carrier = z.infer<typeof CarrierSchema>

export const FlightDesignatorSchema = z
  .object({
    carrierCode: z
      .string()
      .meta({ description: 'Two letter IATA standard carrier code', examples: ['6X'] })
      .exactOptional(),
    flightNumber: z
      .string()
      .meta({ description: '1-4 digit number', examples: ['333'] })
      .exactOptional(),
    operationalSuffix: z
      .string()
      .meta({ description: 'the operational suffix', examples: ['A'] })
      .exactOptional(),
  })
  .meta({ ref: 'flightDesignator' })

export type FlightDesignator = z.infer<typeof FlightDesignatorSchema>

export const MarketingSchema = z
  .object({
    carrier: CarrierSchema.exactOptional(),
    flightDesignator: FlightDesignatorSchema.exactOptional(),
  })
  .meta({ ref: 'marketing' })

export type Marketing = z.infer<typeof MarketingSchema>

export const MealSchema = z
  .object({
    code: z.string().meta({ description: 'Code of the meal served on board' }).exactOptional(),
    description: z
      .string()
      .min(1)
      .max(199)
      .meta({ description: 'Description of the meal served on board' })
      .exactOptional(),
  })
  .meta({ ref: 'meal' })

export type Meal = z.infer<typeof MealSchema>

export const OperatingSchema = z
  .object({
    carrier: CarrierSchema.exactOptional(),
    flightDesignator: FlightDesignatorSchema.exactOptional(),
  })
  .meta({ ref: 'operating' })

export type Operating = z.infer<typeof OperatingSchema>

export const SeatsSchema = z
  .object({
    cabin: z.string().meta({ description: 'Cabin code associated to the seat' }).exactOptional(),
    number: z
      .string()
      .meta({
        description:
          "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'seats' })

export type Seats = z.infer<typeof SeatsSchema>

export const AssociationRefsSchema = z
  .object({
    id: z.string().meta({ description: 'Id of related resource' }).exactOptional(),
    type: z.string().meta({ description: 'Type of related resource' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'associationRefs' })

export type AssociationRefs = z.infer<typeof AssociationRefsSchema>

export const AirDataSchema = z
  .object({
    aircraft: AircraftSchema.exactOptional(),
    arrival: ArrivalAirSchema.exactOptional(),
    arrivalAirportLocation: ArrivalAirportLocationSchema.exactOptional(),
    baggages: BaggagesSchema.exactOptional(),
    confirmationNumber: z.string().exactOptional(),
    departure: DepartureAirSchema.exactOptional(),
    departureAirportLocation: DepartureAirportLocationSchema.exactOptional(),
    marketing: MarketingSchema.exactOptional(),
    meal: MealSchema.exactOptional(),
    operating: OperatingSchema.exactOptional(),
    seats: z
      .array(
        z.intersection(
          SeatsSchema,
          z.object({ associationRefs: z.array(AssociationRefsSchema).exactOptional() }),
        ),
      )
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'airData' })

export type AirData = z.infer<typeof AirDataSchema>

export const AirSchema = z.object({ air: AirDataSchema.exactOptional() }).meta({ ref: 'air' })

export type Air = z.infer<typeof AirSchema>

export const ArrivalSchema = z
  .object({
    iataCode: z
      .string()
      .meta({ description: 'IATA location code', examples: ['PAR'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
    subtype: z
      .string()
      .meta({
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
  })
  .meta({ description: '\t\nDescription of a particular point or place in physical space' })
  .meta({ ref: 'arrival' })

export type Arrival = z.infer<typeof ArrivalSchema>

export const AssociatedEquipmentsSchema = z
  .object({
    name: z
      .string()
      .regex(/[a-zA-Z]{1-70}/)
      .meta({ description: 'Equipment name' })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
  })
  .meta({ ref: 'associatedEquipments' })

export type AssociatedEquipments = z.infer<typeof AssociatedEquipmentsSchema>

export const DescriptionSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'Free Text', examples: ['Do you need and example ?'] })
      .exactOptional(),
  })
  .meta({
    description:
      '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
  })
  .meta({ ref: 'description' })

export type Description = z.infer<typeof DescriptionSchema>

export const CancellationSchema = z
  .object({ description: DescriptionSchema.exactOptional() })
  .meta({ ref: 'cancellation' })

export type Cancellation = z.infer<typeof CancellationSchema>

export const PhoneSchema = z
  .object({
    category: z
      .enum(['BUSINESS', 'PERSONAL', 'OTHER'])
      .meta({ description: 'Category of the contact element' })
      .exactOptional(),
    countryCode: z
      .string()
      .regex(/[A-Z]{2}/)
      .meta({
        description: 'Country code of the country (ISO3166-1). E.g. "US" for the United States',
        examples: ['FR'],
      })
      .exactOptional(),
    number: z
      .string()
      .regex(/{0-9]{1,15}/)
      .meta({
        description:
          'Phone number. Composed of digits only. The number of digits depends on the country.',
        examples: ['0336123123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Phone information.' })
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const ContactSchema = z
  .object({ phone: PhoneSchema.exactOptional() })
  .meta({ ref: 'contact' })

export type Contact = z.infer<typeof ContactSchema>

export const DriverSchema = z
  .object({ contacts: z.array(ContactSchema).exactOptional() })
  .meta({ ref: 'driver' })

export type Driver = z.infer<typeof DriverSchema>

export const LocationSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    iataCode: z
      .string()
      .meta({ description: 'IATA location code', examples: ['PAR'] })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'location' })

export type Location = z.infer<typeof LocationSchema>

export const DropoffSchema = z
  .object({
    localDateTime: z
      .string()
      .meta({ description: 'local date and time compliant with ISO8601.' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
  })
  .meta({ description: 'dropoff location and time of the rented vehicle.' })
  .meta({ ref: 'dropoff' })

export type Dropoff = z.infer<typeof DropoffSchema>

export const PickupSchema = z
  .object({
    localDateTime: z
      .string()
      .meta({ description: 'local date and time compliant with ISO8601.' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
  })
  .meta({ description: '\t\nPick-up location and time of the rented vehicle.' })
  .meta({ ref: 'pickup' })

export type Pickup = z.infer<typeof PickupSchema>

export const CarVehicleSchema = z
  .object({
    acrissCode: z
      .string()
      .meta({
        description: 'Association of car rental industry systems standards',
        examples: ['EDMR'],
      })
      .exactOptional(),
    carModel: z
      .string()
      .meta({ description: 'Car model name', examples: [' Polo or similar'] })
      .exactOptional(),
    doors: z.int().meta({ description: 'Number of doors' }).exactOptional(),
  })
  .meta({ ref: 'carVehicle' })

export type CarVehicle = z.infer<typeof CarVehicleSchema>

export const CarDataSchema = z
  .object({
    associatedEquipments: z.array(AssociatedEquipmentsSchema).exactOptional(),
    confirmationNumber: z
      .string()
      .regex(/[a-zA-Z0-9]{1-20}/)
      .meta({ description: 'Confirmation number' })
      .exactOptional(),
    driver: DriverSchema.exactOptional(),
    dropoff: DropoffSchema.exactOptional(),
    pickup: PickupSchema.exactOptional(),
    serviceProviderName: z
      .string()
      .max(70)
      .meta({ description: 'car provider information(Car rental compay name)' })
      .exactOptional(),
    vehicle: CarVehicleSchema.exactOptional(),
  })
  .meta({ description: 'Car Product' })
  .meta({ ref: 'carData' })

export type CarData = z.infer<typeof CarDataSchema>

export const CarSchema = z.object({ car: CarDataSchema.exactOptional() }).meta({ ref: 'car' })

export type Car = z.infer<typeof CarSchema>

export const ContactHotelSchema = z
  .object({ phone: z.string().meta({ description: 'phome number' }).exactOptional() })
  .meta({ ref: 'contactHotel' })

export type ContactHotel = z.infer<typeof ContactHotelSchema>

export const DepartureSchema = z
  .object({
    iataCode: z
      .string()
      .meta({ description: 'IATA location code', examples: ['PAR'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
    subType: z
      .string()
      .meta({
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'departure' })

export type Departure = z.infer<typeof DepartureSchema>

export const EmailSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Email address (e.g. john@smith.com)' })
      .exactOptional(),
    category: z
      .enum(['BUSINESS', 'PERSONAL', 'OTHER'])
      .meta({ description: 'Category of the contact element' })
      .exactOptional(),
  })
  .meta({ description: 'Email information.' })
  .meta({ ref: 'email' })

export type Email = z.infer<typeof EmailSchema>

export const EndSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    iataCode: z
      .string()
      .meta({ description: 'IATA location code', examples: ['PAR'] })
      .exactOptional(),
    localDateTime: z
      .string()
      .meta({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'end' })

export type End = z.infer<typeof EndSchema>

export const IssueSchema = z
  .object({
    code: z
      .int()
      .meta({
        description:
          'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      })
      .exactOptional(),
    source: z
      .object({
        example: z
          .string()
          .meta({ description: 'A sample input to guide the user when resolving this issue' })
          .exactOptional(),
        parameter: z
          .string()
          .meta({ description: 'The key of the URI path or query parameter that caused the error' })
          .exactOptional(),
        pointer: z
          .string()
          .meta({
            description:
              'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z
      .int()
      .meta({
        description:
          'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Error Definition' })
  .meta({ ref: 'issue' })

export type Issue = z.infer<typeof IssueSchema>

export const Error400Schema = z
  .object({ errors: z.array(IssueSchema).exactOptional() })
  .meta({ ref: 'error_400' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error500Schema = z
  .object({ errors: z.array(IssueSchema).exactOptional() })
  .meta({ ref: 'error_500' })

export type Error500 = z.infer<typeof Error500Schema>

export const Error501Schema = z
  .object({ errors: z.array(IssueSchema).exactOptional() })
  .meta({ ref: 'error_501' })

export type Error501 = z.infer<typeof Error501Schema>

export const GuestsSchema = z
  .object({
    adults: z
      .int()
      .min(1)
      .multipleOf(9)
      .meta({ description: 'number of adult guests (1-9) per room', examples: ['2'] })
      .exactOptional(),
    childAge: z
      .array(z.int())
      .meta({
        description:
          'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'guests' })

export type Guests = z.infer<typeof GuestsSchema>

export const PoliciesSchema = z
  .object({ cancellation: CancellationSchema.exactOptional() })
  .meta({ description: 'Booking Rules' })
  .meta({ ref: 'policies' })

export type Policies = z.infer<typeof PoliciesSchema>

export const TypeEstimatedSchema = z
  .object({
    bedType: z.string().meta({ description: 'Type of the bed' }).exactOptional(),
    beds: z.int().meta({ description: 'Number of beds in the room (1-9)' }).exactOptional(),
    category: z.string().meta({ description: 'Category code' }).exactOptional(),
  })
  .meta({
    description:
      '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
  })
  .meta({ ref: 'typeEstimated' })

export type TypeEstimated = z.infer<typeof TypeEstimatedSchema>

export const RoomSchema = z
  .object({
    type: z
      .string()
      .regex(/^[A-Z0-9*]{3}$/)
      .meta({
        description:
          'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
      })
      .exactOptional(),
    typeEstimated: TypeEstimatedSchema.exactOptional(),
  })
  .meta({ ref: 'room' })

export type Room = z.infer<typeof RoomSchema>

export const HotelDataSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    amenities: z.array(z.string()).meta({ description: 'amenities (list)' }).exactOptional(),
    checkInDate: z
      .string()
      .meta({
        description:
          'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
        examples: [' 2020-12-30'],
      })
      .exactOptional(),
    checkOutDate: z
      .string()
      .meta({
        description:
          'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
        examples: ['2020-12-31'],
      })
      .exactOptional(),
    confirmationNumber: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Confirmation number' })
      .exactOptional(),
    contact: ContactHotelSchema.exactOptional(),
    description: DescriptionSchema.exactOptional(),
    guests: GuestsSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Hotel Name', examples: ['Hotel de Paris'] })
      .exactOptional(),
    policies: PoliciesSchema.exactOptional(),
    room: RoomSchema.exactOptional(),
    roomQuantity: z
      .int()
      .min(1)
      .multipleOf(9)
      .meta({ description: 'number of rooms (1-9)', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: '\t\nHotel product' })
  .meta({ ref: 'hotelData' })

export type HotelData = z.infer<typeof HotelDataSchema>

export const HotelSchema = z
  .object({ hotel: HotelDataSchema.exactOptional() })
  .meta({ ref: 'hotel' })

export type Hotel = z.infer<typeof HotelSchema>

export const NameSchema = z
  .object({
    firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
    lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
    middleName: z
      .string()
      .meta({ description: 'Middle name(s), for example "Lee" in "John Lee Smith".' })
      .exactOptional(),
    prefix: z.string().meta({ description: 'Name prefix (e.g. Doctor)' }).exactOptional(),
    suffix: z
      .string()
      .meta({ description: 'Name suffix (e.g. Junior, III, etc).' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of the name of a physical person' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const PriceSchema = z
  .object({
    base: z.string().exactOptional(),
    currency: z
      .string()
      .meta({ description: 'currency Code apply to all elements of the price' })
      .exactOptional(),
    total: z.string().meta({ description: 'Total = base + totalTaxes +' }).exactOptional(),
    totalTaxes: z.string().exactOptional(),
  })
  .meta({ description: 'Price valuation information' })
  .meta({ ref: 'price' })

export type Price = z.infer<typeof PriceSchema>

export const StakeholderSchema = z
  .object({
    age: z
      .int()
      .meta({ description: 'Current age of the individual.', examples: ['40'] })
      .exactOptional(),
    dateOfBirth: z
      .string()
      .meta({ description: "The individual's date of birth.", examples: ['1978-10-05'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'item identifier', examples: ['ABCDEF-2019-10-05-PT-1'] })
      .exactOptional(),
    name: NameSchema.exactOptional(),
    nationality: z.string().meta({ description: 'Nationality of the Stakeholder' }).exactOptional(),
    passangerTypeCode: z
      .string()
      .max(3)
      .meta({
        description:
          '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
        examples: ['ADT'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
  })
  .meta({ ref: 'stakeholder' })

export type Stakeholder = z.infer<typeof StakeholderSchema>

export const StartSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    iataCode: z
      .string()
      .meta({ description: 'IATA location code', examples: ['PAR'] })
      .exactOptional(),
    localDateTime: z
      .string()
      .meta({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a particular point or place in physical space' })
  .meta({ ref: 'start' })

export type Start = z.infer<typeof StartSchema>

export const VehicleSchema = z
  .object({
    code: z
      .string()
      .meta({ examples: ['TGD'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['TGV 1253'] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['1234'] })
      .exactOptional(),
    vehicleType: z
      .string()
      .meta({
        description:
          'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
        examples: ['005'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
  })
  .meta({ ref: 'vehicle' })

export type Vehicle = z.infer<typeof VehicleSchema>

export const TrainDataSchema = z
  .object({
    arrival: ArrivalSchema.exactOptional(),
    arrivalDateTime: z
      .string()
      .meta({
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
        examples: ['2017-03-02T08:00:00Z'],
      })
      .exactOptional(),
    arrivalTrack: z
      .string()
      .meta({ examples: ['20'] })
      .exactOptional(),
    bookingClass: z
      .string()
      .regex(/[a-zA-Z0-9]{1-2}/)
      .meta({ description: 'Booking class' })
      .exactOptional(),
    confirmNbr: z
      .string()
      .regex(/[a-zA-Z0-9]{1-20}/)
      .meta({ description: 'Confirmation number' })
      .exactOptional(),
    departure: DepartureSchema.exactOptional(),
    departureDateTime: z
      .string()
      .meta({
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
        examples: ['2017-03-02T08:00:00Z'],
      })
      .exactOptional(),
    departureTrack: z
      .string()
      .meta({ examples: ['A'] })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
        examples: ['PT4H7'],
      })
      .exactOptional(),
    seats: z.array(SeatsSchema).exactOptional(),
    serviceProviderName: z.string().meta({ description: 'Provider name' }).exactOptional(),
    vehicle: VehicleSchema.exactOptional(),
  })
  .meta({ description: 'Train Product' })
  .meta({ ref: 'trainData' })

export type TrainData = z.infer<typeof TrainDataSchema>

export const TrainSchema = z
  .object({ train: TrainDataSchema.exactOptional() })
  .meta({ ref: 'train' })

export type Train = z.infer<typeof TrainSchema>

export const TravelAgencySchema = z
  .object({
    address: AddressSchema.exactOptional(),
    email: EmailSchema.exactOptional(),
    officeName: z
      .string()
      .meta({ description: 'Office name of the travel agency' })
      .exactOptional(),
    phone: PhoneSchema.exactOptional(),
  })
  .meta({ description: 'details on the travel agency owning the trip' })
  .meta({ ref: 'travelAgency' })

export type TravelAgency = z.infer<typeof TravelAgencySchema>

export const TripSchema = z
  .object({
    bookingDate: z.string().meta({ description: 'itinerary booking date' }).exactOptional(),
    bookingNumber: z
      .string()
      .meta({ description: 'Ticket No(Specially for Air and Train segment)' })
      .exactOptional(),
    creationDateTime: z
      .string()
      .meta({
        description:
          'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
      })
      .exactOptional(),
    description: z.string().max(140).meta({ description: 'Trip description' }).exactOptional(),
    end: EndSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    products: z.array(z.xor([AirSchema, HotelSchema, CarSchema, TrainSchema])).exactOptional(),
    provider: z
      .string()
      .regex(/[a-zA-Z0-9]{1-35}/)
      .meta({ description: 'information of the booking provider' })
      .exactOptional(),
    reference: z
      .string()
      .regex(/[a-f0-9]{6,10}/)
      .meta({ description: 'Reference of the Trip' })
      .exactOptional(),
    stakeholders: z.array(StakeholderSchema).exactOptional(),
    start: StartSchema.exactOptional(),
    title: z.string().max(128).meta({ description: 'Trip label or name' }).exactOptional(),
    travelAgency: TravelAgencySchema.exactOptional(),
    type: z.string().meta({ description: 'the resource name' }).exactOptional(),
  })
  .meta({ ref: 'trip' })

export type Trip = z.infer<typeof TripSchema>

export const WarningsSchema = z
  .object({
    code: z
      .int()
      .meta({
        description:
          'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      })
      .exactOptional(),
    source: z
      .object({
        example: z
          .string()
          .meta({ description: 'A sample input to guide the user when resolving this issue' })
          .exactOptional(),
        parameter: z
          .string()
          .meta({
            description: 'The key of the URI path or query parameter that caused the warning',
          })
          .exactOptional(),
        pointer: z
          .string()
          .meta({
            description:
              'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
          })
          .exactOptional(),
      })
      .meta({ description: 'The Warning Source Definition' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Warning Definition' })
  .meta({ ref: 'warnings' })

export type Warnings = z.infer<typeof WarningsSchema>
