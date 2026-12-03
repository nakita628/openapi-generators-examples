import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description('Category of the contact element'),
          v.metadata({ examples: ['BUSINESS , PERSONAL , OTHER'] }),
        ),
        cityName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z -]{1,35}/)),
          v.description('Full city name. Example: Dublin'),
        ),
        countryCode: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z]{2}/)),
          v.description('ISO 3166-1 country code'),
        ),
        lines: v.pipe(
          v.array(v.string()),
          v.description(
            'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
          ),
        ),
        postalBox: v.pipe(v.string(), v.description('E.g. BP 220')),
        postalCode: v.pipe(v.string(), v.description('Example: 74130')),
        state: v.pipe(
          v.string(),
          v.description('State, province or country name'),
          v.metadata({ examples: ['Florida'] }),
        ),
        stateCode: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,2}/)),
          v.description('State code (two character standard IATA state code)'),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
          ),
        ),
      }),
    ),
    v.description('Address information'),
  ),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AircraftSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aircraftDescription: v.pipe(
          v.string(),
          v.description('aircraft description (ex BOEING 737 ALL SERIES PASSENGER)'),
        ),
        aircraftType: v.pipe(v.string(), v.description('aircraft type (ex 320, 777, ...)')),
      }),
    ),
    v.description('description of the aircraft equipment'),
  ),
  v.metadata({ ref: 'aircraft' }),
)

export type Aircraft = v.InferOutput<typeof AircraftSchema>

export const ArrivalAirSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iataCode: v.pipe(
          v.string(),
          v.description('IATA Airport code'),
          v.metadata({ examples: ['JFK'] }),
        ),
        localDateTime: v.pipe(
          v.string(),
          v.description(
            'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
          ),
          v.metadata({ examples: ['2020-01-13T17:09:00'] }),
        ),
        terminal: v.pipe(
          v.string(),
          v.description('Terminal name / number'),
          v.metadata({ examples: ['T2'] }),
        ),
      }),
    ),
    v.description('Departure or arrival information'),
  ),
  v.metadata({ ref: 'arrivalAir' }),
)

export type ArrivalAir = v.InferOutput<typeof ArrivalAirSchema>

export const ArrivalAirportLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'arrivalAirportLocation' }),
)

export type ArrivalAirportLocation = v.InferOutput<typeof ArrivalAirportLocationSchema>

export const WeightSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          v.string(),
          v.description('Defines the weight value with the specified unit with decimal position.'),
          v.metadata({ examples: ['125,5'] }),
        ),
      }),
    ),
    v.description('An object representing weight and unit.'),
  ),
  v.metadata({ ref: 'weight' }),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const BaggagesSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of units')),
      weight: WeightSchema,
    }),
  ),
  v.metadata({ ref: 'baggages' }),
)

export type Baggages = v.InferOutput<typeof BaggagesSchema>

export const DepartureAirSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checkInEndTime: v.string(),
        iataCode: v.pipe(
          v.string(),
          v.description('IATA Airport code'),
          v.metadata({ examples: ['JFK'] }),
        ),
        localDateTime: v.pipe(
          v.string(),
          v.description(
            'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
          ),
          v.metadata({ examples: ['2020-01-13T17:09:00'] }),
        ),
        terminal: v.pipe(
          v.string(),
          v.description('Terminal name / number'),
          v.metadata({ examples: ['T2'] }),
        ),
      }),
    ),
    v.description('Departure or arrival information'),
  ),
  v.metadata({ ref: 'departureAir' }),
)

export type DepartureAir = v.InferOutput<typeof DepartureAirSchema>

export const DepartureAirportLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'departureAirportLocation' }),
)

export type DepartureAirportLocation = v.InferOutput<typeof DepartureAirportLocationSchema>

export const CarrierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ name: v.pipe(v.string(), v.description('Common name of the organization.')) }),
    ),
    v.description('Includes the common name of the carrier (Operating or Marketing)'),
  ),
  v.metadata({ ref: 'carrier' }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const FlightDesignatorSchema = v.pipe(
  v.partial(
    v.object({
      carrierCode: v.pipe(
        v.string(),
        v.description('Two letter IATA standard carrier code'),
        v.metadata({ examples: ['6X'] }),
      ),
      flightNumber: v.pipe(
        v.string(),
        v.description('1-4 digit number'),
        v.metadata({ examples: ['333'] }),
      ),
      operationalSuffix: v.pipe(
        v.string(),
        v.description('the operational suffix'),
        v.metadata({ examples: ['A'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'flightDesignator' }),
)

export type FlightDesignator = v.InferOutput<typeof FlightDesignatorSchema>

export const MarketingSchema = v.pipe(
  v.partial(v.object({ carrier: CarrierSchema, flightDesignator: FlightDesignatorSchema })),
  v.metadata({ ref: 'marketing' }),
)

export type Marketing = v.InferOutput<typeof MarketingSchema>

export const MealSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Code of the meal served on board')),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(199)),
        v.description('Description of the meal served on board'),
      ),
    }),
  ),
  v.metadata({ ref: 'meal' }),
)

export type Meal = v.InferOutput<typeof MealSchema>

export const OperatingSchema = v.pipe(
  v.partial(v.object({ carrier: CarrierSchema, flightDesignator: FlightDesignatorSchema })),
  v.metadata({ ref: 'operating' }),
)

export type Operating = v.InferOutput<typeof OperatingSchema>

export const SeatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cabin: v.pipe(v.string(), v.description('Cabin code associated to the seat')),
        number: v.pipe(
          v.string(),
          v.description(
            "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'seats' }),
)

export type Seats = v.InferOutput<typeof SeatsSchema>

export const AssociationRefsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Id of related resource')),
        type: v.pipe(v.string(), v.description('Type of related resource')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'associationRefs' }),
)

export type AssociationRefs = v.InferOutput<typeof AssociationRefsSchema>

export const AirDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aircraft: AircraftSchema,
        arrival: ArrivalAirSchema,
        arrivalAirportLocation: ArrivalAirportLocationSchema,
        baggages: BaggagesSchema,
        confirmationNumber: v.string(),
        departure: DepartureAirSchema,
        departureAirportLocation: DepartureAirportLocationSchema,
        marketing: MarketingSchema,
        meal: MealSchema,
        operating: OperatingSchema,
        seats: v.array(
          v.intersect([
            SeatsSchema,
            v.partial(v.object({ associationRefs: v.array(AssociationRefsSchema) })),
          ]),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'airData' }),
)

export type AirData = v.InferOutput<typeof AirDataSchema>

export const AirSchema = v.pipe(
  v.partial(v.object({ air: AirDataSchema })),
  v.metadata({ ref: 'air' }),
)

export type Air = v.InferOutput<typeof AirSchema>

export const ArrivalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iataCode: v.pipe(
          v.string(),
          v.description('IATA location code'),
          v.metadata({ examples: ['PAR'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
        subtype: v.pipe(
          v.string(),
          v.description('Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
      }),
    ),
    v.description('\t\nDescription of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'arrival' }),
)

export type Arrival = v.InferOutput<typeof ArrivalSchema>

export const AssociatedEquipmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z]{1-70}/)),
          v.description('Equipment name'),
        ),
      }),
    ),
    v.description(
      'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
    ),
  ),
  v.metadata({ ref: 'associatedEquipments' }),
)

export type AssociatedEquipments = v.InferOutput<typeof AssociatedEquipmentsSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description('Free Text'),
          v.metadata({ examples: ['Do you need and example ?'] }),
        ),
      }),
    ),
    v.description(
      '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
    ),
  ),
  v.metadata({ ref: 'description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const CancellationSchema = v.pipe(
  v.partial(v.object({ description: DescriptionSchema })),
  v.metadata({ ref: 'cancellation' }),
)

export type Cancellation = v.InferOutput<typeof CancellationSchema>

export const PhoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['BUSINESS', 'PERSONAL', 'OTHER']),
          v.description('Category of the contact element'),
        ),
        countryCode: v.pipe(
          v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
          v.description('Country code of the country (ISO3166-1). E.g. "US" for the United States'),
          v.metadata({ examples: ['FR'] }),
        ),
        number: v.pipe(
          v.pipe(v.string(), v.regex(/{0-9]{1,15}/)),
          v.description(
            'Phone number. Composed of digits only. The number of digits depends on the country.',
          ),
          v.metadata({ examples: ['0336123123'] }),
        ),
      }),
    ),
    v.description('Phone information.'),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const ContactSchema = v.pipe(
  v.partial(v.object({ phone: PhoneSchema })),
  v.metadata({ ref: 'contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DriverSchema = v.pipe(
  v.partial(v.object({ contacts: v.array(ContactSchema) })),
  v.metadata({ ref: 'driver' }),
)

export type Driver = v.InferOutput<typeof DriverSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        iataCode: v.pipe(
          v.string(),
          v.description('IATA location code'),
          v.metadata({ examples: ['PAR'] }),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const DropoffSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        localDateTime: v.pipe(
          v.string(),
          v.description('local date and time compliant with ISO8601.'),
        ),
        location: LocationSchema,
      }),
    ),
    v.description('dropoff location and time of the rented vehicle.'),
  ),
  v.metadata({ ref: 'dropoff' }),
)

export type Dropoff = v.InferOutput<typeof DropoffSchema>

export const PickupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        localDateTime: v.pipe(
          v.string(),
          v.description('local date and time compliant with ISO8601.'),
        ),
        location: LocationSchema,
      }),
    ),
    v.description('\t\nPick-up location and time of the rented vehicle.'),
  ),
  v.metadata({ ref: 'pickup' }),
)

export type Pickup = v.InferOutput<typeof PickupSchema>

export const CarVehicleSchema = v.pipe(
  v.partial(
    v.object({
      acrissCode: v.pipe(
        v.string(),
        v.description('Association of car rental industry systems standards'),
        v.metadata({ examples: ['EDMR'] }),
      ),
      carModel: v.pipe(
        v.string(),
        v.description('Car model name'),
        v.metadata({ examples: [' Polo or similar'] }),
      ),
      doors: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of doors')),
    }),
  ),
  v.metadata({ ref: 'carVehicle' }),
)

export type CarVehicle = v.InferOutput<typeof CarVehicleSchema>

export const CarDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        associatedEquipments: v.array(AssociatedEquipmentsSchema),
        confirmationNumber: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1-20}/)),
          v.description('Confirmation number'),
        ),
        driver: DriverSchema,
        dropoff: DropoffSchema,
        pickup: PickupSchema,
        serviceProviderName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(70)),
          v.description('car provider information(Car rental compay name)'),
        ),
        vehicle: CarVehicleSchema,
      }),
    ),
    v.description('Car Product'),
  ),
  v.metadata({ ref: 'carData' }),
)

export type CarData = v.InferOutput<typeof CarDataSchema>

export const CarSchema = v.pipe(
  v.partial(v.object({ car: CarDataSchema })),
  v.metadata({ ref: 'car' }),
)

export type Car = v.InferOutput<typeof CarSchema>

export const ContactHotelSchema = v.pipe(
  v.partial(v.object({ phone: v.pipe(v.string(), v.description('phome number')) })),
  v.metadata({ ref: 'contactHotel' }),
)

export type ContactHotel = v.InferOutput<typeof ContactHotelSchema>

export const DepartureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iataCode: v.pipe(
          v.string(),
          v.description('IATA location code'),
          v.metadata({ examples: ['PAR'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
        subType: v.pipe(
          v.string(),
          v.description('Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)'),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'departure' }),
)

export type Departure = v.InferOutput<typeof DepartureSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description('Email address (e.g. john@smith.com)')),
        category: v.pipe(
          v.picklist(['BUSINESS', 'PERSONAL', 'OTHER']),
          v.description('Category of the contact element'),
        ),
      }),
    ),
    v.description('Email information.'),
  ),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EndSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        iataCode: v.pipe(
          v.string(),
          v.description('IATA location code'),
          v.metadata({ examples: ['PAR'] }),
        ),
        localDateTime: v.pipe(
          v.string(),
          v.description(
            'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'end' }),
)

export type End = v.InferOutput<typeof EndSchema>

export const IssueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
          ),
        ),
        detail: v.pipe(
          v.string(),
          v.description(
            'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          ),
        ),
        source: v.partial(
          v.object({
            example: v.pipe(
              v.string(),
              v.description('A sample input to guide the user when resolving this issue'),
            ),
            parameter: v.pipe(
              v.string(),
              v.description('The key of the URI path or query parameter that caused the error'),
            ),
            pointer: v.pipe(
              v.string(),
              v.description(
                'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
              ),
            ),
          }),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          ),
        ),
      }),
    ),
    v.description('The Error Definition'),
  ),
  v.metadata({ ref: 'issue' }),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const Error400Schema = v.pipe(
  v.partial(v.object({ errors: v.array(IssueSchema) })),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error500Schema = v.pipe(
  v.partial(v.object({ errors: v.array(IssueSchema) })),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error501Schema = v.pipe(
  v.partial(v.object({ errors: v.array(IssueSchema) })),
  v.metadata({ ref: 'error_501' }),
)

export type Error501 = v.InferOutput<typeof Error501Schema>

export const GuestsSchema = v.pipe(
  v.partial(
    v.object({
      adults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.multipleOf(9)),
        v.description('number of adult guests (1-9) per room'),
        v.metadata({ examples: ['2'] }),
      ),
      childAge: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'guests' }),
)

export type Guests = v.InferOutput<typeof GuestsSchema>

export const PoliciesSchema = v.pipe(
  v.pipe(v.partial(v.object({ cancellation: CancellationSchema })), v.description('Booking Rules')),
  v.metadata({ ref: 'policies' }),
)

export type Policies = v.InferOutput<typeof PoliciesSchema>

export const TypeEstimatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bedType: v.pipe(v.string(), v.description('Type of the bed')),
        beds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of beds in the room (1-9)'),
        ),
        category: v.pipe(v.string(), v.description('Category code')),
      }),
    ),
    v.description(
      '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
    ),
  ),
  v.metadata({ ref: 'typeEstimated' }),
)

export type TypeEstimated = v.InferOutput<typeof TypeEstimatedSchema>

export const RoomSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z0-9*]{3}$/)),
        v.description(
          'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
        ),
      ),
      typeEstimated: TypeEstimatedSchema,
    }),
  ),
  v.metadata({ ref: 'room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const HotelDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        amenities: v.pipe(v.array(v.string()), v.description('amenities (list)')),
        checkInDate: v.pipe(
          v.string(),
          v.description(
            'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
          ),
          v.metadata({ examples: [' 2020-12-30'] }),
        ),
        checkOutDate: v.pipe(
          v.string(),
          v.description(
            'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
          ),
          v.metadata({ examples: ['2020-12-31'] }),
        ),
        confirmationNumber: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('Confirmation number'),
        ),
        contact: ContactHotelSchema,
        description: DescriptionSchema,
        guests: GuestsSchema,
        name: v.pipe(
          v.string(),
          v.description('Hotel Name'),
          v.metadata({ examples: ['Hotel de Paris'] }),
        ),
        policies: PoliciesSchema,
        room: RoomSchema,
        roomQuantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.multipleOf(9)),
          v.description('number of rooms (1-9)'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('\t\nHotel product'),
  ),
  v.metadata({ ref: 'hotelData' }),
)

export type HotelData = v.InferOutput<typeof HotelDataSchema>

export const HotelSchema = v.pipe(
  v.partial(v.object({ hotel: HotelDataSchema })),
  v.metadata({ ref: 'hotel' }),
)

export type Hotel = v.InferOutput<typeof HotelSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        firstName: v.pipe(v.string(), v.description('First name.')),
        lastName: v.pipe(v.string(), v.description('Last name.')),
        middleName: v.pipe(
          v.string(),
          v.description('Middle name(s), for example "Lee" in "John Lee Smith".'),
        ),
        prefix: v.pipe(v.string(), v.description('Name prefix (e.g. Doctor)')),
        suffix: v.pipe(v.string(), v.description('Name suffix (e.g. Junior, III, etc).')),
        title: v.pipe(
          v.string(),
          v.description(
            'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
          ),
        ),
      }),
    ),
    v.description('Description of the name of a physical person'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PriceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        base: v.string(),
        currency: v.pipe(
          v.string(),
          v.description('currency Code apply to all elements of the price'),
        ),
        total: v.pipe(v.string(), v.description('Total = base + totalTaxes +')),
        totalTaxes: v.string(),
      }),
    ),
    v.description('Price valuation information'),
  ),
  v.metadata({ ref: 'price' }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const StakeholderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        age: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Current age of the individual.'),
          v.metadata({ examples: ['40'] }),
        ),
        dateOfBirth: v.pipe(
          v.string(),
          v.description("The individual's date of birth."),
          v.metadata({ examples: ['1978-10-05'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('item identifier'),
          v.metadata({ examples: ['ABCDEF-2019-10-05-PT-1'] }),
        ),
        name: NameSchema,
        nationality: v.pipe(v.string(), v.description('Nationality of the Stakeholder')),
        passangerTypeCode: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(3)),
          v.description(
            '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
          ),
          v.metadata({ examples: ['ADT'] }),
        ),
      }),
    ),
    v.description(
      'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
    ),
  ),
  v.metadata({ ref: 'stakeholder' }),
)

export type Stakeholder = v.InferOutput<typeof StakeholderSchema>

export const StartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        iataCode: v.pipe(
          v.string(),
          v.description('IATA location code'),
          v.metadata({ examples: ['PAR'] }),
        ),
        localDateTime: v.pipe(
          v.string(),
          v.description(
            'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
          v.metadata({ examples: ['Eiffel Tower'] }),
        ),
      }),
    ),
    v.description('Description of a particular point or place in physical space'),
  ),
  v.metadata({ ref: 'start' }),
)

export type Start = v.InferOutput<typeof StartSchema>

export const VehicleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['TGD'] })),
        displayName: v.pipe(v.string(), v.metadata({ examples: ['TGV 1253'] })),
        number: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
        vehicleType: v.pipe(
          v.string(),
          v.description(
            'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
          ),
          v.metadata({ examples: ['005'] }),
        ),
      }),
    ),
    v.description(
      'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
    ),
  ),
  v.metadata({ ref: 'vehicle' }),
)

export type Vehicle = v.InferOutput<typeof VehicleSchema>

export const TrainDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arrival: ArrivalSchema,
        arrivalDateTime: v.pipe(
          v.string(),
          v.description(
            'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
          ),
          v.metadata({ examples: ['2017-03-02T08:00:00Z'] }),
        ),
        arrivalTrack: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
        bookingClass: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1-2}/)),
          v.description('Booking class'),
        ),
        confirmNbr: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1-20}/)),
          v.description('Confirmation number'),
        ),
        departure: DepartureSchema,
        departureDateTime: v.pipe(
          v.string(),
          v.description(
            'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
          ),
          v.metadata({ examples: ['2017-03-02T08:00:00Z'] }),
        ),
        departureTrack: v.pipe(v.string(), v.metadata({ examples: ['A'] })),
        duration: v.pipe(
          v.string(),
          v.description(
            'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
          ),
          v.metadata({ examples: ['PT4H7'] }),
        ),
        seats: v.array(SeatsSchema),
        serviceProviderName: v.pipe(v.string(), v.description('Provider name')),
        vehicle: VehicleSchema,
      }),
    ),
    v.description('Train Product'),
  ),
  v.metadata({ ref: 'trainData' }),
)

export type TrainData = v.InferOutput<typeof TrainDataSchema>

export const TrainSchema = v.pipe(
  v.partial(v.object({ train: TrainDataSchema })),
  v.metadata({ ref: 'train' }),
)

export type Train = v.InferOutput<typeof TrainSchema>

export const TravelAgencySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        email: EmailSchema,
        officeName: v.pipe(v.string(), v.description('Office name of the travel agency')),
        phone: PhoneSchema,
      }),
    ),
    v.description('details on the travel agency owning the trip'),
  ),
  v.metadata({ ref: 'travelAgency' }),
)

export type TravelAgency = v.InferOutput<typeof TravelAgencySchema>

export const TripSchema = v.pipe(
  v.partial(
    v.object({
      bookingDate: v.pipe(v.string(), v.description('itinerary booking date')),
      bookingNumber: v.pipe(
        v.string(),
        v.description('Ticket No(Specially for Air and Train segment)'),
      ),
      creationDateTime: v.pipe(
        v.string(),
        v.description(
          'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('Trip description'),
      ),
      end: EndSchema,
      price: PriceSchema,
      products: v.array(v.union([AirSchema, HotelSchema, CarSchema, TrainSchema])),
      provider: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1-35}/)),
        v.description('information of the booking provider'),
      ),
      reference: v.pipe(
        v.pipe(v.string(), v.regex(/[a-f0-9]{6,10}/)),
        v.description('Reference of the Trip'),
      ),
      stakeholders: v.array(StakeholderSchema),
      start: StartSchema,
      title: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('Trip label or name')),
      travelAgency: TravelAgencySchema,
      type: v.pipe(v.string(), v.description('the resource name')),
    }),
  ),
  v.metadata({ ref: 'trip' }),
)

export type Trip = v.InferOutput<typeof TripSchema>

export const WarningsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
          ),
        ),
        detail: v.pipe(
          v.string(),
          v.description(
            'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          ),
        ),
        source: v.pipe(
          v.partial(
            v.object({
              example: v.pipe(
                v.string(),
                v.description('A sample input to guide the user when resolving this issue'),
              ),
              parameter: v.pipe(
                v.string(),
                v.description('The key of the URI path or query parameter that caused the warning'),
              ),
              pointer: v.pipe(
                v.string(),
                v.description(
                  'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
                ),
              ),
            }),
          ),
          v.description('The Warning Source Definition'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          ),
        ),
      }),
    ),
    v.description('The Warning Definition'),
  ),
  v.metadata({ ref: 'warnings' }),
)

export type Warnings = v.InferOutput<typeof WarningsSchema>
