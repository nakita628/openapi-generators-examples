import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressLatitudeParamSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(-90),
  Schema.isLessThanOrEqualTo(90),
).annotate({
  description:
    'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
  jsonSchemaExamples: [51.503541],
})

export type AddressLatitudeParam = Schema.Schema.Type<typeof AddressLatitudeParamSchema>

export const AddressLongitudeParamSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(-90),
  Schema.isLessThanOrEqualTo(90),
).annotate({
  description:
    'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
  jsonSchemaExamples: [-0.12767],
})

export type AddressLongitudeParam = Schema.Schema.Type<typeof AddressLongitudeParamSchema>

export const PafAdministrativeCountySchema = Schema.String.annotate({
  description:
    'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
  jsonSchemaExamples: [''],
})

export type PafAdministrativeCounty = Schema.Schema.Type<typeof PafAdministrativeCountySchema>

export const PafBuildingNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description:
    'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
  jsonSchemaExamples: [''],
})

export type PafBuildingName = Schema.Schema.Type<typeof PafBuildingNameSchema>

export const PafBuildingNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 4, {
    expected: 'a string of at most 4 characters',
  }),
).annotate({
  description: 'Number to identify premise on a thoroughfare or dependant thoroughfare.',
  jsonSchemaExamples: ['10'],
})

export type PafBuildingNumber = Schema.Schema.Type<typeof PafBuildingNumberSchema>

export const PafCountrySchema = Schema.String.annotate({
  description: '  Full country names (ISO 3166)\n',
  jsonSchemaExamples: ['England'],
})

export type PafCountry = Schema.Schema.Type<typeof PafCountrySchema>

export const PafCountryIsoSchema = Schema.String.annotate({
  description: '  3 letter country code (ISO 3166-1)\n',
})

export type PafCountryIso = Schema.Schema.Type<typeof PafCountryIsoSchema>

export const PafCountryIso2Schema = Schema.String.annotate({
  description: ' 2 letter country code (ISO 3166-1)\n',
})

export type PafCountryIso2 = Schema.Schema.Type<typeof PafCountryIso2Schema>

export const PafCountySchema = Schema.String.annotate({
  description:
    'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
  jsonSchemaExamples: ['London'],
})

export type PafCounty = Schema.Schema.Type<typeof PafCountySchema>

export const PafDatasetSchema = Schema.String.annotate({
  description: 'Indicates the provenance of an address',
})

export type PafDataset = Schema.Schema.Type<typeof PafDatasetSchema>

export const PafDeliveryPointSuffixSchema = Schema.String.annotate({
  description:
    "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
  jsonSchemaExamples: ['1A'],
})

export type PafDeliveryPointSuffix = Schema.Schema.Type<typeof PafDeliveryPointSuffixSchema>

export const PafDepartmentNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 60, {
    expected: 'a string of at most 60 characters',
  }),
).annotate({
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation.',
  jsonSchemaExamples: [''],
})

export type PafDepartmentName = Schema.Schema.Type<typeof PafDepartmentNameSchema>

export const PafDependantLocalitySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
  jsonSchemaExamples: [''],
})

export type PafDependantLocality = Schema.Schema.Type<typeof PafDependantLocalitySchema>

export const PafDependantThoroughfareSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 80, {
    expected: 'a string of at most 80 characters',
  }),
).annotate({
  description:
    'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
  jsonSchemaExamples: [''],
})

export type PafDependantThoroughfare = Schema.Schema.Type<typeof PafDependantThoroughfareSchema>

export const PafDistrictSchema = Schema.String.annotate({
  description: 'The current district/unitary authority to which the postcode has been assigned.',
  jsonSchemaExamples: ['Westminster'],
})

export type PafDistrict = Schema.Schema.Type<typeof PafDistrictSchema>

export const PafDoubleDependantLocalitySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
  jsonSchemaExamples: [''],
})

export type PafDoubleDependantLocality = Schema.Schema.Type<typeof PafDoubleDependantLocalitySchema>

export const EastingsSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999999),
  ).annotate({ description: 'Metres offset east from origin', jsonSchemaExamples: [9382] }),
]).annotate({
  description:
    'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
})

export type Eastings = Schema.Schema.Type<typeof EastingsSchema>

export const IDSchema = Schema.String.annotate({
  description: 'Global unique internally generated identifier for an address',
  jsonSchemaExamples: ['paf_8387729'],
})

export type ID = Schema.Schema.Type<typeof IDSchema>

export const PafLanguageSchema = Schema.String.annotate({
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export type PafLanguage = Schema.Schema.Type<typeof PafLanguageSchema>

export const LatitudeSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.check(Schema.isGreaterThanOrEqualTo(-90), Schema.isLessThanOrEqualTo(90)).annotate({
    description: 'Represents latitude',
    jsonSchemaExamples: [52.938278],
  }),
]).annotate({
  description:
    'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
})

export type Latitude = Schema.Schema.Type<typeof LatitudeSchema>

export const PafLine1Schema = Schema.String.annotate({
  description:
    'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
  jsonSchemaExamples: ['Prime Minister &amp; First Lord of Treasury'],
})

export type PafLine1 = Schema.Schema.Type<typeof PafLine1Schema>

export const PafLine2Schema = Schema.String.annotate({
  description:
    'Second Address Line. Often contains thoroughfare and locality information. May be empty',
  jsonSchemaExamples: ['10 Downing Street'],
})

export type PafLine2 = Schema.Schema.Type<typeof PafLine2Schema>

export const PafLine3Schema = Schema.String.annotate({
  description: 'Third address line. May be empty.',
  jsonSchemaExamples: [''],
})

export type PafLine3 = Schema.Schema.Type<typeof PafLine3Schema>

export const LongitudeSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(-180),
    Schema.isLessThanOrEqualTo(180),
  ).annotate({ description: 'Represents longitude', jsonSchemaExamples: [0.002823] }),
]).annotate({
  description:
    'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
})

export type Longitude = Schema.Schema.Type<typeof LongitudeSchema>

export const NorthingsSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999999),
  ).annotate({ description: 'Metres offset north from origin', jsonSchemaExamples: [123932] }),
]).annotate({
  description:
    'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
})

export type Northings = Schema.Schema.Type<typeof NorthingsSchema>

export const PafOrganisationNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 60, {
    expected: 'a string of at most 60 characters',
  }),
).annotate({
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation',
  jsonSchemaExamples: ['Prime Minister &amp; First Lord Of The Treasury'],
})

export type PafOrganisationName = Schema.Schema.Type<typeof PafOrganisationNameSchema>

export const PafPoboxSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 6, {
    expected: 'a string of at most 6 characters',
  }),
).annotate({
  description:
    'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
  jsonSchemaExamples: ['100'],
})

export type PafPobox = Schema.Schema.Type<typeof PafPoboxSchema>

export const PafPostTownSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 30, {
    expected: 'a string of at most 30 characters',
  }),
).annotate({
  description:
    'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
  jsonSchemaExamples: ['London'],
})

export type PafPostTown = Schema.Schema.Type<typeof PafPostTownSchema>

export const PafPostalCountySchema = Schema.String.annotate({
  description:
    'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
  jsonSchemaExamples: ['London'],
})

export type PafPostalCounty = Schema.Schema.Type<typeof PafPostalCountySchema>

export const PafPostcodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 6, {
    expected: 'a string of at least 6 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 8, {
    expected: 'a string of at most 8 characters',
  }),
).annotate({
  description: 'Correctly formatted postcode. Capitalised and spaced.',
  jsonSchemaExamples: ['SW1A 2AA'],
})

export type PafPostcode = Schema.Schema.Type<typeof PafPostcodeSchema>

export const PafPostcodeInwardSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
  jsonSchemaExamples: ['2AA'],
})

export type PafPostcodeInward = Schema.Schema.Type<typeof PafPostcodeInwardSchema>

export const PafPostcodeOutwardSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 4, {
    expected: 'a string of at most 4 characters',
  }),
).annotate({
  description:
    'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
  jsonSchemaExamples: ['SW1A'],
})

export type PafPostcodeOutward = Schema.Schema.Type<typeof PafPostcodeOutwardSchema>

export const PafPostcodeTypeSchema = Schema.Literals(['S', 'L']).annotate({
  description:
    "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
})

export type PafPostcodeType = Schema.Schema.Type<typeof PafPostcodeTypeSchema>

export const PafPremiseSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 84, {
    expected: 'a string of at most 84 characters',
  }),
).annotate({
  description:
    "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
  jsonSchemaExamples: ['10'],
})

export type PafPremise = Schema.Schema.Type<typeof PafPremiseSchema>

export const PafSuOrganisationIndicatorSchema = Schema.String.annotate({
  description:
    "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
  jsonSchemaExamples: ['Y'],
})

export type PafSuOrganisationIndicator = Schema.Schema.Type<typeof PafSuOrganisationIndicatorSchema>

export const PafSubBuildingNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 30, {
    expected: 'a string of at most 30 characters',
  }),
).annotate({
  description:
    'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
  jsonSchemaExamples: ['Flat 1'],
})

export type PafSubBuildingName = Schema.Schema.Type<typeof PafSubBuildingNameSchema>

export const PafThoroughfareSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 80, {
    expected: 'a string of at most 80 characters',
  }),
).annotate({
  description:
    'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
  jsonSchemaExamples: ['Downing Street'],
})

export type PafThoroughfare = Schema.Schema.Type<typeof PafThoroughfareSchema>

export const PafTraditionalCountySchema = Schema.String.annotate({
  description:
    'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
  jsonSchemaExamples: ['Greater London'],
})

export type PafTraditionalCounty = Schema.Schema.Type<typeof PafTraditionalCountySchema>

export const PafUdprnSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
  jsonSchemaExamples: [23747771],
})

export type PafUdprn = Schema.Schema.Type<typeof PafUdprnSchema>

export const PafUmprnSchema = Schema.Union([
  Schema.String.annotate({
    description: 'If premise is not multiple occupancy, this will be an empty string',
  }),
  Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(99999999),
  ).annotate({
    description: 'If premise is multiple occupancy, this will be an integer',
    jsonSchemaExamples: [983729],
  }),
]).annotate({
  description:
    'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
})

export type PafUmprn = Schema.Schema.Type<typeof PafUmprnSchema>

export const PafUprnSchema = Schema.String.annotate({
  description:
    'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
})

export type PafUprn = Schema.Schema.Type<typeof PafUprnSchema>

export const PafWardSchema = Schema.String.annotate({
  description:
    'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
  jsonSchemaExamples: ["St. James'"],
})

export type PafWard = Schema.Schema.Type<typeof PafWardSchema>

export const PafBaseSchema = Schema.Struct({
  administrative_county: PafAdministrativeCountySchema,
  building_name: PafBuildingNameSchema,
  building_number: PafBuildingNumberSchema,
  country: PafCountrySchema,
  country_iso: PafCountryIsoSchema,
  country_iso_2: PafCountryIso2Schema,
  county: PafCountySchema,
  county_code: Schema.String.annotate({
    description: 'Short code representing the county or province. May be empty (`""`)',
    jsonSchemaExamples: [''],
  }),
  dataset: PafDatasetSchema,
  delivery_point_suffix: PafDeliveryPointSuffixSchema,
  department_name: PafDepartmentNameSchema,
  dependant_locality: PafDependantLocalitySchema,
  dependant_thoroughfare: PafDependantThoroughfareSchema,
  district: PafDistrictSchema,
  double_dependant_locality: PafDoubleDependantLocalitySchema,
  eastings: EastingsSchema,
  id: IDSchema,
  language: PafLanguageSchema,
  latitude: LatitudeSchema,
  line_1: PafLine1Schema,
  line_2: PafLine2Schema,
  line_3: PafLine3Schema,
  longitude: LongitudeSchema,
  northings: NorthingsSchema,
  organisation_name: PafOrganisationNameSchema,
  po_box: PafPoboxSchema,
  post_town: PafPostTownSchema,
  postal_county: PafPostalCountySchema,
  postcode: PafPostcodeSchema,
  postcode_inward: PafPostcodeInwardSchema,
  postcode_outward: PafPostcodeOutwardSchema,
  postcode_type: PafPostcodeTypeSchema,
  premise: PafPremiseSchema,
  su_organisation_indicator: PafSuOrganisationIndicatorSchema,
  sub_building_name: PafSubBuildingNameSchema,
  thoroughfare: PafThoroughfareSchema,
  traditional_county: PafTraditionalCountySchema,
  udprn: PafUdprnSchema,
  umprn: PafUmprnSchema,
  uprn: PafUprnSchema,
  ward: PafWardSchema,
})

export type PafBase = Schema.Schema.Type<typeof PafBaseSchema>

export const PafAddressSchema = (() => {
  const M0 = PafBaseSchema
  const M1 = Schema.Struct({
    country: Schema.optionalKey(
      Schema.Literals([
        'England',
        'Scotland',
        'Wales',
        'Northern Ireland',
        'Jersey',
        'Guernsey',
        'Isle of Man',
      ]),
    ),
    country_iso: Schema.optionalKey(Schema.Literals(['GBR', 'IMN', 'JEY', 'GGY'])),
    country_iso_2: Schema.optionalKey(Schema.Literals(['GB', 'IM', 'JE', 'GG'])),
    dataset: Schema.optionalKey(Schema.Literal('paf')),
    language: Schema.optionalKey(Schema.Literal('en')),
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
})().annotate({
  description:
    'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
})

export type PafAddress = Schema.Schema.Type<typeof PafAddressSchema>

export const MrAddressSchema = (() => {
  const M0 = PafBaseSchema
  const M1 = Schema.Struct({
    country: Schema.optionalKey(
      Schema.Literals([
        'England',
        'Scotland',
        'Wales',
        'Northern Ireland',
        'Jersey',
        'Guernsey',
        'Isle of Man',
      ]),
    ),
    country_iso: Schema.optionalKey(Schema.Literals(['GBR', 'IMN', 'JEY', 'GGY'])),
    country_iso_2: Schema.optionalKey(Schema.Literals(['GB', 'IM', 'JE', 'GG'])),
    dataset: Schema.optionalKey(Schema.Literal('mr')),
    language: Schema.optionalKey(Schema.Literal('en')),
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
})().annotate({
  description:
    'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
})

export type MrAddress = Schema.Schema.Type<typeof MrAddressSchema>

export const NybAddressSchema = (() => {
  const M0 = PafBaseSchema
  const M1 = Schema.Struct({
    country: Schema.optionalKey(
      Schema.Literals([
        'England',
        'Scotland',
        'Wales',
        'Northern Ireland',
        'Jersey',
        'Guernsey',
        'Isle of Man',
      ]),
    ),
    country_iso: Schema.optionalKey(Schema.Literals(['GBR', 'IMN', 'JEY', 'GGY'])),
    country_iso_2: Schema.optionalKey(Schema.Literals(['GB', 'IM', 'JE', 'GG'])),
    dataset: Schema.optionalKey(Schema.Literal('nyb')),
    language: Schema.optionalKey(Schema.Literal('en')),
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
})().annotate({
  description:
    'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
})

export type NybAddress = Schema.Schema.Type<typeof NybAddressSchema>

export const WelshPafAddressSchema = (() => {
  const M0 = PafBaseSchema
  const M1 = Schema.Struct({
    country: Schema.optionalKey(Schema.Literal('Wales')),
    country_iso: Schema.optionalKey(Schema.Literal('GBR')),
    country_iso_2: Schema.optionalKey(Schema.Literal('GB')),
    dataset: Schema.optionalKey(Schema.Literal('pafw')),
    language: Schema.optionalKey(Schema.Literal('cy')),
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
})().annotate({ description: 'Welsh language alternative for a PAF Address' })

export type WelshPafAddress = Schema.Schema.Type<typeof WelshPafAddressSchema>

export const PafAliasAddressSchema = (() => {
  const M0 = PafBaseSchema
  const M1 = Schema.Struct({
    country: Schema.optionalKey(
      Schema.Literals([
        'England',
        'Scotland',
        'Wales',
        'Northern Ireland',
        'Jersey',
        'Guernsey',
        'Isle of Man',
      ]),
    ),
    country_iso: Schema.optionalKey(Schema.Literals(['GBR', 'IMN', 'JEY', 'GGY'])),
    country_iso_2: Schema.optionalKey(Schema.Literals(['GB', 'IM', 'JE', 'GG'])),
    dataset: Schema.optionalKey(Schema.Literal('pafa')),
    language: Schema.optionalKey(Schema.Literal('en')),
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
})().annotate({
  description:
    'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
})

export type PafAliasAddress = Schema.Schema.Type<typeof PafAliasAddressSchema>

export const AddressResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Struct({
    hits: Schema.Array(
      Schema.Union([
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        WelshPafAddressSchema,
        PafAliasAddressSchema,
      ]),
    ).annotate({ description: 'List of matching addresses\n' }),
    limit: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({ jsonSchemaExamples: [10] }),
    page: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ jsonSchemaExamples: [0] }),
    total: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ),
  }),
})

export type AddressResponse = Schema.Schema.Type<typeof AddressResponseSchema>

export const AddressSuggestionSchema = Schema.Struct({
  id: IDSchema,
  suggestion: Schema.String.annotate({
    description: 'Address Suggestion to be displayed to the user',
    jsonSchemaExamples: ['Flat 6, 12 Roskear, Camborne, TR14'],
  }),
  urls: Schema.Struct({}),
}).annotate({ description: 'Represents an address suggestion for any address in the world' })

export type AddressSuggestion = Schema.Schema.Type<typeof AddressSuggestionSchema>

export const ContextSchema = Schema.String.annotate({
  description: 'Limits search results within a geographical boundary or country.',
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const NoContextSchema = Schema.Literal('').annotate({
  description: 'Empty string if no context is provided or key check has failed',
})

export type NoContext = Schema.Schema.Type<typeof NoContextSchema>

export const AvailableContextsSchema = Schema.Array(
  Schema.Struct({
    description: Schema.String.annotate({
      description: 'Country descriptor to show in Address Finder\n',
      jsonSchemaExamples: ['United States'],
    }),
    emoji: Schema.String.annotate({ description: 'Emoji text icon', jsonSchemaExamples: ['🇺🇸'] }),
    iso_2: Schema.String.annotate({ description: '2 letter ISO code', jsonSchemaExamples: ['US'] }),
    iso_3: Schema.String.annotate({
      description: '3 letter ISO code',
      jsonSchemaExamples: ['USA'],
    }),
    rgeo: Schema.Boolean.annotate({
      description: 'Indicates availability of reverse geolocation search\n',
      jsonSchemaExamples: [true],
    }),
  }),
).annotate({ description: 'A list of available contexts for a key' })

export type AvailableContexts = Schema.Schema.Type<typeof AvailableContextsSchema>

export const ApiKeySchema = Schema.Struct({
  available: Schema.Boolean.annotate({
    description:
      'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
    jsonSchemaExamples: [true],
  }),
  context: Schema.Union([ContextSchema, NoContextSchema]).annotate({
    description:
      'Returns current context if it is in the list of available contexts for this key.\n',
  }),
  contexts: AvailableContextsSchema,
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiKeyAutomatedTopupSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Indicates whether automated top-ups are enabled',
    jsonSchemaExamples: [true],
  }),
}).annotate({ description: 'Automated topup status' })

export type ApiKeyAutomatedTopup = Schema.Schema.Type<typeof ApiKeyAutomatedTopupSchema>

export const ApiKeyCurrentPurchaseSchema = Schema.Struct({
  consumed: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of consumed lookups off this purchase.',
    jsonSchemaExamples: [121],
  }),
  expires: Schema.String.annotate({
    description:
      '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
    jsonSchemaExamples: ['2022-01-06T11:41:27.092Z'],
  }),
  purchased: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of procured lookups from this purchase.',
    jsonSchemaExamples: [20000],
  }),
})

export type ApiKeyCurrentPurchase = Schema.Schema.Type<typeof ApiKeyCurrentPurchaseSchema>

export const ApiKeyDailyLimitSchema = Schema.Struct({
  consumed: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of lookups performed today which count towards your daily limit.',
    jsonSchemaExamples: [288],
  }),
  limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
    jsonSchemaExamples: [1000],
  }),
})

export type ApiKeyDailyLimit = Schema.Schema.Type<typeof ApiKeyDailyLimitSchema>

export const ApiKeyDatasetsSchema = Schema.Struct({
  ecad: Schema.Boolean.annotate({
    description: 'IE Address File. Eircode Address Database',
    jsonSchemaExamples: [false],
  }),
  ecaf: Schema.Boolean.annotate({
    description: 'IE Base Address File. Eircode Address File',
    jsonSchemaExamples: [false],
  }),
  herewe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Western Europe Address File',
      jsonSchemaExamples: [true],
    }),
  ),
  mr: Schema.Boolean.annotate({
    description: 'UK Multiple Residence Dataset',
    jsonSchemaExamples: [true],
  }),
  nyb: Schema.Boolean.annotate({
    description: 'UK Not Yet Built Dataset',
    jsonSchemaExamples: [false],
  }),
  paf: Schema.Boolean.annotate({
    description: 'UK Main Address File (Postcode Address File)',
    jsonSchemaExamples: [true],
  }),
  pafa: Schema.Boolean.annotate({
    description: 'UK Property Alias dataset',
    jsonSchemaExamples: [false],
  }),
  pafw: Schema.Boolean.annotate({
    description: 'UK Welsh Language Dataset',
    jsonSchemaExamples: [false],
  }),
  usps: Schema.Boolean.annotate({ description: 'US Address Dataset', jsonSchemaExamples: [true] }),
}).annotate({
  description:
    'Indicates which datasets are available and added by default to the address responses',
})

export type ApiKeyDatasets = Schema.Schema.Type<typeof ApiKeyDatasetsSchema>

export const ApiKeyIndividualLimitSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
    jsonSchemaExamples: [30],
  }),
})

export type ApiKeyIndividualLimit = Schema.Schema.Type<typeof ApiKeyIndividualLimitSchema>

export const ApiKeyNotificationsSchema = Schema.Struct({
  emails: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['person@example.com'] }),
  ).annotate({
    description:
      'A list of email addresses designated by you to receive notifications about this key.',
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Indicates whether email notifications are enabled.',
  }),
})

export type ApiKeyNotifications = Schema.Schema.Type<typeof ApiKeyNotificationsSchema>

export const ApiKeyDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_urls: Schema.Array(Schema.String).annotate({
      description: 'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
    }),
    automated_topups: ApiKeyAutomatedTopupSchema,
    current_purchases: Schema.Array(ApiKeyCurrentPurchaseSchema).annotate({
      description: 'Current balance purchases attached to key.',
    }),
    daily_limit: ApiKeyDailyLimitSchema,
    datasets: Schema.optionalKey(ApiKeyDatasetsSchema),
    individual_limit: ApiKeyIndividualLimitSchema,
    lookups_remaining: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
    ).annotate({ jsonSchemaExamples: [19889] }),
    notifications: Schema.optionalKey(ApiKeyNotificationsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['notificatinos'].every((key) => key in input)))

export type ApiKeyDetails = Schema.Schema.Type<typeof ApiKeyDetailsSchema>

export const ApiKeyDetailsResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: ApiKeyDetailsSchema,
})

export type ApiKeyDetailsResponse = Schema.Schema.Type<typeof ApiKeyDetailsResponseSchema>

export const ApiKeyParamSchema = Schema.String.annotate({
  description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
  jsonSchemaExamples: ['ak_test'],
})

export type ApiKeyParam = Schema.Schema.Type<typeof ApiKeyParamSchema>

export const ApiKeyResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: ApiKeySchema,
})

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const KeyUsageResultSchema = Schema.Struct({
  dailyCount: Schema.Array(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [132] }),
      date: Schema.String.annotate({ jsonSchemaExamples: ['2015-01-22T00:00:00.000Z'] }),
    }),
  ).annotate({
    description:
      'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
  }),
  end: Schema.String.annotate({
    description: 'End date in ISO 8601 format.',
    jsonSchemaExamples: ['2015-01-23T15:08:06.609Z'],
  }),
  start: Schema.String.annotate({
    description: 'Start date in ISO 8601 format.',
    jsonSchemaExamples: ['2015-01-22T15:08:06.609Z'],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total of paid lookups performed in specified period.',
    jsonSchemaExamples: [132],
  }),
})

export type KeyUsageResult = Schema.Schema.Type<typeof KeyUsageResultSchema>

export const ApiKeyUsageResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: KeyUsageResultSchema,
})

export type ApiKeyUsageResponse = Schema.Schema.Type<typeof ApiKeyUsageResponseSchema>

export const UkAddressSuggestionSchema = Schema.Struct({
  id: IDSchema,
  suggestion: Schema.String.annotate({
    description: 'Address suggestion for a given query.',
    jsonSchemaExamples: ['Flat 6, 12 Roskear, Camborne, TR14'],
  }),
  udprn: PafUdprnSchema,
  umprn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optionally returned field, representing the UMPRN of a Multiple Residence household',
      jsonSchemaExamples: [51103417],
    }),
  ),
  urls: Schema.Struct({
    udprn: Schema.String.annotate({
      description: 'URL to retrieve the entire details for a given address suggestion by the UDPRN',
      jsonSchemaExamples: ['/v1/udprn/50985827'],
    }),
    umprn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
        jsonSchemaExamples: ['/v1/umprn/51103417'],
      }),
    ),
  }),
}).annotate({
  description:
    "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
})

export type UkAddressSuggestion = Schema.Schema.Type<typeof UkAddressSuggestionSchema>

export const AutocompleteResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Struct({
    hits: Schema.Array(Schema.Union([AddressSuggestionSchema, UkAddressSuggestionSchema])),
  }),
})

export type AutocompleteResponse = Schema.Schema.Type<typeof AutocompleteResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
  }),
  message: Schema.String.annotate({
    description: 'Human readable error message supplied with every error response.',
  }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const BadRequestResponseSchema = (() => {
  const M0 = ErrorResponseSchema
  const M1 = Schema.Struct({
    code: Schema.Number.check(Schema.isInt32()).annotate({
      description: '`400X` type error response code',
    }),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          errorCode: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['required.openapi.validation'] }),
          ),
          message: Schema.String.annotate({
            description: 'Indicates location of error in request query or URL parameter',
            jsonSchemaExamples: ["should have required property 'type'"],
          }),
          path: Schema.String.annotate({
            description: 'Indicates location of error in request query or URL parameter',
            jsonSchemaExamples: ['.query.type'],
          }),
        }),
      ),
    ),
    message: Schema.String.annotate({ description: 'Bad request error description' }),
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
})()

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const BiasCountryIsoParamSchema = Schema.String.annotate({
  description:
    'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
  jsonSchemaExamples: ['GBR'],
})

export type BiasCountryIsoParam = Schema.Schema.Type<typeof BiasCountryIsoParamSchema>

export const BiasCountryParamSchema = Schema.String.annotate({
  description:
    'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
})

export type BiasCountryParam = Schema.Schema.Type<typeof BiasCountryParamSchema>

export const BiasIpParamSchema = Schema.Literal('true').annotate({
  description:
    'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
  jsonSchemaExamples: ['true'],
})

export type BiasIpParam = Schema.Schema.Type<typeof BiasIpParamSchema>

export const BiasLonLatParamSchema = Schema.String.annotate({
  description:
    'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
  jsonSchemaExamples: ['-2.095,57.15,100'],
})

export type BiasLonLatParam = Schema.Schema.Type<typeof BiasLonLatParamSchema>

export const BiasPostcodeAreaParamSchema = Schema.String.annotate({
  description: 'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
  jsonSchemaExamples: ['The postcode area of SW1A 2AA and N1 6RT are SW and N respectively'],
})

export type BiasPostcodeAreaParam = Schema.Schema.Type<typeof BiasPostcodeAreaParamSchema>

export const BiasPostcodeOutwardParamSchema = Schema.String.annotate({
  description: 'Bias by outward code',
})

export type BiasPostcodeOutwardParam = Schema.Schema.Type<typeof BiasPostcodeOutwardParamSchema>

export const BiasPostcodeParamSchema = Schema.String.annotate({
  description:
    'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
  jsonSchemaExamples: ['/addresses?postcode=SW1A2AA&q=10'],
})

export type BiasPostcodeParam = Schema.Schema.Type<typeof BiasPostcodeParamSchema>

export const BiasPostcodeSectorParamSchema = Schema.String.annotate({
  description: 'Bias by postcode sector, the outward code plus first numeric of the inward code.',
  jsonSchemaExamples: ['SW1A 2AA is SW1A 2'],
})

export type BiasPostcodeSectorParam = Schema.Schema.Type<typeof BiasPostcodeSectorParamSchema>

export const BiasPosttownParamSchema = Schema.String.annotate({ description: 'Bias by town.' })

export type BiasPosttownParam = Schema.Schema.Type<typeof BiasPosttownParamSchema>

export const BiasThoroughfareParamSchema = Schema.String.annotate({
  description: 'Bias by street name.',
})

export type BiasThoroughfareParam = Schema.Schema.Type<typeof BiasThoroughfareParamSchema>

export const BoxParamSchema = Schema.String.annotate({
  description:
    'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
  jsonSchemaExamples: ['2.095,57.15,-2.096,57.14'],
})

export type BoxParam = Schema.Schema.Type<typeof BoxParamSchema>

export const CarrierSchema = Schema.NullOr(
  Schema.Struct({
    country: Schema.NullOr(Schema.String).annotate({
      description: 'Country that number is associated with. In ISO 3166-1 alpha-2 format.',
      jsonSchemaExamples: ['GB'],
    }),
    name: Schema.NullOr(Schema.String).annotate({
      description: 'The full name of the carrier that number is associated with.',
      jsonSchemaExamples: ['BT Group'],
    }),
    network_code: Schema.NullOr(Schema.String).annotate({
      description:
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
      jsonSchemaExamples: ['234'],
    }),
    network_type: Schema.NullOr(
      Schema.Literals([
        'mobile',
        'landline',
        'landline_premium',
        'landline_tollfree',
        'virtual',
        'unknown',
        'pager',
      ]),
    ).annotate({ description: 'Type of network that number is associated with.' }),
  }),
)

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const GbrCleanseMatchSchema = Schema.Struct({
  confidence: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({
    description:
      'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
  }),
  count: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10),
  ).annotate({
    description:
      'The number of addresses we matched to the input. We return the closest match by default.\n',
  }),
  fit: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({
    description:
      'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
  }),
  locality_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the locality',
  }),
  match: Schema.Union([
    PafAddressSchema,
    MrAddressSchema,
    NybAddressSchema,
    PafAliasAddressSchema,
    WelshPafAddressSchema,
  ]).annotate({ description: 'Nearest matching address' }),
  organisation_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the organisation',
  }),
  post_town_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the post_town',
  }),
  postcode_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the postcode',
  }),
  premise_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the premise',
  }),
  query: Schema.String.annotate({ description: 'Originally submitted query' }),
  thoroughfare_match: Schema.Literals(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']).annotate({
    description: 'Match indicator for the street',
  }),
})

export type GbrCleanseMatch = Schema.Schema.Type<typeof GbrCleanseMatchSchema>

export const GbrCleanseNoMatchSchema = Schema.Struct({
  confidence: Schema.Literal(0).annotate({ description: '' }),
  count: Schema.Literal(0).annotate({ description: '' }),
  fit: Schema.Literal(0).annotate({ description: '' }),
  locality_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
  match: Schema.NullOr(Schema.Null).annotate({ description: 'Nearest matching address' }),
  organisation_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
  post_town_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
  postcode_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
  premise_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
  query: Schema.String.annotate({ description: 'Originally submitted query' }),
  thoroughfare_match: Schema.Literal('NO_MATCH').annotate({ description: '' }),
})

export type GbrCleanseNoMatch = Schema.Schema.Type<typeof GbrCleanseNoMatchSchema>

export const CleanseResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([GbrCleanseMatchSchema, GbrCleanseNoMatchSchema]),
})

export type CleanseResponse = Schema.Schema.Type<typeof CleanseResponseSchema>

export const ConfigSchema = Schema.Struct({
  createdAt: Schema.String.annotate({
    description: 'Timestamp for when the config was updated',
    jsonSchemaExamples: ['2016-01-21T17:14:49.971Z'],
  }),
  name: Schema.String.annotate({
    description: 'A unique name to identify the configuration payload',
    jsonSchemaExamples: ['woocommerce'],
  }),
  payload: Schema.String.annotate({
    description: 'A serialised payload of up to `4096` characters',
    jsonSchemaExamples: ['{\n  "removeOrganisation": false\n}\n'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'Timestamp for when the config was created',
    jsonSchemaExamples: ['2016-01-21T17:14:49.971Z'],
  }),
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ConfigNewParamSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'A unique name to identify the configuration payload',
    jsonSchemaExamples: ['woocommerce'],
  }),
  payload: Schema.String.annotate({
    description: 'A serialised payload of up to `4096` characters',
    jsonSchemaExamples: ['{\n  "removeOrganisation": false\n}\n'],
  }),
}).annotate({ description: 'Required configuration object parameters' })

export type ConfigNewParam = Schema.Schema.Type<typeof ConfigNewParamSchema>

export const ConfigParamSchema = Schema.String.annotate({
  description: 'User provided configuration object name',
  jsonSchemaExamples: ['idpc-be'],
})

export type ConfigParam = Schema.Schema.Type<typeof ConfigParamSchema>

export const ConfigResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: ConfigSchema,
})

export type ConfigResponse = Schema.Schema.Type<typeof ConfigResponseSchema>

export const ConfigUpdateParamSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A serialised payload of up to `4096` characters',
      jsonSchemaExamples: ['{\n  "removeOrganisation": false\n}\n'],
    }),
  ),
}).annotate({ description: 'Config object update parameters' })

export type ConfigUpdateParam = Schema.Schema.Type<typeof ConfigUpdateParamSchema>

export const ConfigsResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Struct({ configs: Schema.Array(ConfigSchema) }).annotate({
    description: 'List of configurations',
  }),
})

export type ConfigsResponse = Schema.Schema.Type<typeof ConfigsResponseSchema>

export const CountrySchema = Schema.Literals([
  'United States',
  'Guam',
  'Puerto Rico',
  'England',
  'Scotland',
  'Wales',
  'Northern Ireland',
  'Jersey',
  'Guernsey',
  'Isle of Man',
  'Ireland',
]).annotate({ description: '  Full country names (ISO 3166)\n', jsonSchemaExamples: ['England'] })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountryISOSchema = Schema.Literals([
  'GBR',
  'IMN',
  'JEY',
  'GGY',
  'USA',
  'PRI',
  'GUM',
  'IRL',
]).annotate({ description: '  3 letter country code (ISO 3166-1)\n' })

export type CountryISO = Schema.Schema.Type<typeof CountryISOSchema>

export const CountryISO2Schema = Schema.Literals([
  'GB',
  'IM',
  'JE',
  'GG',
  'US',
  'PR',
  'GU',
  'IE',
]).annotate({ description: ' 2 letter country code (ISO 3166-1)\n' })

export type CountryISO2 = Schema.Schema.Type<typeof CountryISO2Schema>

export const CountryIsoParamSchema = Schema.String.annotate({
  description:
    'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
  jsonSchemaExamples: ['GBR'],
})

export type CountryIsoParam = Schema.Schema.Type<typeof CountryIsoParamSchema>

export const CountryParamSchema = Schema.String.annotate({
  description:
    'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
  jsonSchemaExamples: ['England'],
})

export type CountryParam = Schema.Schema.Type<typeof CountryParamSchema>

export const DatasetSchema = Schema.Literals([
  'paf',
  'pafw',
  'pafa',
  'mr',
  'nyb',
  'usps',
  'ecaf',
  'ecad',
]).annotate({
  description:
    'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const EircBaseSchema = Schema.Struct({
  address_reference: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).annotate({
    description:
      'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
  }),
  building_group: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description:
      'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
    jsonSchemaExamples: ['Marrian Terrace'],
  }),
  building_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description:
      'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
    jsonSchemaExamples: ['Rose Cottage'],
  }),
  building_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
    jsonSchemaExamples: [22],
  }),
  country: Schema.Literal('Ireland').annotate({ description: '  Full country names (ISO 3166)\n' }),
  country_iso: Schema.Literal('IRL').annotate({
    description: '  3 letter country code (ISO 3166-1)\n',
  }),
  country_iso_2: Schema.Literal('IE').annotate({
    description: ' 2 letter country code (ISO 3166-1)\n',
  }),
  dataset: Schema.String.annotate({ description: 'Source of address' }),
  department: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description:
      'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
    jsonSchemaExamples: ['Accounts Department'],
  }),
  eircode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description:
      'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
    jsonSchemaExamples: ['A65 R2AF'],
  }),
  id: IDSchema,
  language: Schema.Literals(['en', 'ga']).annotate({
    description: 'Language represented by 2 letter ISO Code (639-1)\n',
  }),
  latitude: LatitudeSchema,
  line_1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 1' }),
  line_2: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 2' }),
  line_3: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 3' }),
  line_4: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 4' }),
  line_5: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 5' }),
  line_6: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 6' }),
  line_7: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 7' }),
  line_8: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 8' }),
  line_9: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Address Line 9' }),
  longitude: LongitudeSchema,
  organisation: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ description: 'Organisation name', jsonSchemaExamples: ['Oak Tree Limited'] }),
  post_county: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({
    description:
      'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
    jsonSchemaExamples: ['Cork'],
  }),
  primary_locality: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
    jsonSchemaExamples: ['Cookstown Industrial Estate'],
  }),
  primary_thoroughfare: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
    jsonSchemaExamples: ['Griffith Road'],
  }),
  secondary_locality: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
    jsonSchemaExamples: ['Manorhamilton'],
  }),
  secondary_thoroughfare: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
    jsonSchemaExamples: ['Navan Road'],
  }),
  sub_building_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description: 'The sub-building refers to an apartment, flat or unit within a building.',
    jsonSchemaExamples: ['Flat 1'],
  }),
  tertiary_locality: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
    jsonSchemaExamples: ['Dublin 14'],
  }),
})

export type EircBase = Schema.Schema.Type<typeof EircBaseSchema>

export const EcadAddressSchema = (() => {
  const M0 = EircBaseSchema
  const M1 = Schema.Struct({
    address_point_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Address Point ID', jsonSchemaExamples: ['10098783'] }),
    ),
    address_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
      }),
    ),
    building_address_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
      }),
    ),
    building_group_address_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
      }),
    ),
    building_group_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Building Group ID',
        jsonSchemaExamples: ['10098783'],
      }),
    ),
    building_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Building ID', jsonSchemaExamples: ['10098783'] }),
    ),
    building_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description: 'Describes the type of building, e.g. detached, semi-detached, bungalow.',
      }),
    ),
    building_use: Schema.optionalKey(
      Schema.Literals(['R', 'C', 'B', 'U']).annotate({
        description:
          'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
      }),
    ),
    dataset: Schema.optionalKey(Schema.Literal('ecad')),
    ded_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
      }),
    ),
    ecad_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Unique 10 digit ECAD ID', jsonSchemaExamples: ['17000000'] }),
    ),
    gaeltacht: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
      }),
    ),
    gaeltacht_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
      }),
    ),
    holiday_home: Schema.optionalKey(
      Schema.Literals(['N', 'Y', '']).annotate({
        description: 'A Yes/No field, indicating whether or not the building is a holiday home.',
      }),
    ),
    local_authority: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Name of local authority' }),
    ),
    nace_category: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'Name of the NACE Category' }),
    ),
    nace_code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'The NACE Code for the Category.' }),
    ),
    nua: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
      }),
    ),
    org_vacant: Schema.optionalKey(
      Schema.Literals(['Y', 'N', '']).annotate({
        description: 'A Yes/No field, indicating whether the organisation is vacant.',
      }),
    ),
    organisation_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Organisation ID', jsonSchemaExamples: ['10098783'] }),
    ),
    post_county_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Post County ID', jsonSchemaExamples: ['10098783'] }),
    ),
    post_town: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
      }),
    ),
    post_town_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Post Town ID', jsonSchemaExamples: ['10098783'] }),
    ),
    postaim_presort_152: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'An Post sorting information.' }),
    ),
    postaim_presort_61: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'An Post sorting information.' }),
    ),
    primary_locality_address_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
      }),
    ),
    primary_locality_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Primary Locality ID', jsonSchemaExamples: ['10098783'] }),
    ),
    primary_thoroughfare_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({ description: 'Primary Thoroughfare ID', jsonSchemaExamples: ['10098783'] }),
    ),
    publicity_post_zone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({ description: 'An Post publicity post zone information.' }),
    ),
    secondary_locality_address_type: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
      }),
    ),
    secondary_locality_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Secondary Locality ID',
        jsonSchemaExamples: ['10098783'],
      }),
    ),
    secondary_thoroughfare_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Secondary Thoroughfare ID',
        jsonSchemaExamples: ['10098783'],
      }),
    ),
    small_area_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
      }),
    ),
    townland_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
      ).annotate({
        description:
          'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
      }),
    ),
    under_construction: Schema.optionalKey(
      Schema.Literals(['N', 'Y', '']).annotate({
        description:
          'A Yes/No field, indicating whether or not the building is under construction.',
      }),
    ),
    vacant: Schema.optionalKey(
      Schema.Literals(['Y', 'N', '']).annotate({
        description: 'A Yes/No field, indicating whether the building is vacant.',
      }),
    ),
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
})().annotate({ description: 'The ECAD contains additional data for each ECAF address.' })

export type EcadAddress = Schema.Schema.Type<typeof EcadAddressSchema>

export const EcafAddressSchema = (() => {
  const M0 = EircBaseSchema
  const M1 = Schema.Struct({
    dataset: Schema.optionalKey(Schema.Literal('ecaf')),
    ecaf_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
      }),
    ),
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
})().annotate({
  description:
    'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
})

export type EcafAddress = Schema.Schema.Type<typeof EcafAddressSchema>

export const EmailSchema = Schema.Struct({
  catchall: Schema.Boolean.annotate({
    description: 'Returns `true` if this domain accepts all emails regardless of username',
  }),
  deliverable: Schema.Boolean.annotate({
    description: 'Returns `true` if the email can be delivered',
  }),
  disposable: Schema.Boolean.annotate({
    description: 'Returns `true` if email comes from a disposable email service like temp-mail',
  }),
  free: Schema.Boolean.annotate({
    description:
      'Returns `true` if the email originates from a free service like Outlook or Gmail.',
  }),
  result: Schema.Literals(['deliverable', 'not_deliverable']),
  role: Schema.Boolean.annotate({
    description:
      'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
  }),
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const UnknownEmailSchema = Schema.Struct({
  catchall: Schema.NullOr(Schema.Null).annotate({ description: 'Catch-all status is not known' }),
  deliverable: Schema.NullOr(Schema.Null).annotate({ description: 'Deliverability is not known' }),
  disposable: Schema.NullOr(Schema.Null).annotate({ description: 'Disposability is not known' }),
  free: Schema.NullOr(Schema.Null).annotate({ description: 'Free email provider is not known' }),
  result: Schema.Literal('unknown'),
  role: Schema.NullOr(Schema.Null).annotate({ description: 'Role is not known' }),
})

export type UnknownEmail = Schema.Schema.Type<typeof UnknownEmailSchema>

export const EmailResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([EmailSchema, UnknownEmailSchema]),
})

export type EmailResponse = Schema.Schema.Type<typeof EmailResponseSchema>

export const EndParamSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
  jsonSchemaExamples: [1418556477882],
})

export type EndParam = Schema.Schema.Type<typeof EndParamSchema>

export const FilterParamSchema = Schema.String.annotate({
  description:
    'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
  jsonSchemaExamples: ['line_1,line_2,line_3'],
})

export type FilterParam = Schema.Schema.Type<typeof FilterParamSchema>

export const LanguageSchema = Schema.Literals(['en', 'cy', 'ga']).annotate({
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const AddressSecondaryAbbreviationSchema = Schema.String.annotate({
  description:
    'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
})

export type AddressSecondaryAbbreviation = Schema.Schema.Type<
  typeof AddressSecondaryAbbreviationSchema
>

export const BaseAlternateCodeSchema = Schema.Literals(['A', 'B', '']).annotate({
  description:
    'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
})

export type BaseAlternateCode = Schema.Schema.Type<typeof BaseAlternateCodeSchema>

export const BuildingOrFirmNameSchema = Schema.String.annotate({
  description:
    'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
  jsonSchemaExamples: ['POSTMASTER'],
})

export type BuildingOrFirmName = Schema.Schema.Type<typeof BuildingOrFirmNameSchema>

export const CarrierRouteIdSchema = Schema.String.annotate({
  description:
    'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
  jsonSchemaExamples: ['R012'],
})

export type CarrierRouteId = Schema.Schema.Type<typeof CarrierRouteIdSchema>

export const CarrierRouteRateSortationSchema = Schema.String.annotate({
  description:
    'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
})

export type CarrierRouteRateSortation = Schema.Schema.Type<typeof CarrierRouteRateSortationSchema>

export const CitySchema = Schema.String.annotate({
  description:
    'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
  jsonSchemaExamples: ['HOLTSVILLE'],
})

export type City = Schema.Schema.Type<typeof CitySchema>

export const CityAbbreviationSchema = Schema.String.annotate({
  description:
    'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
  jsonSchemaExamples: ['W TOWNSHEND'],
})

export type CityAbbreviation = Schema.Schema.Type<typeof CityAbbreviationSchema>

export const CityStateMailingNameIndicatorSchema = Schema.String.annotate({
  description:
    'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
})

export type CityStateMailingNameIndicator = Schema.Schema.Type<
  typeof CityStateMailingNameIndicatorSchema
>

export const CityStateNameFacilityCodeSchema = Schema.Literals([
  'B',
  'C',
  'N',
  'P',
  'S',
  'U',
  'Y',
  '',
]).annotate({
  description:
    'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
})

export type CityStateNameFacilityCode = Schema.Schema.Type<typeof CityStateNameFacilityCodeSchema>

export const CongressionalDistrictNumberSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.annotate({ description: 'Congressional district number', jsonSchemaExamples: [6] }),
]).annotate({
  description:
    'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
})

export type CongressionalDistrictNumber = Schema.Schema.Type<
  typeof CongressionalDistrictNumberSchema
>

export const UspsCountrySchema = Schema.Literals(['United States', 'Guam', 'Puerto Rico']).annotate(
  { description: '  Full country names (ISO 3166)\n' },
)

export type UspsCountry = Schema.Schema.Type<typeof UspsCountrySchema>

export const UspsCountryIsoSchema = Schema.Literals(['USA', 'PRI', 'GUM']).annotate({
  description: '  3 letter country code (ISO 3166-1)\n',
})

export type UspsCountryIso = Schema.Schema.Type<typeof UspsCountryIsoSchema>

export const UspsCountryIso2Schema = Schema.Literals(['US', 'PR', 'GU']).annotate({
  description: ' 2 letter country code (ISO 3166-1)\n',
})

export type UspsCountryIso2 = Schema.Schema.Type<typeof UspsCountryIso2Schema>

export const CountySchema = Schema.String.annotate({
  description:
    'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
  jsonSchemaExamples: ['Suffolk'],
})

export type County = Schema.Schema.Type<typeof CountySchema>

export const CountyNumberSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.annotate({ description: 'FIPS code', jsonSchemaExamples: [53] }),
]).annotate({
  description:
    'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
})

export type CountyNumber = Schema.Schema.Type<typeof CountyNumberSchema>

export const UspsDatasetSchema = Schema.Literal('usps').annotate({
  description: 'Identifies the address as sourced from USPS',
})

export type UspsDataset = Schema.Schema.Type<typeof UspsDatasetSchema>

export const FinanceNumberSchema = Schema.Union([
  Schema.String.annotate({ description: 'Empty string `""` if not available' }),
  Schema.Number.annotate({ description: 'Finance Number', jsonSchemaExamples: [351560] }),
]).annotate({
  description:
    'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
})

export type FinanceNumber = Schema.Schema.Type<typeof FinanceNumberSchema>

export const GovernmentBuildingIndicatorSchema = Schema.Literals([
  '',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
]).annotate({
  description:
    'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
})

export type GovernmentBuildingIndicator = Schema.Schema.Type<
  typeof GovernmentBuildingIndicatorSchema
>

export const LacsStatusIndicatorSchema = Schema.Literals(['', 'L']).annotate({
  description:
    'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
})

export type LacsStatusIndicator = Schema.Schema.Type<typeof LacsStatusIndicatorSchema>

export const UspsLanguageSchema = Schema.Literal('en').annotate({
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export type UspsLanguage = Schema.Schema.Type<typeof UspsLanguageSchema>

export const LastLineSchema = Schema.String.annotate({
  description: 'Last line of the address comprising of city, state, zip code and zip+4',
  jsonSchemaExamples: ['Greenwich CT 06830-1234'],
})

export type LastLine = Schema.Schema.Type<typeof LastLineSchema>

export const Line1Schema = Schema.String.annotate({
  description: 'The primary delivery line (usually the street address) of the address.',
  jsonSchemaExamples: ['12 Armstrong Ct Apt 12'],
})

export type Line1 = Schema.Schema.Type<typeof Line1Schema>

export const Line2Schema = Schema.String.annotate({
  description:
    'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
  jsonSchemaExamples: ['9450 Pinecroft Dr'],
})

export type Line2 = Schema.Schema.Type<typeof Line2Schema>

export const MunicipalityCityStateKeySchema = Schema.String.annotate({
  description: 'Municipality City State Key. Currently blank.',
})

export type MunicipalityCityStateKey = Schema.Schema.Type<typeof MunicipalityCityStateKeySchema>

export const Plus4CodeSchema = Schema.String.annotate({
  description: '4 digit ZIP add-on code.',
  jsonSchemaExamples: ['1234'],
})

export type Plus4Code = Schema.Schema.Type<typeof Plus4CodeSchema>

export const PreferredCitySchema = Schema.String.annotate({
  description:
    'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
  jsonSchemaExamples: ['AGUADA'],
})

export type PreferredCity = Schema.Schema.Type<typeof PreferredCitySchema>

export const PreferredLastLineCityStateKeySchema = Schema.String.annotate({
  description:
    'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
  jsonSchemaExamples: ['V13916'],
})

export type PreferredLastLineCityStateKey = Schema.Schema.Type<
  typeof PreferredLastLineCityStateKeySchema
>

export const PrimaryNumberSchema = Schema.String.annotate({
  description:
    'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
  jsonSchemaExamples: ['A298'],
})

export type PrimaryNumber = Schema.Schema.Type<typeof PrimaryNumberSchema>

export const RecordTypeCodeSchema = Schema.Literals([
  'G',
  'H',
  'F',
  'S',
  'P',
  'R',
  'M',
  '',
]).annotate({
  description:
    'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
})

export type RecordTypeCode = Schema.Schema.Type<typeof RecordTypeCodeSchema>

export const SecondaryNumberSchema = Schema.String.annotate({
  description: 'Number of the sub unit, apartment, suite etc',
  jsonSchemaExamples: ['123A'],
})

export type SecondaryNumber = Schema.Schema.Type<typeof SecondaryNumberSchema>

export const StateSchema = Schema.String.annotate({
  description: 'Full name of a state, U.S. territory, or armed forces ZIP Code designation.',
  jsonSchemaExamples: ['New York'],
})

export type State = Schema.Schema.Type<typeof StateSchema>

export const StateAbbreviationSchema = Schema.String.annotate({
  description:
    'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
  jsonSchemaExamples: ['NY'],
})

export type StateAbbreviation = Schema.Schema.Type<typeof StateAbbreviationSchema>

export const StreetNameSchema = Schema.String.annotate({
  description:
    'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
  jsonSchemaExamples: ['GOSHEN'],
})

export type StreetName = Schema.Schema.Type<typeof StreetNameSchema>

export const StreetPostDirectionalAbbreviationSchema = Schema.String.annotate({
  description: 'A geographic direction that follows the street name.',
})

export type StreetPostDirectionalAbbreviation = Schema.Schema.Type<
  typeof StreetPostDirectionalAbbreviationSchema
>

export const StreetPreDirectionalAbbreviationSchema = Schema.String.annotate({
  description: 'A geographic direction that precedes the street name.',
})

export type StreetPreDirectionalAbbreviation = Schema.Schema.Type<
  typeof StreetPreDirectionalAbbreviationSchema
>

export const StreetSuffixAbbreviationSchema = Schema.String.annotate({
  description:
    'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
  jsonSchemaExamples: ['ST'],
})

export type StreetSuffixAbbreviation = Schema.Schema.Type<typeof StreetSuffixAbbreviationSchema>

export const UpdateKeyNumberSchema = Schema.String.annotate({
  description:
    'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
  jsonSchemaExamples: ['00000001'],
})

export type UpdateKeyNumber = Schema.Schema.Type<typeof UpdateKeyNumberSchema>

export const UrbanizationCityStateKeySchema = Schema.String.annotate({
  description:
    'An index to the City State file that provides the urbanization name for this delivery range.',
  jsonSchemaExamples: ['V18475'],
})

export type UrbanizationCityStateKey = Schema.Schema.Type<typeof UrbanizationCityStateKeySchema>

export const ZipClassificationCodeSchema = Schema.Literals(['', 'M', 'P', 'U']).annotate({
  description:
    'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
})

export type ZipClassificationCode = Schema.Schema.Type<typeof ZipClassificationCodeSchema>

export const ZipCodeSchema = Schema.String.annotate({
  description:
    'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
  jsonSchemaExamples: ['1234'],
})

export type ZipCode = Schema.Schema.Type<typeof ZipCodeSchema>

export const ZipPlus4CodeSchema = Schema.String.annotate({
  description:
    'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
  jsonSchemaExamples: ['12345-6789'],
})

export type ZipPlus4Code = Schema.Schema.Type<typeof ZipPlus4CodeSchema>

export const UspsAddressSchema = Schema.Struct({
  address_secondary_abbreviation: AddressSecondaryAbbreviationSchema,
  base_alternate_code: BaseAlternateCodeSchema,
  building_or_firm_name: BuildingOrFirmNameSchema,
  carrier_route_id: CarrierRouteIdSchema,
  carrier_route_rate_sortation: CarrierRouteRateSortationSchema,
  city: CitySchema,
  city_abbreviation: CityAbbreviationSchema,
  city_state_mailing_name_indicator: CityStateMailingNameIndicatorSchema,
  city_state_name_facility_code: CityStateNameFacilityCodeSchema,
  congressional_district_number: CongressionalDistrictNumberSchema,
  country: UspsCountrySchema,
  country_iso: UspsCountryIsoSchema,
  country_iso_2: UspsCountryIso2Schema,
  county: CountySchema,
  county_number: CountyNumberSchema,
  dataset: UspsDatasetSchema,
  finance_number: FinanceNumberSchema,
  government_building_indicator: GovernmentBuildingIndicatorSchema,
  id: IDSchema,
  lacs_status_indicator: LacsStatusIndicatorSchema,
  language: UspsLanguageSchema,
  last_line: LastLineSchema,
  line_1: Line1Schema,
  line_2: Line2Schema,
  municipality_city_state_key: MunicipalityCityStateKeySchema,
  plus_4_code: Plus4CodeSchema,
  preferred_city: PreferredCitySchema,
  preferred_last_line_city_state_key: PreferredLastLineCityStateKeySchema,
  primary_number: PrimaryNumberSchema,
  record_type_code: RecordTypeCodeSchema,
  secondary_number: SecondaryNumberSchema,
  state: StateSchema,
  state_abbreviation: StateAbbreviationSchema,
  street_name: StreetNameSchema,
  street_post_directional_abbreviation: StreetPostDirectionalAbbreviationSchema,
  street_pre_directional_abbreviation: StreetPreDirectionalAbbreviationSchema,
  street_suffix_abbreviation: StreetSuffixAbbreviationSchema,
  update_key_number: UpdateKeyNumberSchema,
  urbanization_city_state_key: UrbanizationCityStateKeySchema,
  zip_classification_code: ZipClassificationCodeSchema,
  zip_code: ZipCodeSchema,
  zip_plus_4_code: ZipPlus4CodeSchema,
}).annotate({ description: 'Standard USA Address' })

export type UspsAddress = Schema.Schema.Type<typeof UspsAddressSchema>

export const GbrGlobalAddressSchema = Schema.Struct({
  administrative_county: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  building_name: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  building_number: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  country: CountrySchema,
  country_iso: CountryISOSchema,
  country_iso_2: CountryISO2Schema,
  county: Schema.String.annotate({
    description: 'State or county name',
    jsonSchemaExamples: ['Georgia'],
  }),
  county_code: Schema.String.annotate({
    description: 'Code abbreviation for state or county used in some countries.',
    jsonSchemaExamples: ['GA'],
  }),
  dataset: DatasetSchema,
  delivery_point_suffix: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  department_name: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  dependant_locality: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  dependant_thoroughfare: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  district: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  double_dependant_locality: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  eastings: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  id: IDSchema,
  language: LanguageSchema,
  latitude: LatitudeSchema,
  line_1: Schema.String.annotate({
    description: 'First line of the address. Typically the building number and street name',
    jsonSchemaExamples: ['10 Georgia Ave'],
  }),
  line_2: Schema.String.annotate({
    description: 'Second line of the address. Can be blank',
    jsonSchemaExamples: [''],
  }),
  line_3: Schema.String.annotate({
    description: 'Third line of the address. Can also be blank',
    jsonSchemaExamples: [''],
  }),
  longitude: LongitudeSchema,
  native: Schema.Union([EcadAddressSchema, EcafAddressSchema, UspsAddressSchema]).annotate({
    description: 'The native representation of a non-UK address',
  }),
  northings: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  organisation_name: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  po_box: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  post_town: Schema.String.annotate({
    description: 'The city, town or other primary locality\n',
    jsonSchemaExamples: ['Commerce'],
  }),
  postal_county: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  postcode: Schema.String.annotate({
    description: 'Represents the postal or zip code',
    jsonSchemaExamples: ['30529-2320'],
  }),
  postcode_inward: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  postcode_outward: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  postcode_type: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  premise: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  su_organisation_indicator: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  sub_building_name: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  thoroughfare: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
  traditional_county: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses',
  }),
  udprn: Schema.String.annotate({
    description: 'Not available for non-UK addresses. See `id` for address identifier',
  }),
  umprn: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses. See `id` for address identifier',
  }),
  uprn: Schema.Literal('').annotate({
    description: 'Not available for non-UK addresses. See `id` for address identifier',
  }),
  ward: Schema.Literal('').annotate({ description: 'Not available for non-UK addresses' }),
}).annotate({ description: 'Global (non-UK) address in the UK address format' })

export type GbrGlobalAddress = Schema.Schema.Type<typeof GbrGlobalAddressSchema>

export const GbrResolveAddressResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([
    PafAddressSchema,
    MrAddressSchema,
    WelshPafAddressSchema,
    PafAliasAddressSchema,
    NybAddressSchema,
    GbrGlobalAddressSchema,
  ]),
})

export type GbrResolveAddressResponse = Schema.Schema.Type<typeof GbrResolveAddressResponseSchema>

export const GeonamesPlaceSchema = Schema.Struct({
  admin1_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Fipscode (subject to change to iso code)',
      jsonSchemaExamples: ['ENG'],
    }),
  ),
  admin1_geonameid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'GeoName ID for first administrative area',
      jsonSchemaExamples: [5353],
    }),
  ),
  admin1_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of first administrative area',
      jsonSchemaExamples: ['England'],
    }),
  ),
  admin2_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Code for the second administrative division',
      jsonSchemaExamples: ['06'],
    }),
  ),
  admin2_geonameid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'GeoName ID for second administrative area',
      jsonSchemaExamples: [5353],
    }),
  ),
  admin2_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of second administrative area',
      jsonSchemaExamples: ['England'],
    }),
  ),
  admin3_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Code for third level administrative division',
      jsonSchemaExamples: ['08'],
    }),
  ),
  admin4_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Code for fourth level administrative division',
      jsonSchemaExamples: ['07'],
    }),
  ),
  alternatenames: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({ description: 'Alternate name for place', jsonSchemaExamples: ['London'] }),
      ]),
    ).annotate({ description: 'List of alternate ASCII names' }),
  ),
  asciiname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Place Name (ASCII)', jsonSchemaExamples: ['London'] }),
  ),
  cc2: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 2, {
            expected: 'a string of 2 characters',
          }),
        ).annotate({ description: 'Alternate name for place', jsonSchemaExamples: ['IE'] }),
      ]),
    ).annotate({ description: 'List of other countries codes mapping to this place' }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({ description: '2 Letter ISO country code', jsonSchemaExamples: ['GB'] }),
  ),
  dataset: Schema.optionalKey(Schema.Literal('geonames')),
  dem: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Digital elevation model',
      jsonSchemaExamples: [32],
    }),
  ),
  elevation: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Elevation in meters',
    }),
  ),
  feature_class: Schema.optionalKey(
    Schema.Literals(['A', 'H', 'L', 'P', 'R', 'S', 'T', 'U', 'V']).annotate({
      description: 'GeoNames single letter feature code',
    }),
  ),
  feature_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 7, {
        expected: 'a string of at most 7 characters',
      }),
    ).annotate({
      description: 'Full GeoNames feature code (http://www.geonames.org/export/codes.html)',
      jsonSchemaExamples: ['ADM1'],
    }),
  ),
  geonameid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Unique identifier for GeoNames place',
      jsonSchemaExamples: [5353],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique place ID',
      jsonSchemaExamples: ['geonames_5353'],
    }),
  ),
  latitude: Schema.optionalKey(LatitudeSchema),
  longitude: Schema.optionalKey(LongitudeSchema),
  modification_date: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 10, {
        expected: 'a string of 10 characters',
      }),
    ).annotate({ description: 'Datetime format', jsonSchemaExamples: ['2015-03-09'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Place name (UTF8)', jsonSchemaExamples: ['London'] }),
  ),
  population: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Population at place. Represented as string as it could be a larger than a 32bit integer',
      jsonSchemaExamples: ['7392832'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'The IANA timezone ID', jsonSchemaExamples: ['Europe/London'] }),
  ),
}).annotate({ description: 'Full GeoNames place specification' })

export type GeonamesPlace = Schema.Schema.Type<typeof GeonamesPlaceSchema>

export const InvalidPhoneNumberSchema = Schema.Struct({
  country: Schema.NullOr(Schema.Null).annotate({ description: 'Full country name' }),
  current_carrier: Schema.optionalKey(
    Schema.NullOr(Schema.Null).annotate({
      description:
        'Representation of current phone carrier information like network code, name, country, network type',
    }),
  ),
  international_format: Schema.NullOr(Schema.Null).annotate({
    description: 'Phone number formatted to international standard',
  }),
  iso_country: Schema.NullOr(Schema.Null).annotate({
    description: 'Country code in 3 letter ISO format',
  }),
  iso_country_2: Schema.NullOr(Schema.Null).annotate({
    description: 'Country code in 2 letter ISO format',
  }),
  national_format: Schema.NullOr(Schema.Null).annotate({
    description: 'Phone number formatted to local standard',
  }),
  original_carrier: Schema.optionalKey(
    Schema.NullOr(Schema.Null).annotate({
      description:
        'Representation of original phone carrier information like network code, name, country, network type',
    }),
  ),
  valid: Schema.Literal(false),
})

export type InvalidPhoneNumber = Schema.Schema.Type<typeof InvalidPhoneNumberSchema>

export const LicenseeEditableSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Licensee's first, second and third line address as well as post town concatenated by commas",
      jsonSchemaExamples: ['12 High Street, Manchester'],
    }),
  ),
  daily: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
          jsonSchemaExamples: [10000],
        }),
      ),
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Licensee individual or organisation name',
      jsonSchemaExamples: ['Qwerty Widgets Limited'],
    }),
  ),
  postcode: Schema.optionalKey(
    Schema.String.annotate({ description: "Licensee's postcode", jsonSchemaExamples: ['ID1 1QD'] }),
  ),
  whitelist: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: ['https://www.example.com'] }),
    ).annotate({
      description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
    }),
  ),
}).annotate({ description: 'Licensee object which can be defined by user' })

export type LicenseeEditable = Schema.Schema.Type<typeof LicenseeEditableSchema>

export const LicenseeSchema = (() => {
  const M0 = LicenseeEditableSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      createdAt: Schema.String.annotate({
        description: 'Timestamp for when the licensee was created',
        jsonSchemaExamples: ['2016-01-21T17:14:49.971Z'],
      }),
      daily: Schema.Struct({
        count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
          jsonSchemaExamples: [232],
        }),
        updatedAt: Schema.String.annotate({
          description: 'The timestamp when the limit was last used.',
          jsonSchemaExamples: ['2016-08-05T16:43:28.865Z'],
        }),
      }),
      id: Schema.String.annotate({
        description:
          'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
        jsonSchemaExamples: ['56a11209ebe230380bf104c3'],
      }),
      key: Schema.String.annotate({
        description:
          'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
        jsonSchemaExamples: ['sl_ijoiqsxeQgXW2gkiE0X94'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['name', 'address', 'postcode', 'whitelist'].every((key) => key in input),
    ),
  )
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
})()

export type Licensee = Schema.Schema.Type<typeof LicenseeSchema>

export const LicenseeParamSchema = Schema.String.annotate({
  description: 'Uniquely identifies a licensee\n',
  jsonSchemaExamples: ['sk_hk71kco54zGSGvF9eXXrvvnMOLLNh'],
})

export type LicenseeParam = Schema.Schema.Type<typeof LicenseeParamSchema>

export const LicenseeResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: LicenseeSchema,
})

export type LicenseeResponse = Schema.Schema.Type<typeof LicenseeResponseSchema>

export const LicenseesResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Struct({
    hasMore: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
      }),
    ),
    licensees: Schema.optionalKey(Schema.Array(LicenseeSchema)),
  }).annotate({ description: 'List of licensees' }),
})

export type LicenseesResponse = Schema.Schema.Type<typeof LicenseesResponseSchema>

export const LimitParamSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
  .annotate({
    description:
      'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
    jsonSchemaExamples: [5],
  })

export type LimitParam = Schema.Schema.Type<typeof LimitParamSchema>

export const NotFoundResponseSchema = (() => {
  const M0 = ErrorResponseSchema
  const M1 = Schema.Struct({
    code: Schema.Number.check(Schema.isInt32()).annotate({
      description: '`404X` type error response code',
    }),
    message: Schema.String.annotate({ description: 'Resource not found error description' }),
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
})()

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const PageParamSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({
    description:
      '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
    jsonSchemaExamples: [0],
  })

export type PageParam = Schema.Schema.Type<typeof PageParamSchema>

export const PhoneNumberSchema = Schema.Struct({
  country: Schema.String.annotate({
    description: 'Full country name',
    jsonSchemaExamples: ['United Kingdom'],
  }),
  current_carrier: CarrierSchema.annotate({
    description:
      'Representation of current phone carrier information like network code, name, country, network type',
  }),
  international_format: Schema.String.annotate({
    description: 'Phone number formatted to international standard',
    jsonSchemaExamples: ['442071128019'],
  }),
  iso_country: Schema.String.annotate({
    description: 'Country code in 3 letter ISO format',
    jsonSchemaExamples: ['GBR'],
  }),
  iso_country_2: Schema.String.annotate({
    description: 'Country code in 2 letter ISO format',
    jsonSchemaExamples: ['GB'],
  }),
  national_format: Schema.String.annotate({
    description: 'Phone number formatted to local standard',
    jsonSchemaExamples: ['020 7112 8019'],
  }),
  original_carrier: CarrierSchema.annotate({
    description:
      'Representation of original phone carrier information like network code, name, country, network type',
  }),
  valid: Schema.Literal(true),
})

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const PhoneNumberResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([PhoneNumberSchema, InvalidPhoneNumberSchema]),
})

export type PhoneNumberResponse = Schema.Schema.Type<typeof PhoneNumberResponseSchema>

export const PlaceCountryIsoSchema = Schema.String.annotate({
  description: '  3 letter country code (ISO 3166-1)\n',
  jsonSchemaExamples: ['GBR'],
})

export type PlaceCountryIso = Schema.Schema.Type<typeof PlaceCountryIsoSchema>

export const PlaceDescriptiveNameSchema = Schema.String.annotate({
  description: 'Longer form description of the place.\n',
  jsonSchemaExamples: ['London, United Kingdom'],
})

export type PlaceDescriptiveName = Schema.Schema.Type<typeof PlaceDescriptiveNameSchema>

export const PlaceNameSchema = Schema.String.annotate({
  description: 'Place name\n',
  jsonSchemaExamples: ['London'],
})

export type PlaceName = Schema.Schema.Type<typeof PlaceNameSchema>

export const PlaceSchema = Schema.Struct({
  country_iso: PlaceCountryIsoSchema,
  dataset: Schema.Literal('geonames').annotate({
    description: 'Indicates the provenance of a place.\n\n  - `geonames` GeoNames place',
  }),
  descriptive_name: PlaceDescriptiveNameSchema,
  id: Schema.String.annotate({
    description: 'Global unique internally generated identifier for a place',
    jsonSchemaExamples: ['geonames_5353'],
  }),
  language: LanguageSchema,
  latitude: LatitudeSchema,
  longitude: LongitudeSchema,
  name: PlaceNameSchema,
  native: Schema.optionalKey(
    Schema.Union([GeonamesPlaceSchema]).annotate({
      description: 'Native representation of a place',
    }),
  ),
}).annotate({ description: 'Represents a geographical place' })

export type Place = Schema.Schema.Type<typeof PlaceSchema>

export const PlaceIdSchema = Schema.String.annotate({
  description: 'Unique identifier for place\n',
  jsonSchemaExamples: ['geonames_5324'],
})

export type PlaceId = Schema.Schema.Type<typeof PlaceIdSchema>

export const PlaceSuggestionSchema = Schema.Struct({
  country_iso: PlaceCountryIsoSchema,
  descriptive_name: PlaceDescriptiveNameSchema,
  id: PlaceIdSchema,
  name: PlaceNameSchema,
}).annotate({ description: 'Represents a possible place given an autocomplete query.\n' })

export type PlaceSuggestion = Schema.Schema.Type<typeof PlaceSuggestionSchema>

export const PlaceResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Struct({
    hits: Schema.Array(Schema.Union([PlaceSuggestionSchema])).annotate({
      description: 'List of up to 10 matching places\n',
    }),
  }),
})

export type PlaceResponse = Schema.Schema.Type<typeof PlaceResponseSchema>

export const PostTownParamSchema = Schema.String.annotate({
  description: 'Filter by town. ',
  jsonSchemaExamples: ['London'],
})

export type PostTownParam = Schema.Schema.Type<typeof PostTownParamSchema>

export const PostcodeAreaParamSchema = Schema.String.annotate({
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
  jsonSchemaExamples: ['SW'],
})

export type PostcodeAreaParam = Schema.Schema.Type<typeof PostcodeAreaParamSchema>

export const PostcodeNotFoundResponseSchema = Schema.Struct({
  code: Schema.Literal(4040),
  message: Schema.Literal('Postcode not found'),
  suggestions: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['SN13 0SF'] })).annotate({
    description: 'A list of alternate nearest matching postcodes you can try',
  }),
})

export type PostcodeNotFoundResponse = Schema.Schema.Type<typeof PostcodeNotFoundResponseSchema>

export const PostcodeOutwardParamSchema = Schema.String.annotate({
  description: 'Filter by outward code.',
  jsonSchemaExamples: ['1AA'],
})

export type PostcodeOutwardParam = Schema.Schema.Type<typeof PostcodeOutwardParamSchema>

export const PostcodeParamSchema = Schema.String.annotate({
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
  jsonSchemaExamples: ['SW1A 2AA'],
})

export type PostcodeParam = Schema.Schema.Type<typeof PostcodeParamSchema>

export const PostcodeResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Array(
    Schema.Union([
      PafAddressSchema,
      MrAddressSchema,
      NybAddressSchema,
      PafAliasAddressSchema,
      WelshPafAddressSchema,
      GbrGlobalAddressSchema,
    ]),
  ).annotate({
    description:
      'All addresses listed at the postcode.\n\nIf Eircode is enabled, addreses for the Republic of Ireland will be returned in the English format.\n',
  }),
})

export type PostcodeResponse = Schema.Schema.Type<typeof PostcodeResponseSchema>

export const PostcodeSectorParamSchema = Schema.String.annotate({
  description:
    'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
  jsonSchemaExamples: ['SW1A 2'],
})

export type PostcodeSectorParam = Schema.Schema.Type<typeof PostcodeSectorParamSchema>

export const PostcodeTypeParamSchema = Schema.String.annotate({
  description:
    'Filter by Postcode Type. Useful for separating organisational and residential addresses',
  jsonSchemaExamples: ['L'],
})

export type PostcodeTypeParam = Schema.Schema.Type<typeof PostcodeTypeParamSchema>

export const RateLimitedResponseSchema = (() => {
  const M0 = ErrorResponseSchema
  const M1 = Schema.Struct({
    code: Schema.Number.check(Schema.isInt32()).annotate({
      description: '`429X` type error response code',
    }),
    message: Schema.String.annotate({ description: 'Request is being rate limited' }),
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
})()

export type RateLimitedResponse = Schema.Schema.Type<typeof RateLimitedResponseSchema>

export const ResolvePlaceResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([PlaceSchema]),
})

export type ResolvePlaceResponse = Schema.Schema.Type<typeof ResolvePlaceResponseSchema>

export const SmallUserParamSchema = Schema.String.annotate({
  description:
    'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
  jsonSchemaExamples: ['Y'],
})

export type SmallUserParam = Schema.Schema.Type<typeof SmallUserParamSchema>

export const StartParamSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description:
    'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
  jsonSchemaExamples: [1418556452651],
})

export type StartParam = Schema.Schema.Type<typeof StartParamSchema>

export const TagsParamSchema = Schema.String.annotate({
  description:
    'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
  jsonSchemaExamples: ['foo,bar'],
})

export type TagsParam = Schema.Schema.Type<typeof TagsParamSchema>

export const UDPRNResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([PafAddressSchema, NybAddressSchema]),
})

export type UDPRNResponse = Schema.Schema.Type<typeof UDPRNResponseSchema>

export const UMPRNResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([MrAddressSchema]),
})

export type UMPRNResponse = Schema.Schema.Type<typeof UMPRNResponseSchema>

export const UPRNParamSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
  jsonSchemaExamples: ['100023336956'],
})

export type UPRNParam = Schema.Schema.Type<typeof UPRNParamSchema>

export const UnauthorizedResponseSchema = (() => {
  const M0 = ErrorResponseSchema
  const M1 = Schema.Struct({
    code: Schema.Number.check(Schema.isInt32()).annotate({
      description: '`401X` type error response code',
    }),
    message: Schema.String.annotate({ description: 'Unauthorized request error description' }),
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
})()

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UsaGlobalAddressSchema = Schema.Struct({
  address_secondary_abbreviation: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  base_alternate_code: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  building_or_firm_name: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  carrier_route_id: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  carrier_route_rate_sortation: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  city: Schema.String.annotate({ description: 'City name' }),
  city_abbreviation: Schema.String.annotate({
    description: 'City name abbreviation (if available)',
  }),
  city_state_mailing_name_indicator: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  city_state_name_facility_code: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  congressional_district_number: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  country: CountrySchema,
  country_iso: CountryISOSchema,
  country_iso_2: CountryISO2Schema,
  county: Schema.String.annotate({ description: 'County name' }),
  county_number: Schema.Literal('').annotate({ description: 'Not available for non-US addresses' }),
  dataset: DatasetSchema,
  finance_number: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  government_building_indicator: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  id: IDSchema,
  lacs_status_indicator: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  language: LanguageSchema,
  last_line: Schema.Literal('').annotate({ description: 'Not available for non-US addresses' }),
  line_1: Schema.String.annotate({ description: 'First line of address' }),
  line_2: Schema.String.annotate({ description: 'Second line of address' }),
  municipality_city_state_key: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  native: Schema.Union([
    EcadAddressSchema,
    EcafAddressSchema,
    PafAddressSchema,
    MrAddressSchema,
    NybAddressSchema,
    PafAliasAddressSchema,
    WelshPafAddressSchema,
  ]).annotate({ description: 'The native representation of a non-US address' }),
  plus_4_code: Schema.Literal('').annotate({ description: 'Not available for non-US addresses' }),
  preferred_city: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  preferred_last_line_city_state_key: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  primary_number: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  record_type_code: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  secondary_number: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  state: Schema.String.annotate({ description: 'State or province' }),
  state_abbreviation: Schema.String.annotate({
    description: 'Code of state or province (if available)',
  }),
  street_name: Schema.Literal('').annotate({ description: 'Not available for non-US addresses' }),
  street_post_directional_abbreviation: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  street_pre_directional_abbreviation: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  street_suffix_abbreviation: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  update_key_number: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  urbanization_city_state_key: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  zip_classification_code: Schema.Literal('').annotate({
    description: 'Not available for non-US addresses',
  }),
  zip_code: Schema.String.annotate({ description: 'Partial postcode of address' }),
  zip_plus_4_code: Schema.String.annotate({ description: 'Full postal code of address' }),
}).annotate({ description: 'Global (non-US) Address in the US address format' })

export type UsaGlobalAddress = Schema.Schema.Type<typeof UsaGlobalAddressSchema>

export const UsaResolveAddressResponseSchema = Schema.Struct({
  code: Schema.Literal(2000),
  message: Schema.Literal('Success'),
  result: Schema.Union([UspsAddressSchema, UsaGlobalAddressSchema]),
})

export type UsaResolveAddressResponse = Schema.Schema.Type<typeof UsaResolveAddressResponseSchema>

export const UserTokenParamSchema = Schema.String.annotate({
  description:
    'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
  jsonSchemaExamples: ['uk_B59ScW1p1HHouf1VqclEPZUx'],
})

export type UserTokenParam = Schema.Schema.Type<typeof UserTokenParamSchema>

export const EcadSchema = EcadAddressSchema

export type Ecad = Schema.Schema.Type<typeof EcadSchema>

export const EcafSchema = EcafAddressSchema

export type Ecaf = Schema.Schema.Type<typeof EcafSchema>

export const GeonamesSchema = GeonamesPlaceSchema

export type Geonames = Schema.Schema.Type<typeof GeonamesSchema>

export const getAddressesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: ApiKeyParamSchema,
      query: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description:
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          jsonSchemaExamples: [5],
        }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
          jsonSchemaExamples: [0],
        }),
      filter: Schema.optionalKey(FilterParamSchema),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
          )
          .annotate({
            description:
              'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
            jsonSchemaExamples: [-0.12767],
          }),
      ),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
          )
          .annotate({
            description:
              'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
            jsonSchemaExamples: [51.503541],
          }),
      ),
      postcode_outward: Schema.optionalKey(PostcodeOutwardParamSchema),
      postcode: Schema.optionalKey(PostcodeParamSchema),
      postcode_area: Schema.optionalKey(PostcodeAreaParamSchema),
      postcode_sector: Schema.optionalKey(PostcodeSectorParamSchema),
      post_town: Schema.optionalKey(PostTownParamSchema),
      uprn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
            jsonSchemaExamples: ['100023336956'],
          }),
      ),
      country: Schema.optionalKey(CountryParamSchema),
      postcode_type: Schema.optionalKey(PostcodeTypeParamSchema),
      su_organisation_indicator: Schema.optionalKey(SmallUserParamSchema),
      box: Schema.optionalKey(BoxParamSchema),
      bias_postcode_outward: Schema.optionalKey(BiasPostcodeOutwardParamSchema),
      bias_postcode: Schema.optionalKey(BiasPostcodeParamSchema),
      bias_postcode_area: Schema.optionalKey(BiasPostcodeAreaParamSchema),
      bias_postcode_sector: Schema.optionalKey(BiasPostcodeSectorParamSchema),
      bias_post_town: Schema.optionalKey(BiasPosttownParamSchema),
      bias_thoroughfare: Schema.optionalKey(BiasThoroughfareParamSchema),
      bias_country: Schema.optionalKey(BiasCountryParamSchema),
      bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddressResponseSchema),
})

export const getAutocompleteAddressesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.optionalKey(ApiKeyParamSchema),
      query: Schema.optionalKey(Schema.String),
      context: Schema.optionalKey(ContextSchema),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description:
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          jsonSchemaExamples: [5],
        }),
      postcode_outward: Schema.optionalKey(PostcodeOutwardParamSchema),
      postcode: Schema.optionalKey(PostcodeParamSchema),
      postcode_area: Schema.optionalKey(PostcodeAreaParamSchema),
      postcode_sector: Schema.optionalKey(PostcodeSectorParamSchema),
      post_town: Schema.optionalKey(PostTownParamSchema),
      uprn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
            jsonSchemaExamples: ['100023336956'],
          }),
      ),
      country: Schema.optionalKey(CountryParamSchema),
      postcode_type: Schema.optionalKey(PostcodeTypeParamSchema),
      su_organisation_indicator: Schema.optionalKey(SmallUserParamSchema),
      box: Schema.optionalKey(BoxParamSchema),
      bias_postcode_outward: Schema.optionalKey(BiasPostcodeOutwardParamSchema),
      bias_postcode: Schema.optionalKey(BiasPostcodeParamSchema),
      bias_postcode_area: Schema.optionalKey(BiasPostcodeAreaParamSchema),
      bias_postcode_sector: Schema.optionalKey(BiasPostcodeSectorParamSchema),
      bias_post_town: Schema.optionalKey(BiasPosttownParamSchema),
      bias_thoroughfare: Schema.optionalKey(BiasThoroughfareParamSchema),
      bias_country: Schema.optionalKey(BiasCountryParamSchema),
      bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
      bias_ip: Schema.optionalKey(BiasIpParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutocompleteResponseSchema),
})

export const getAutocompleteAddressesAddressGbrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(GbrResolveAddressResponseSchema),
})

export const getAutocompleteAddressesAddressUsaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(UsaResolveAddressResponseSchema),
})

export const postCleanseAddressesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({
        description: 'Freeform address input to cleanse\n',
        jsonSchemaExamples: ['10 Downing Street, London, SW2A 2BN'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CleanseResponseSchema),
})

export const getEmailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EmailResponseSchema),
})

export const getKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  response: Schema.toStandardSchemaV1(ApiKeyResponseSchema),
})

export const getKeysKeyConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ConfigsResponseSchema),
})

export const postKeysKeyConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ConfigNewParamSchema),
  response: Schema.toStandardSchemaV1(ConfigResponseSchema),
})

export const getKeysKeyConfigsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  ),
  response: Schema.toStandardSchemaV1(ConfigResponseSchema),
})

export const postKeysKeyConfigsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ConfigUpdateParamSchema),
  response: Schema.toStandardSchemaV1(ConfigResponseSchema),
})

export const deleteKeysKeyConfigsConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literal(2000),
      message: Schema.Literal('Success'),
      result: Schema.Struct({
        deleted: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [1],
        }),
      }),
    }),
  ),
})

export const getKeysKeyDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyDetailsResponseSchema),
})

export const getKeysKeyLicenseesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      user_token: Schema.optionalKey(UserTokenParamSchema),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description:
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          jsonSchemaExamples: [5],
        }),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LicenseesResponseSchema),
})

export const postKeysKeyLicenseesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  json: Schema.toStandardSchemaV1(LicenseeEditableSchema),
  response: Schema.toStandardSchemaV1(LicenseeResponseSchema),
})

export const getKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(LicenseeResponseSchema),
})

export const putKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  json: Schema.toStandardSchemaV1(LicenseeEditableSchema),
  response: Schema.toStandardSchemaV1(LicenseeResponseSchema),
})

export const deleteKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literal(2000),
      message: Schema.Literal('Success'),
      result: Schema.Struct({
        deleted: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [1],
        }),
      }),
    }),
  ),
})

export const getKeysKeyLookupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            jsonSchemaExamples: [1418556452651],
          }),
      ),
      end: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            jsonSchemaExamples: [1418556477882],
          }),
      ),
      licensee: Schema.optionalKey(LicenseeParamSchema),
    }),
  ),
})

export const getKeysKeyUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            jsonSchemaExamples: [1418556452651],
          }),
      ),
      end: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            jsonSchemaExamples: [1418556477882],
          }),
      ),
      tags: Schema.optionalKey(TagsParamSchema),
      licensee: Schema.optionalKey(LicenseeParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyUsageResponseSchema),
})

export const getPhoneNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PhoneNumberResponseSchema),
})

export const getPlacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: ApiKeyParamSchema,
      query: Schema.optionalKey(Schema.String),
      country_iso: Schema.optionalKey(CountryIsoParamSchema),
      bias_country_iso: Schema.optionalKey(BiasCountryIsoParamSchema),
      bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
      bias_ip: Schema.optionalKey(BiasIpParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaceResponseSchema),
})

export const getPlacesPlaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ place: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ResolvePlaceResponseSchema),
})

export const getPostcodesPostcodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postcode: PafPostcodeSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.optionalKey(ApiKeyParamSchema),
      filter: Schema.optionalKey(FilterParamSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
          jsonSchemaExamples: [0],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostcodeResponseSchema),
})

export const getUdprnUdprnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ udprn: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.optionalKey(ApiKeyParamSchema),
      filter: Schema.optionalKey(FilterParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UDPRNResponseSchema),
})

export const getUmprnUmprnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ umprn: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.optionalKey(ApiKeyParamSchema),
      filter: Schema.optionalKey(FilterParamSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(UMPRNResponseSchema),
})
