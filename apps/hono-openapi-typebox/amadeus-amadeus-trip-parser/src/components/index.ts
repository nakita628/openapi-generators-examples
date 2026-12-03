import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description: 'Category of the contact element',
        examples: ['BUSINESS , PERSONAL , OTHER'],
      }),
    ),
    cityName: Type.Optional(
      Type.String({ pattern: '[a-zA-Z -]{1,35}', description: 'Full city name. Example: Dublin' }),
    ),
    countryCode: Type.Optional(
      Type.String({ pattern: '[a-zA-Z]{2}', description: 'ISO 3166-1 country code' }),
    ),
    lines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
      }),
    ),
    postalBox: Type.Optional(Type.String({ description: 'E.g. BP 220' })),
    postalCode: Type.Optional(Type.String({ description: 'Example: 74130' })),
    state: Type.Optional(
      Type.String({ description: 'State, province or country name', examples: ['Florida'] }),
    ),
    stateCode: Type.Optional(
      Type.String({
        pattern: '[a-zA-Z0-9]{1,2}',
        description: 'State code (two character standard IATA state code)',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
      }),
    ),
  },
  { ref: 'address', description: 'Address information' },
)

export type Address = Static<typeof AddressSchema>

export const AircraftSchema = Type.Object(
  {
    aircraftDescription: Type.Optional(
      Type.String({ description: 'aircraft description (ex BOEING 737 ALL SERIES PASSENGER)' }),
    ),
    aircraftType: Type.Optional(Type.String({ description: 'aircraft type (ex 320, 777, ...)' })),
  },
  { ref: 'aircraft', description: 'description of the aircraft equipment' },
)

export type Aircraft = Static<typeof AircraftSchema>

export const ArrivalAirSchema = Type.Object(
  {
    iataCode: Type.Optional(Type.String({ description: 'IATA Airport code', examples: ['JFK'] })),
    localDateTime: Type.Optional(
      Type.String({
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
        examples: ['2020-01-13T17:09:00'],
      }),
    ),
    terminal: Type.Optional(
      Type.String({ description: 'Terminal name / number', examples: ['T2'] }),
    ),
  },
  { ref: 'arrivalAir', description: 'Departure or arrival information' },
)

export type ArrivalAir = Static<typeof ArrivalAirSchema>

export const ArrivalAirportLocationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
  },
  {
    ref: 'arrivalAirportLocation',
    description: 'Description of a particular point or place in physical space',
  },
)

export type ArrivalAirportLocation = Static<typeof ArrivalAirportLocationSchema>

export const WeightSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        description: 'Defines the weight value with the specified unit with decimal position.',
        examples: ['125,5'],
      }),
    ),
  },
  { ref: 'weight', description: 'An object representing weight and unit.' },
)

export type Weight = Static<typeof WeightSchema>

export const BaggagesSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Integer({ description: 'Total number of units' })),
    weight: Type.Optional(WeightSchema),
  },
  { ref: 'baggages' },
)

export type Baggages = Static<typeof BaggagesSchema>

export const DepartureAirSchema = Type.Object(
  {
    checkInEndTime: Type.Optional(Type.String()),
    iataCode: Type.Optional(Type.String({ description: 'IATA Airport code', examples: ['JFK'] })),
    localDateTime: Type.Optional(
      Type.String({
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
        examples: ['2020-01-13T17:09:00'],
      }),
    ),
    terminal: Type.Optional(
      Type.String({ description: 'Terminal name / number', examples: ['T2'] }),
    ),
  },
  { ref: 'departureAir', description: 'Departure or arrival information' },
)

export type DepartureAir = Static<typeof DepartureAirSchema>

export const DepartureAirportLocationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
  },
  {
    ref: 'departureAirportLocation',
    description: 'Description of a particular point or place in physical space',
  },
)

export type DepartureAirportLocation = Static<typeof DepartureAirportLocationSchema>

export const CarrierSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Common name of the organization.' })) },
  {
    ref: 'carrier',
    description: 'Includes the common name of the carrier (Operating or Marketing)',
  },
)

export type Carrier = Static<typeof CarrierSchema>

export const FlightDesignatorSchema = Type.Object(
  {
    carrierCode: Type.Optional(
      Type.String({ description: 'Two letter IATA standard carrier code', examples: ['6X'] }),
    ),
    flightNumber: Type.Optional(
      Type.String({ description: '1-4 digit number', examples: ['333'] }),
    ),
    operationalSuffix: Type.Optional(
      Type.String({ description: 'the operational suffix', examples: ['A'] }),
    ),
  },
  { ref: 'flightDesignator' },
)

export type FlightDesignator = Static<typeof FlightDesignatorSchema>

export const MarketingSchema = Type.Object(
  {
    carrier: Type.Optional(CarrierSchema),
    flightDesignator: Type.Optional(FlightDesignatorSchema),
  },
  { ref: 'marketing' },
)

export type Marketing = Static<typeof MarketingSchema>

export const MealSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Code of the meal served on board' })),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 199,
        description: 'Description of the meal served on board',
      }),
    ),
  },
  { ref: 'meal' },
)

export type Meal = Static<typeof MealSchema>

export const OperatingSchema = Type.Object(
  {
    carrier: Type.Optional(CarrierSchema),
    flightDesignator: Type.Optional(FlightDesignatorSchema),
  },
  { ref: 'operating' },
)

export type Operating = Static<typeof OperatingSchema>

export const SeatsSchema = Type.Object(
  {
    cabin: Type.Optional(Type.String({ description: 'Cabin code associated to the seat' })),
    number: Type.Optional(
      Type.String({
        description:
          "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
      }),
    ),
  },
  { ref: 'seats', description: '' },
)

export type Seats = Static<typeof SeatsSchema>

export const AssociationRefsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Id of related resource' })),
    type: Type.Optional(Type.String({ description: 'Type of related resource' })),
  },
  { ref: 'associationRefs', description: '' },
)

export type AssociationRefs = Static<typeof AssociationRefsSchema>

export const AirDataSchema = Type.Object(
  {
    aircraft: Type.Optional(AircraftSchema),
    arrival: Type.Optional(ArrivalAirSchema),
    arrivalAirportLocation: Type.Optional(ArrivalAirportLocationSchema),
    baggages: Type.Optional(BaggagesSchema),
    confirmationNumber: Type.Optional(Type.String()),
    departure: Type.Optional(DepartureAirSchema),
    departureAirportLocation: Type.Optional(DepartureAirportLocationSchema),
    marketing: Type.Optional(MarketingSchema),
    meal: Type.Optional(MealSchema),
    operating: Type.Optional(OperatingSchema),
    seats: Type.Optional(
      Type.Array(
        Type.Intersect([
          SeatsSchema,
          Type.Object({ associationRefs: Type.Optional(Type.Array(AssociationRefsSchema)) }),
        ]),
      ),
    ),
  },
  { ref: 'airData', description: '' },
)

export type AirData = Static<typeof AirDataSchema>

export const AirSchema = Type.Object({ air: Type.Optional(AirDataSchema) }, { ref: 'air' })

export type Air = Static<typeof AirSchema>

export const ArrivalSchema = Type.Object(
  {
    iataCode: Type.Optional(Type.String({ description: 'IATA location code', examples: ['PAR'] })),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
    subtype: Type.Optional(
      Type.String({
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
        examples: ['Eiffel Tower'],
      }),
    ),
  },
  {
    ref: 'arrival',
    description: '\t\nDescription of a particular point or place in physical space',
  },
)

export type Arrival = Static<typeof ArrivalSchema>

export const AssociatedEquipmentsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ pattern: '[a-zA-Z]{1-70}', description: 'Equipment name' })),
  },
  {
    ref: 'associatedEquipments',
    description:
      'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
  },
)

export type AssociatedEquipments = Static<typeof AssociatedEquipmentsSchema>

export const DescriptionSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({ description: 'Free Text', examples: ['Do you need and example ?'] }),
    ),
  },
  {
    ref: 'description',
    description:
      '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
  },
)

export type Description = Static<typeof DescriptionSchema>

export const CancellationSchema = Type.Object(
  { description: Type.Optional(DescriptionSchema) },
  { ref: 'cancellation' },
)

export type Cancellation = Static<typeof CancellationSchema>

export const PhoneSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union([Type.Literal('BUSINESS'), Type.Literal('PERSONAL'), Type.Literal('OTHER')], {
        description: 'Category of the contact element',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        pattern: '[A-Z]{2}',
        description: 'Country code of the country (ISO3166-1). E.g. "US" for the United States',
        examples: ['FR'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        pattern: '{0-9]{1,15}',
        description:
          'Phone number. Composed of digits only. The number of digits depends on the country.',
        examples: ['0336123123'],
      }),
    ),
  },
  { ref: 'phone', description: 'Phone information.' },
)

export type Phone = Static<typeof PhoneSchema>

export const ContactSchema = Type.Object({ phone: Type.Optional(PhoneSchema) }, { ref: 'contact' })

export type Contact = Static<typeof ContactSchema>

export const DriverSchema = Type.Object(
  { contacts: Type.Optional(Type.Array(ContactSchema)) },
  { ref: 'driver' },
)

export type Driver = Static<typeof DriverSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    iataCode: Type.Optional(Type.String({ description: 'IATA location code', examples: ['PAR'] })),
  },
  { ref: 'location', description: 'Description of a particular point or place in physical space' },
)

export type Location = Static<typeof LocationSchema>

export const DropoffSchema = Type.Object(
  {
    localDateTime: Type.Optional(
      Type.String({ description: 'local date and time compliant with ISO8601.' }),
    ),
    location: Type.Optional(LocationSchema),
  },
  { ref: 'dropoff', description: 'dropoff location and time of the rented vehicle.' },
)

export type Dropoff = Static<typeof DropoffSchema>

export const PickupSchema = Type.Object(
  {
    localDateTime: Type.Optional(
      Type.String({ description: 'local date and time compliant with ISO8601.' }),
    ),
    location: Type.Optional(LocationSchema),
  },
  { ref: 'pickup', description: '\t\nPick-up location and time of the rented vehicle.' },
)

export type Pickup = Static<typeof PickupSchema>

export const CarVehicleSchema = Type.Object(
  {
    acrissCode: Type.Optional(
      Type.String({
        description: 'Association of car rental industry systems standards',
        examples: ['EDMR'],
      }),
    ),
    carModel: Type.Optional(
      Type.String({ description: 'Car model name', examples: [' Polo or similar'] }),
    ),
    doors: Type.Optional(Type.Integer({ description: 'Number of doors' })),
  },
  { ref: 'carVehicle' },
)

export type CarVehicle = Static<typeof CarVehicleSchema>

export const CarDataSchema = Type.Object(
  {
    associatedEquipments: Type.Optional(Type.Array(AssociatedEquipmentsSchema)),
    confirmationNumber: Type.Optional(
      Type.String({ pattern: '[a-zA-Z0-9]{1-20}', description: 'Confirmation number' }),
    ),
    driver: Type.Optional(DriverSchema),
    dropoff: Type.Optional(DropoffSchema),
    pickup: Type.Optional(PickupSchema),
    serviceProviderName: Type.Optional(
      Type.String({
        maxLength: 70,
        description: 'car provider information(Car rental compay name)',
      }),
    ),
    vehicle: Type.Optional(CarVehicleSchema),
  },
  { ref: 'carData', description: 'Car Product' },
)

export type CarData = Static<typeof CarDataSchema>

export const CarSchema = Type.Object({ car: Type.Optional(CarDataSchema) }, { ref: 'car' })

export type Car = Static<typeof CarSchema>

export const ContactHotelSchema = Type.Object(
  { phone: Type.Optional(Type.String({ description: 'phome number' })) },
  { ref: 'contactHotel' },
)

export type ContactHotel = Static<typeof ContactHotelSchema>

export const DepartureSchema = Type.Object(
  {
    iataCode: Type.Optional(Type.String({ description: 'IATA location code', examples: ['PAR'] })),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
    subType: Type.Optional(
      Type.String({
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
      }),
    ),
  },
  { ref: 'departure', description: 'Description of a particular point or place in physical space' },
)

export type Departure = Static<typeof DepartureSchema>

export const EmailSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Email address (e.g. john@smith.com)' })),
    category: Type.Optional(
      Type.Union([Type.Literal('BUSINESS'), Type.Literal('PERSONAL'), Type.Literal('OTHER')], {
        description: 'Category of the contact element',
      }),
    ),
  },
  { ref: 'email', description: 'Email information.' },
)

export type Email = Static<typeof EmailSchema>

export const EndSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    iataCode: Type.Optional(Type.String({ description: 'IATA location code', examples: ['PAR'] })),
    localDateTime: Type.Optional(
      Type.String({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
  },
  { ref: 'end', description: 'Description of a particular point or place in physical space' },
)

export type End = Static<typeof EndSchema>

export const IssueSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      }),
    ),
    detail: Type.Optional(
      Type.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: Type.Optional(
      Type.Object({
        example: Type.Optional(
          Type.String({
            description: 'A sample input to guide the user when resolving this issue',
          }),
        ),
        parameter: Type.Optional(
          Type.String({
            description: 'The key of the URI path or query parameter that caused the error',
          }),
        ),
        pointer: Type.Optional(
          Type.String({
            description:
              'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
          }),
        ),
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        description:
          'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
    ),
  },
  { ref: 'issue', description: 'The Error Definition' },
)

export type Issue = Static<typeof IssueSchema>

export const Error400Schema = Type.Object(
  { errors: Type.Optional(Type.Array(IssueSchema)) },
  { ref: 'error_400' },
)

export type Error400 = Static<typeof Error400Schema>

export const Error500Schema = Type.Object(
  { errors: Type.Optional(Type.Array(IssueSchema)) },
  { ref: 'error_500' },
)

export type Error500 = Static<typeof Error500Schema>

export const Error501Schema = Type.Object(
  { errors: Type.Optional(Type.Array(IssueSchema)) },
  { ref: 'error_501' },
)

export type Error501 = Static<typeof Error501Schema>

export const GuestsSchema = Type.Object(
  {
    adults: Type.Optional(
      Type.Integer({
        minimum: 1,
        multipleOf: 9,
        description: 'number of adult guests (1-9) per room',
        examples: ['2'],
      }),
    ),
    childAge: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
      }),
    ),
  },
  { ref: 'guests' },
)

export type Guests = Static<typeof GuestsSchema>

export const PoliciesSchema = Type.Object(
  { cancellation: Type.Optional(CancellationSchema) },
  { ref: 'policies', description: 'Booking Rules' },
)

export type Policies = Static<typeof PoliciesSchema>

export const TypeEstimatedSchema = Type.Object(
  {
    bedType: Type.Optional(Type.String({ description: 'Type of the bed' })),
    beds: Type.Optional(Type.Integer({ description: 'Number of beds in the room (1-9)' })),
    category: Type.Optional(Type.String({ description: 'Category code' })),
  },
  {
    ref: 'typeEstimated',
    description:
      '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
  },
)

export type TypeEstimated = Static<typeof TypeEstimatedSchema>

export const RoomSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9*]{3}$',
        description:
          'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
      }),
    ),
    typeEstimated: Type.Optional(TypeEstimatedSchema),
  },
  { ref: 'room' },
)

export type Room = Static<typeof RoomSchema>

export const HotelDataSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    amenities: Type.Optional(Type.Array(Type.String(), { description: 'amenities (list)' })),
    checkInDate: Type.Optional(
      Type.String({
        description:
          'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
        examples: [' 2020-12-30'],
      }),
    ),
    checkOutDate: Type.Optional(
      Type.String({
        description:
          'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
        examples: ['2020-12-31'],
      }),
    ),
    confirmationNumber: Type.Optional(
      Type.String({ minLength: 1, maxLength: 20, description: 'Confirmation number' }),
    ),
    contact: Type.Optional(ContactHotelSchema),
    description: Type.Optional(DescriptionSchema),
    guests: Type.Optional(GuestsSchema),
    name: Type.Optional(Type.String({ description: 'Hotel Name', examples: ['Hotel de Paris'] })),
    policies: Type.Optional(PoliciesSchema),
    room: Type.Optional(RoomSchema),
    roomQuantity: Type.Optional(
      Type.Integer({
        minimum: 1,
        multipleOf: 9,
        description: 'number of rooms (1-9)',
        examples: ['1'],
      }),
    ),
  },
  { ref: 'hotelData', description: '\t\nHotel product' },
)

export type HotelData = Static<typeof HotelDataSchema>

export const HotelSchema = Type.Object({ hotel: Type.Optional(HotelDataSchema) }, { ref: 'hotel' })

export type Hotel = Static<typeof HotelSchema>

export const NameSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ description: 'First name.' })),
    lastName: Type.Optional(Type.String({ description: 'Last name.' })),
    middleName: Type.Optional(
      Type.String({ description: 'Middle name(s), for example "Lee" in "John Lee Smith".' }),
    ),
    prefix: Type.Optional(Type.String({ description: 'Name prefix (e.g. Doctor)' })),
    suffix: Type.Optional(Type.String({ description: 'Name suffix (e.g. Junior, III, etc).' })),
    title: Type.Optional(
      Type.String({
        description:
          'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
      }),
    ),
  },
  { ref: 'name', description: 'Description of the name of a physical person' },
)

export type Name = Static<typeof NameSchema>

export const PriceSchema = Type.Object(
  {
    base: Type.Optional(Type.String()),
    currency: Type.Optional(
      Type.String({ description: 'currency Code apply to all elements of the price' }),
    ),
    total: Type.Optional(Type.String({ description: 'Total = base + totalTaxes +' })),
    totalTaxes: Type.Optional(Type.String()),
  },
  { ref: 'price', description: 'Price valuation information' },
)

export type Price = Static<typeof PriceSchema>

export const StakeholderSchema = Type.Object(
  {
    age: Type.Optional(
      Type.Integer({ description: 'Current age of the individual.', examples: ['40'] }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({ description: "The individual's date of birth.", examples: ['1978-10-05'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'item identifier', examples: ['ABCDEF-2019-10-05-PT-1'] }),
    ),
    name: Type.Optional(NameSchema),
    nationality: Type.Optional(Type.String({ description: 'Nationality of the Stakeholder' })),
    passangerTypeCode: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
        examples: ['ADT'],
      }),
    ),
  },
  {
    ref: 'stakeholder',
    description:
      'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
  },
)

export type Stakeholder = Static<typeof StakeholderSchema>

export const StartSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    iataCode: Type.Optional(Type.String({ description: 'IATA location code', examples: ['PAR'] })),
    localDateTime: Type.Optional(
      Type.String({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
        examples: ['Eiffel Tower'],
      }),
    ),
  },
  { ref: 'start', description: 'Description of a particular point or place in physical space' },
)

export type Start = Static<typeof StartSchema>

export const VehicleSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ examples: ['TGD'] })),
    displayName: Type.Optional(Type.String({ examples: ['TGV 1253'] })),
    number: Type.Optional(Type.String({ examples: ['1234'] })),
    vehicleType: Type.Optional(
      Type.String({
        description:
          'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
        examples: ['005'],
      }),
    ),
  },
  {
    ref: 'vehicle',
    description:
      'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
  },
)

export type Vehicle = Static<typeof VehicleSchema>

export const TrainDataSchema = Type.Object(
  {
    arrival: Type.Optional(ArrivalSchema),
    arrivalDateTime: Type.Optional(
      Type.String({
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
        examples: ['2017-03-02T08:00:00Z'],
      }),
    ),
    arrivalTrack: Type.Optional(Type.String({ examples: ['20'] })),
    bookingClass: Type.Optional(
      Type.String({ pattern: '[a-zA-Z0-9]{1-2}', description: 'Booking class' }),
    ),
    confirmNbr: Type.Optional(
      Type.String({ pattern: '[a-zA-Z0-9]{1-20}', description: 'Confirmation number' }),
    ),
    departure: Type.Optional(DepartureSchema),
    departureDateTime: Type.Optional(
      Type.String({
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
        examples: ['2017-03-02T08:00:00Z'],
      }),
    ),
    departureTrack: Type.Optional(Type.String({ examples: ['A'] })),
    duration: Type.Optional(
      Type.String({
        description:
          'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
        examples: ['PT4H7'],
      }),
    ),
    seats: Type.Optional(Type.Array(SeatsSchema)),
    serviceProviderName: Type.Optional(Type.String({ description: 'Provider name' })),
    vehicle: Type.Optional(VehicleSchema),
  },
  { ref: 'trainData', description: 'Train Product' },
)

export type TrainData = Static<typeof TrainDataSchema>

export const TrainSchema = Type.Object({ train: Type.Optional(TrainDataSchema) }, { ref: 'train' })

export type Train = Static<typeof TrainSchema>

export const TravelAgencySchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    email: Type.Optional(EmailSchema),
    officeName: Type.Optional(Type.String({ description: 'Office name of the travel agency' })),
    phone: Type.Optional(PhoneSchema),
  },
  { ref: 'travelAgency', description: 'details on the travel agency owning the trip' },
)

export type TravelAgency = Static<typeof TravelAgencySchema>

export const TripSchema = Type.Object(
  {
    bookingDate: Type.Optional(Type.String({ description: 'itinerary booking date' })),
    bookingNumber: Type.Optional(
      Type.String({ description: 'Ticket No(Specially for Air and Train segment)' }),
    ),
    creationDateTime: Type.Optional(
      Type.String({
        description:
          'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
      }),
    ),
    description: Type.Optional(Type.String({ maxLength: 140, description: 'Trip description' })),
    end: Type.Optional(EndSchema),
    price: Type.Optional(PriceSchema),
    products: Type.Optional(
      Type.Array(Type.Union([AirSchema, HotelSchema, CarSchema, TrainSchema])),
    ),
    provider: Type.Optional(
      Type.String({
        pattern: '[a-zA-Z0-9]{1-35}',
        description: 'information of the booking provider',
      }),
    ),
    reference: Type.Optional(
      Type.String({ pattern: '[a-f0-9]{6,10}', description: 'Reference of the Trip' }),
    ),
    stakeholders: Type.Optional(Type.Array(StakeholderSchema)),
    start: Type.Optional(StartSchema),
    title: Type.Optional(Type.String({ maxLength: 128, description: 'Trip label or name' })),
    travelAgency: Type.Optional(TravelAgencySchema),
    type: Type.Optional(Type.String({ description: 'the resource name' })),
  },
  { ref: 'trip' },
)

export type Trip = Static<typeof TripSchema>

export const WarningsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
      }),
    ),
    detail: Type.Optional(
      Type.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: Type.Optional(
      Type.Object(
        {
          example: Type.Optional(
            Type.String({
              description: 'A sample input to guide the user when resolving this issue',
            }),
          ),
          parameter: Type.Optional(
            Type.String({
              description: 'The key of the URI path or query parameter that caused the warning',
            }),
          ),
          pointer: Type.Optional(
            Type.String({
              description:
                'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
            }),
          ),
        },
        { description: 'The Warning Source Definition' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
    ),
  },
  { ref: 'warnings', description: 'The Warning Definition' },
)

export type Warnings = Static<typeof WarningsSchema>
