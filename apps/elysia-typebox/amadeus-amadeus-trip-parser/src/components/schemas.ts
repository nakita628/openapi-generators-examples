import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    category: t.Optional(
      t.String({
        example: 'BUSINESS , PERSONAL , OTHER',
        description: 'Category of the contact element',
      }),
    ),
    cityName: t.Optional(
      t.String({ pattern: '[a-zA-Z -]{1,35}', description: 'Full city name. Example: Dublin' }),
    ),
    countryCode: t.Optional(
      t.String({ pattern: '[a-zA-Z]{2}', description: 'ISO 3166-1 country code' }),
    ),
    lines: t.Optional(
      t.Array(t.String(), {
        description:
          'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
      }),
    ),
    postalBox: t.Optional(t.String({ description: 'E.g. BP 220' })),
    postalCode: t.Optional(t.String({ description: 'Example: 74130' })),
    state: t.Optional(
      t.String({ example: 'Florida', description: 'State, province or country name' }),
    ),
    stateCode: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9]{1,2}',
        description: 'State code (two character standard IATA state code)',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
      }),
    ),
  },
  { title: 'address', description: 'Address information' },
)

export const AircraftSchema = t.Object(
  {
    aircraftDescription: t.Optional(
      t.String({ description: 'aircraft description (ex BOEING 737 ALL SERIES PASSENGER)' }),
    ),
    aircraftType: t.Optional(t.String({ description: 'aircraft type (ex 320, 777, ...)' })),
  },
  { title: 'aircraft', description: 'description of the aircraft equipment' },
)

export const ArrivalAirSchema = t.Object(
  {
    iataCode: t.Optional(t.String({ example: 'JFK', description: 'IATA Airport code' })),
    localDateTime: t.Optional(
      t.String({
        example: '2020-01-13T17:09:00',
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
      }),
    ),
    terminal: t.Optional(t.String({ example: 'T2', description: 'Terminal name / number' })),
  },
  { title: 'arrivalAir', description: 'Departure or arrival information' },
)

export const ArrivalAirportLocationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
  },
  {
    title: 'arrivalAirportLocation',
    description: 'Description of a particular point or place in physical space',
  },
)

export const WeightSchema = t.Object(
  {
    amount: t.Optional(
      t.String({
        example: '125,5',
        description: 'Defines the weight value with the specified unit with decimal position.',
      }),
    ),
  },
  { title: 'weight', description: 'An object representing weight and unit.' },
)

export const BaggagesSchema = t.Object(
  {
    quantity: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of units' }),
    ),
    weight: t.Optional(WeightSchema),
  },
  { title: 'baggages' },
)

export const DepartureAirSchema = t.Object(
  {
    checkInEndTime: t.Optional(t.String()),
    iataCode: t.Optional(t.String({ example: 'JFK', description: 'IATA Airport code' })),
    localDateTime: t.Optional(
      t.String({
        example: '2020-01-13T17:09:00',
        description:
          'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
      }),
    ),
    terminal: t.Optional(t.String({ example: 'T2', description: 'Terminal name / number' })),
  },
  { title: 'departureAir', description: 'Departure or arrival information' },
)

export const DepartureAirportLocationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
  },
  {
    title: 'departureAirportLocation',
    description: 'Description of a particular point or place in physical space',
  },
)

export const CarrierSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Common name of the organization.' })) },
  {
    title: 'carrier',
    description: 'Includes the common name of the carrier (Operating or Marketing)',
  },
)

export const FlightDesignatorSchema = t.Object(
  {
    carrierCode: t.Optional(
      t.String({ example: '6X', description: 'Two letter IATA standard carrier code' }),
    ),
    flightNumber: t.Optional(t.String({ example: '333', description: '1-4 digit number' })),
    operationalSuffix: t.Optional(
      t.String({ example: 'A', description: 'the operational suffix' }),
    ),
  },
  { title: 'flightDesignator' },
)

export const MarketingSchema = t.Object(
  { carrier: t.Optional(CarrierSchema), flightDesignator: t.Optional(FlightDesignatorSchema) },
  { title: 'marketing' },
)

export const MealSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Code of the meal served on board' })),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 199,
        description: 'Description of the meal served on board',
      }),
    ),
  },
  { title: 'meal' },
)

export const OperatingSchema = t.Object(
  { carrier: t.Optional(CarrierSchema), flightDesignator: t.Optional(FlightDesignatorSchema) },
  { title: 'operating' },
)

export const SeatsSchema = t.Object(
  {
    cabin: t.Optional(t.String({ description: 'Cabin code associated to the seat' })),
    number: t.Optional(
      t.String({
        description:
          "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
      }),
    ),
  },
  { title: 'seats', description: '' },
)

export const AssociationRefsSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Id of related resource' })),
    type: t.Optional(t.String({ description: 'Type of related resource' })),
  },
  { title: 'associationRefs', description: '' },
)

export const AirDataSchema = t.Object(
  {
    aircraft: t.Optional(AircraftSchema),
    arrival: t.Optional(ArrivalAirSchema),
    arrivalAirportLocation: t.Optional(ArrivalAirportLocationSchema),
    baggages: t.Optional(BaggagesSchema),
    confirmationNumber: t.Optional(t.String()),
    departure: t.Optional(DepartureAirSchema),
    departureAirportLocation: t.Optional(DepartureAirportLocationSchema),
    marketing: t.Optional(MarketingSchema),
    meal: t.Optional(MealSchema),
    operating: t.Optional(OperatingSchema),
    seats: t.Optional(
      t.Array(
        t.Intersect([
          SeatsSchema,
          t.Object({ associationRefs: t.Optional(t.Array(AssociationRefsSchema)) }),
        ]),
      ),
    ),
  },
  { title: 'air', description: '' },
)

export const AirSchema = t.Object({ air: t.Optional(AirDataSchema) }, { title: 'air' })

export const ArrivalSchema = t.Object(
  {
    iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
    subtype: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
      }),
    ),
  },
  {
    title: 'arrival',
    description: '\t\nDescription of a particular point or place in physical space',
  },
)

export const AssociatedEquipmentsSchema = t.Object(
  { name: t.Optional(t.String({ pattern: '[a-zA-Z]{1-70}', description: 'Equipment name' })) },
  {
    title: 'associatedEquipments',
    description:
      'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
  },
)

export const DescriptionSchema = t.Object(
  {
    text: t.Optional(t.String({ example: 'Do you need and example ?', description: 'Free Text' })),
  },
  {
    title: 'description',
    description:
      '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
  },
)

export const CancellationSchema = t.Object(
  { description: t.Optional(DescriptionSchema) },
  { title: 'cancellation' },
)

export const PhoneSchema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['BUSINESS', 'PERSONAL', 'OTHER'], {
        description: 'Category of the contact element',
        default: undefined,
      }),
    ),
    countryCode: t.Optional(
      t.String({
        pattern: '[A-Z]{2}',
        example: 'FR',
        description: 'Country code of the country (ISO3166-1). E.g. "US" for the United States',
      }),
    ),
    number: t.Optional(
      t.String({
        pattern: '{0-9]{1,15}',
        example: '0336123123',
        description:
          'Phone number. Composed of digits only. The number of digits depends on the country.',
      }),
    ),
  },
  { title: 'phone', description: 'Phone information.' },
)

export const ContactSchema = t.Object({ phone: t.Optional(PhoneSchema) }, { title: 'contact' })

export const DriverSchema = t.Object(
  { contacts: t.Optional(t.Array(ContactSchema)) },
  { title: 'driver' },
)

export const LocationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
  },
  {
    title: 'location',
    description: 'Description of a particular point or place in physical space',
  },
)

export const DropoffSchema = t.Object(
  {
    localDateTime: t.Optional(
      t.String({ description: 'local date and time compliant with ISO8601.' }),
    ),
    location: t.Optional(LocationSchema),
  },
  { title: 'dropoff', description: 'dropoff location and time of the rented vehicle.' },
)

export const PickupSchema = t.Object(
  {
    localDateTime: t.Optional(
      t.String({ description: 'local date and time compliant with ISO8601.' }),
    ),
    location: t.Optional(LocationSchema),
  },
  { title: 'pickup', description: '\t\nPick-up location and time of the rented vehicle.' },
)

export const CarVehicleSchema = t.Object(
  {
    acrissCode: t.Optional(
      t.String({
        example: 'EDMR',
        description: 'Association of car rental industry systems standards',
      }),
    ),
    carModel: t.Optional(t.String({ example: ' Polo or similar', description: 'Car model name' })),
    doors: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of doors' })),
  },
  { title: 'carVehicle' },
)

export const CarDataSchema = t.Object(
  {
    associatedEquipments: t.Optional(t.Array(AssociatedEquipmentsSchema)),
    confirmationNumber: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9]{1-20}', description: 'Confirmation number' }),
    ),
    driver: t.Optional(DriverSchema),
    dropoff: t.Optional(DropoffSchema),
    pickup: t.Optional(PickupSchema),
    serviceProviderName: t.Optional(
      t.String({ maxLength: 70, description: 'car provider information(Car rental compay name)' }),
    ),
    vehicle: t.Optional(CarVehicleSchema),
  },
  { title: 'car', description: 'Car Product' },
)

export const CarSchema = t.Object({ car: t.Optional(CarDataSchema) }, { title: 'car' })

export const ContactHotelSchema = t.Object(
  { phone: t.Optional(t.String({ description: 'phome number' })) },
  { title: 'contactHotel' },
)

export const DepartureSchema = t.Object(
  {
    iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
    subType: t.Optional(
      t.String({
        description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
      }),
    ),
  },
  {
    title: 'departure',
    description: 'Description of a particular point or place in physical space',
  },
)

export const EmailSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Email address (e.g. john@smith.com)' })),
    category: t.Optional(
      t.UnionEnum(['BUSINESS', 'PERSONAL', 'OTHER'], {
        description: 'Category of the contact element',
        default: undefined,
      }),
    ),
  },
  { title: 'email', description: 'Email information.' },
)

export const EndSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
    localDateTime: t.Optional(
      t.String({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
  },
  { title: 'end', description: 'Description of a particular point or place in physical space' },
)

export const IssueSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
      }),
    ),
    detail: t.Optional(
      t.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: t.Optional(
      t.Object({
        example: t.Optional(
          t.String({ description: 'A sample input to guide the user when resolving this issue' }),
        ),
        parameter: t.Optional(
          t.String({
            description: 'The key of the URI path or query parameter that caused the error',
          }),
        ),
        pointer: t.Optional(
          t.String({
            description:
              'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
          }),
        ),
      }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
    ),
  },
  { title: 'errors', description: 'The Error Definition' },
)

export const Error400Schema = t.Object(
  { errors: t.Optional(t.Array(IssueSchema)) },
  { title: 'error_400' },
)

export const Error500Schema = t.Object(
  { errors: t.Optional(t.Array(IssueSchema)) },
  { title: 'error_500' },
)

export const Error501Schema = t.Object(
  { errors: t.Optional(t.Array(IssueSchema)) },
  { title: 'error_501' },
)

export const GuestsSchema = t.Object(
  {
    adults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        multipleOf: 9,
        example: '2',
        description: 'number of adult guests (1-9) per room',
      }),
    ),
    childAge: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
      }),
    ),
  },
  { title: 'guests' },
)

export const PoliciesSchema = t.Object(
  { cancellation: t.Optional(CancellationSchema) },
  { title: 'policies', description: 'Booking Rules' },
)

export const TypeEstimatedSchema = t.Object(
  {
    bedType: t.Optional(t.String({ description: 'Type of the bed' })),
    beds: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of beds in the room (1-9)' }),
    ),
    category: t.Optional(t.String({ description: 'Category code' })),
  },
  {
    title: 'typeEstimated',
    description:
      '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
  },
)

export const RoomSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        pattern: '^[A-Z0-9*]{3}$',
        description:
          'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
      }),
    ),
    typeEstimated: t.Optional(TypeEstimatedSchema),
  },
  { title: 'room' },
)

export const HotelDataSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    amenities: t.Optional(t.Array(t.String(), { description: 'amenities (list)' })),
    checkInDate: t.Optional(
      t.String({
        example: ' 2020-12-30',
        description:
          'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
      }),
    ),
    checkOutDate: t.Optional(
      t.String({
        example: '2020-12-31',
        description:
          'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
      }),
    ),
    confirmationNumber: t.Optional(
      t.String({ minLength: 1, maxLength: 20, description: 'Confirmation number' }),
    ),
    contact: t.Optional(ContactHotelSchema),
    description: t.Optional(DescriptionSchema),
    guests: t.Optional(GuestsSchema),
    name: t.Optional(t.String({ example: 'Hotel de Paris', description: 'Hotel Name' })),
    policies: t.Optional(PoliciesSchema),
    room: t.Optional(RoomSchema),
    roomQuantity: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        multipleOf: 9,
        example: '1',
        description: 'number of rooms (1-9)',
      }),
    ),
  },
  { title: 'hotel', description: '\t\nHotel product' },
)

export const HotelSchema = t.Object({ hotel: t.Optional(HotelDataSchema) }, { title: 'hotel' })

export const NameSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'First name.' })),
    lastName: t.Optional(t.String({ description: 'Last name.' })),
    middleName: t.Optional(
      t.String({ description: 'Middle name(s), for example "Lee" in "John Lee Smith".' }),
    ),
    prefix: t.Optional(t.String({ description: 'Name prefix (e.g. Doctor)' })),
    suffix: t.Optional(t.String({ description: 'Name suffix (e.g. Junior, III, etc).' })),
    title: t.Optional(
      t.String({
        description:
          'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
      }),
    ),
  },
  { title: 'name', description: 'Description of the name of a physical person' },
)

export const PriceSchema = t.Object(
  {
    base: t.Optional(t.String()),
    currency: t.Optional(
      t.String({ description: 'currency Code apply to all elements of the price' }),
    ),
    total: t.Optional(t.String({ description: 'Total = base + totalTaxes +' })),
    totalTaxes: t.Optional(t.String()),
  },
  { title: 'price', description: 'Price valuation information' },
)

export const StakeholderSchema = t.Object(
  {
    age: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '40',
        description: 'Current age of the individual.',
      }),
    ),
    dateOfBirth: t.Optional(
      t.String({ example: '1978-10-05', description: "The individual's date of birth." }),
    ),
    id: t.Optional(t.String({ example: 'ABCDEF-2019-10-05-PT-1', description: 'item identifier' })),
    name: t.Optional(NameSchema),
    nationality: t.Optional(t.String({ description: 'Nationality of the Stakeholder' })),
    passangerTypeCode: t.Optional(
      t.String({
        maxLength: 3,
        example: 'ADT',
        description:
          '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
      }),
    ),
  },
  {
    title: 'stakeholder',
    description:
      'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
  },
)

export const StartSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
    localDateTime: t.Optional(
      t.String({
        description:
          'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Eiffel Tower',
        description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
      }),
    ),
  },
  { title: 'start', description: 'Description of a particular point or place in physical space' },
)

export const VehicleSchema = t.Object(
  {
    code: t.Optional(t.String({ example: 'TGD' })),
    displayName: t.Optional(t.String({ example: 'TGV 1253' })),
    number: t.Optional(t.String({ example: '1234' })),
    vehicleType: t.Optional(
      t.String({
        example: '005',
        description:
          'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
      }),
    ),
  },
  {
    title: 'vehicle',
    description:
      'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
  },
)

export const TrainDataSchema = t.Object(
  {
    arrival: t.Optional(ArrivalSchema),
    arrivalDateTime: t.Optional(
      t.String({
        example: '2017-03-02T08:00:00Z',
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
      }),
    ),
    arrivalTrack: t.Optional(t.String({ example: '20' })),
    bookingClass: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9]{1-2}', description: 'Booking class' }),
    ),
    confirmNbr: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9]{1-20}', description: 'Confirmation number' }),
    ),
    departure: t.Optional(DepartureSchema),
    departureDateTime: t.Optional(
      t.String({
        example: '2017-03-02T08:00:00Z',
        description: 'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
      }),
    ),
    departureTrack: t.Optional(t.String({ example: 'A' })),
    duration: t.Optional(
      t.String({
        example: 'PT4H7',
        description:
          'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
      }),
    ),
    seats: t.Optional(t.Array(SeatsSchema)),
    serviceProviderName: t.Optional(t.String({ description: 'Provider name' })),
    vehicle: t.Optional(VehicleSchema),
  },
  { title: 'train', description: 'Train Product' },
)

export const TrainSchema = t.Object({ train: t.Optional(TrainDataSchema) }, { title: 'train' })

export const TravelAgencySchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    email: t.Optional(EmailSchema),
    officeName: t.Optional(t.String({ description: 'Office name of the travel agency' })),
    phone: t.Optional(PhoneSchema),
  },
  { title: 'travelAgency', description: 'details on the travel agency owning the trip' },
)

export const TripSchema = t.Object(
  {
    bookingDate: t.Optional(t.String({ description: 'itinerary booking date' })),
    bookingNumber: t.Optional(
      t.String({ description: 'Ticket No(Specially for Air and Train segment)' }),
    ),
    creationDateTime: t.Optional(
      t.String({
        description:
          'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 140, description: 'Trip description' })),
    end: t.Optional(EndSchema),
    price: t.Optional(PriceSchema),
    products: t.Optional(t.Array(t.Union([AirSchema, HotelSchema, CarSchema, TrainSchema]))),
    provider: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9]{1-35}',
        description: 'information of the booking provider',
      }),
    ),
    reference: t.Optional(
      t.String({ pattern: '[a-f0-9]{6,10}', description: 'Reference of the Trip' }),
    ),
    stakeholders: t.Optional(t.Array(StakeholderSchema)),
    start: t.Optional(StartSchema),
    title: t.Optional(t.String({ maxLength: 128, description: 'Trip label or name' })),
    travelAgency: t.Optional(TravelAgencySchema),
    type: t.Optional(t.String({ description: 'the resource name' })),
  },
  { title: 'trip' },
)

export const WarningsSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
      }),
    ),
    detail: t.Optional(
      t.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: t.Optional(
      t.Object(
        {
          example: t.Optional(
            t.String({ description: 'A sample input to guide the user when resolving this issue' }),
          ),
          parameter: t.Optional(
            t.String({
              description: 'The key of the URI path or query parameter that caused the warning',
            }),
          ),
          pointer: t.Optional(
            t.String({
              description:
                'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
            }),
          ),
        },
        { description: 'The Warning Source Definition' },
      ),
    ),
    title: t.Optional(
      t.String({
        description:
          'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
    ),
  },
  { title: 'warnings', description: 'The Warning Definition' },
)
