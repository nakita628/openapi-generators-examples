import { Type, type Static } from 'typebox'

export const AddressLatitudeParamSchema = Type.Number({
  ref: 'AddressLatitudeParam',
  minimum: -90,
  maximum: 90,
  description:
    'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
  examples: [51.503541],
})

export type AddressLatitudeParam = Static<typeof AddressLatitudeParamSchema>

export const AddressLongitudeParamSchema = Type.Number({
  ref: 'AddressLongitudeParam',
  minimum: -90,
  maximum: 90,
  description:
    'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
  examples: [-0.12767],
})

export type AddressLongitudeParam = Static<typeof AddressLongitudeParamSchema>

export const PafAdministrativeCountySchema = Type.String({
  ref: 'paf_administrative_county',
  description:
    'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
  examples: [''],
})

export type PafAdministrativeCounty = Static<typeof PafAdministrativeCountySchema>

export const PafBuildingNameSchema = Type.String({
  ref: 'paf_building_name',
  maxLength: 50,
  description:
    'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
  examples: [''],
})

export type PafBuildingName = Static<typeof PafBuildingNameSchema>

export const PafBuildingNumberSchema = Type.String({
  ref: 'paf_building_number',
  maxLength: 4,
  description: 'Number to identify premise on a thoroughfare or dependant thoroughfare.',
  examples: ['10'],
})

export type PafBuildingNumber = Static<typeof PafBuildingNumberSchema>

export const PafCountrySchema = Type.String({
  ref: 'paf_country',
  description: '  Full country names (ISO 3166)\n',
  examples: ['England'],
})

export type PafCountry = Static<typeof PafCountrySchema>

export const PafCountryIsoSchema = Type.String({
  ref: 'paf_country_iso',
  description: '  3 letter country code (ISO 3166-1)\n',
})

export type PafCountryIso = Static<typeof PafCountryIsoSchema>

export const PafCountryIso2Schema = Type.String({
  ref: 'paf_country_iso_2',
  description: ' 2 letter country code (ISO 3166-1)\n',
})

export type PafCountryIso2 = Static<typeof PafCountryIso2Schema>

export const PafCountySchema = Type.String({
  ref: 'paf_county',
  description:
    'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
  examples: ['London'],
})

export type PafCounty = Static<typeof PafCountySchema>

export const PafDatasetSchema = Type.String({
  ref: 'paf_dataset',
  description: 'Indicates the provenance of an address',
})

export type PafDataset = Static<typeof PafDatasetSchema>

export const PafDeliveryPointSuffixSchema = Type.String({
  ref: 'paf_delivery_point_suffix',
  description:
    "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
  examples: ['1A'],
})

export type PafDeliveryPointSuffix = Static<typeof PafDeliveryPointSuffixSchema>

export const PafDepartmentNameSchema = Type.String({
  ref: 'paf_department_name',
  maxLength: 60,
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation.',
  examples: [''],
})

export type PafDepartmentName = Static<typeof PafDepartmentNameSchema>

export const PafDependantLocalitySchema = Type.String({
  ref: 'paf_dependant_locality',
  maxLength: 35,
  description:
    'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
  examples: [''],
})

export type PafDependantLocality = Static<typeof PafDependantLocalitySchema>

export const PafDependantThoroughfareSchema = Type.String({
  ref: 'paf_dependant_thoroughfare',
  maxLength: 80,
  description:
    'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
  examples: [''],
})

export type PafDependantThoroughfare = Static<typeof PafDependantThoroughfareSchema>

export const PafDistrictSchema = Type.String({
  ref: 'paf_district',
  description: 'The current district/unitary authority to which the postcode has been assigned.',
  examples: ['Westminster'],
})

export type PafDistrict = Static<typeof PafDistrictSchema>

export const PafDoubleDependantLocalitySchema = Type.String({
  ref: 'paf_double_dependant_locality',
  maxLength: 35,
  description:
    'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
  examples: [''],
})

export type PafDoubleDependantLocality = Static<typeof PafDoubleDependantLocalitySchema>

export const EastingsSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({
      minimum: 0,
      maximum: 999999,
      description: 'Metres offset east from origin',
      examples: [9382],
    }),
  ],
  {
    ref: 'Eastings',
    description:
      'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
  },
)

export type Eastings = Static<typeof EastingsSchema>

export const IDSchema = Type.String({
  ref: 'ID',
  description: 'Global unique internally generated identifier for an address',
  examples: ['paf_8387729'],
})

export type ID = Static<typeof IDSchema>

export const PafLanguageSchema = Type.String({
  ref: 'paf_language',
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export type PafLanguage = Static<typeof PafLanguageSchema>

export const LatitudeSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({
      minimum: -90,
      maximum: 90,
      description: 'Represents latitude',
      examples: [52.938278],
    }),
  ],
  {
    ref: 'Latitude',
    description:
      'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
  },
)

export type Latitude = Static<typeof LatitudeSchema>

export const PafLine1Schema = Type.String({
  ref: 'paf_line1',
  description:
    'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
  examples: ['Prime Minister &amp; First Lord of Treasury'],
})

export type PafLine1 = Static<typeof PafLine1Schema>

export const PafLine2Schema = Type.String({
  ref: 'paf_line2',
  description:
    'Second Address Line. Often contains thoroughfare and locality information. May be empty',
  examples: ['10 Downing Street'],
})

export type PafLine2 = Static<typeof PafLine2Schema>

export const PafLine3Schema = Type.String({
  ref: 'paf_line3',
  description: 'Third address line. May be empty.',
  examples: [''],
})

export type PafLine3 = Static<typeof PafLine3Schema>

export const LongitudeSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({
      minimum: -180,
      maximum: 180,
      description: 'Represents longitude',
      examples: [0.002823],
    }),
  ],
  {
    ref: 'Longitude',
    description:
      'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
  },
)

export type Longitude = Static<typeof LongitudeSchema>

export const NorthingsSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({
      minimum: 0,
      maximum: 999999,
      description: 'Metres offset north from origin',
      examples: [123932],
    }),
  ],
  {
    ref: 'Northings',
    description:
      'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
  },
)

export type Northings = Static<typeof NorthingsSchema>

export const PafOrganisationNameSchema = Type.String({
  ref: 'paf_organisation_name',
  maxLength: 60,
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation',
  examples: ['Prime Minister &amp; First Lord Of The Treasury'],
})

export type PafOrganisationName = Static<typeof PafOrganisationNameSchema>

export const PafPoboxSchema = Type.String({
  ref: 'paf_pobox',
  maxLength: 6,
  description:
    'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
  examples: ['100'],
})

export type PafPobox = Static<typeof PafPoboxSchema>

export const PafPostTownSchema = Type.String({
  ref: 'paf_post_town',
  maxLength: 30,
  description:
    'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
  examples: ['London'],
})

export type PafPostTown = Static<typeof PafPostTownSchema>

export const PafPostalCountySchema = Type.String({
  ref: 'paf_postal_county',
  description:
    'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
  examples: ['London'],
})

export type PafPostalCounty = Static<typeof PafPostalCountySchema>

export const PafPostcodeSchema = Type.String({
  ref: 'paf_postcode',
  minLength: 6,
  maxLength: 8,
  description: 'Correctly formatted postcode. Capitalised and spaced.',
  examples: ['SW1A 2AA'],
})

export type PafPostcode = Static<typeof PafPostcodeSchema>

export const PafPostcodeInwardSchema = Type.String({
  ref: 'paf_postcode_inward',
  minLength: 3,
  maxLength: 3,
  description:
    'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
  examples: ['2AA'],
})

export type PafPostcodeInward = Static<typeof PafPostcodeInwardSchema>

export const PafPostcodeOutwardSchema = Type.String({
  ref: 'paf_postcode_outward',
  minLength: 2,
  maxLength: 4,
  description:
    'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
  examples: ['SW1A'],
})

export type PafPostcodeOutward = Static<typeof PafPostcodeOutwardSchema>

export const PafPostcodeTypeSchema = Type.Union([Type.Literal('S'), Type.Literal('L')], {
  ref: 'paf_postcode_type',
  description:
    "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
})

export type PafPostcodeType = Static<typeof PafPostcodeTypeSchema>

export const PafPremiseSchema = Type.String({
  ref: 'paf_premise',
  maxLength: 84,
  description:
    "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
  examples: ['10'],
})

export type PafPremise = Static<typeof PafPremiseSchema>

export const PafSuOrganisationIndicatorSchema = Type.String({
  ref: 'paf_su_organisation_indicator',
  description:
    "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
  examples: ['Y'],
})

export type PafSuOrganisationIndicator = Static<typeof PafSuOrganisationIndicatorSchema>

export const PafSubBuildingNameSchema = Type.String({
  ref: 'paf_sub_building_name',
  maxLength: 30,
  description:
    'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
  examples: ['Flat 1'],
})

export type PafSubBuildingName = Static<typeof PafSubBuildingNameSchema>

export const PafThoroughfareSchema = Type.String({
  ref: 'paf_thoroughfare',
  maxLength: 80,
  description:
    'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
  examples: ['Downing Street'],
})

export type PafThoroughfare = Static<typeof PafThoroughfareSchema>

export const PafTraditionalCountySchema = Type.String({
  ref: 'paf_traditional_county',
  description:
    'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
  examples: ['Greater London'],
})

export type PafTraditionalCounty = Static<typeof PafTraditionalCountySchema>

export const PafUdprnSchema = Type.Integer({
  ref: 'paf_udprn',
  description:
    'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
  examples: [23747771],
})

export type PafUdprn = Static<typeof PafUdprnSchema>

export const PafUmprnSchema = Type.Union(
  [
    Type.String({
      description: 'If premise is not multiple occupancy, this will be an empty string',
    }),
    Type.Number({
      minimum: 0,
      maximum: 99999999,
      description: 'If premise is multiple occupancy, this will be an integer',
      examples: [983729],
    }),
  ],
  {
    ref: 'paf_umprn',
    description:
      'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
  },
)

export type PafUmprn = Static<typeof PafUmprnSchema>

export const PafUprnSchema = Type.String({
  ref: 'paf_uprn',
  description:
    'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
})

export type PafUprn = Static<typeof PafUprnSchema>

export const PafWardSchema = Type.String({
  ref: 'paf_ward',
  description:
    'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
  examples: ["St. James'"],
})

export type PafWard = Static<typeof PafWardSchema>

export const PafBaseSchema = Type.Object(
  {
    administrative_county: PafAdministrativeCountySchema,
    building_name: PafBuildingNameSchema,
    building_number: PafBuildingNumberSchema,
    country: PafCountrySchema,
    country_iso: PafCountryIsoSchema,
    country_iso_2: PafCountryIso2Schema,
    county: PafCountySchema,
    county_code: Type.String({
      description: 'Short code representing the county or province. May be empty (`""`)',
      examples: [''],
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
  },
  { ref: 'PafBase' },
)

export type PafBase = Static<typeof PafBaseSchema>

export const PafAddressSchema = Type.Intersect(
  [
    PafBaseSchema,
    Type.Object({
      country: Type.Optional(
        Type.Union([
          Type.Literal('England'),
          Type.Literal('Scotland'),
          Type.Literal('Wales'),
          Type.Literal('Northern Ireland'),
          Type.Literal('Jersey'),
          Type.Literal('Guernsey'),
          Type.Literal('Isle of Man'),
        ]),
      ),
      country_iso: Type.Optional(
        Type.Union([
          Type.Literal('GBR'),
          Type.Literal('IMN'),
          Type.Literal('JEY'),
          Type.Literal('GGY'),
        ]),
      ),
      country_iso_2: Type.Optional(
        Type.Union([
          Type.Literal('GB'),
          Type.Literal('IM'),
          Type.Literal('JE'),
          Type.Literal('GG'),
        ]),
      ),
      dataset: Type.Optional(Type.Literal('paf')),
      language: Type.Optional(Type.Literal('en')),
    }),
  ],
  {
    ref: 'PafAddress',
    description:
      'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
  },
)

export type PafAddress = Static<typeof PafAddressSchema>

export const MrAddressSchema = Type.Intersect(
  [
    PafBaseSchema,
    Type.Object({
      country: Type.Optional(
        Type.Union([
          Type.Literal('England'),
          Type.Literal('Scotland'),
          Type.Literal('Wales'),
          Type.Literal('Northern Ireland'),
          Type.Literal('Jersey'),
          Type.Literal('Guernsey'),
          Type.Literal('Isle of Man'),
        ]),
      ),
      country_iso: Type.Optional(
        Type.Union([
          Type.Literal('GBR'),
          Type.Literal('IMN'),
          Type.Literal('JEY'),
          Type.Literal('GGY'),
        ]),
      ),
      country_iso_2: Type.Optional(
        Type.Union([
          Type.Literal('GB'),
          Type.Literal('IM'),
          Type.Literal('JE'),
          Type.Literal('GG'),
        ]),
      ),
      dataset: Type.Optional(Type.Literal('mr')),
      language: Type.Optional(Type.Literal('en')),
    }),
  ],
  {
    ref: 'MrAddress',
    description:
      'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
  },
)

export type MrAddress = Static<typeof MrAddressSchema>

export const NybAddressSchema = Type.Intersect(
  [
    PafBaseSchema,
    Type.Object({
      country: Type.Optional(
        Type.Union([
          Type.Literal('England'),
          Type.Literal('Scotland'),
          Type.Literal('Wales'),
          Type.Literal('Northern Ireland'),
          Type.Literal('Jersey'),
          Type.Literal('Guernsey'),
          Type.Literal('Isle of Man'),
        ]),
      ),
      country_iso: Type.Optional(
        Type.Union([
          Type.Literal('GBR'),
          Type.Literal('IMN'),
          Type.Literal('JEY'),
          Type.Literal('GGY'),
        ]),
      ),
      country_iso_2: Type.Optional(
        Type.Union([
          Type.Literal('GB'),
          Type.Literal('IM'),
          Type.Literal('JE'),
          Type.Literal('GG'),
        ]),
      ),
      dataset: Type.Optional(Type.Literal('nyb')),
      language: Type.Optional(Type.Literal('en')),
    }),
  ],
  {
    ref: 'NybAddress',
    description:
      'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
  },
)

export type NybAddress = Static<typeof NybAddressSchema>

export const WelshPafAddressSchema = Type.Intersect(
  [
    PafBaseSchema,
    Type.Object({
      country: Type.Optional(Type.Literal('Wales')),
      country_iso: Type.Optional(Type.Literal('GBR')),
      country_iso_2: Type.Optional(Type.Literal('GB')),
      dataset: Type.Optional(Type.Literal('pafw')),
      language: Type.Optional(Type.Literal('cy')),
    }),
  ],
  { ref: 'WelshPafAddress', description: 'Welsh language alternative for a PAF Address' },
)

export type WelshPafAddress = Static<typeof WelshPafAddressSchema>

export const PafAliasAddressSchema = Type.Intersect(
  [
    PafBaseSchema,
    Type.Object({
      country: Type.Optional(
        Type.Union([
          Type.Literal('England'),
          Type.Literal('Scotland'),
          Type.Literal('Wales'),
          Type.Literal('Northern Ireland'),
          Type.Literal('Jersey'),
          Type.Literal('Guernsey'),
          Type.Literal('Isle of Man'),
        ]),
      ),
      country_iso: Type.Optional(
        Type.Union([
          Type.Literal('GBR'),
          Type.Literal('IMN'),
          Type.Literal('JEY'),
          Type.Literal('GGY'),
        ]),
      ),
      country_iso_2: Type.Optional(
        Type.Union([
          Type.Literal('GB'),
          Type.Literal('IM'),
          Type.Literal('JE'),
          Type.Literal('GG'),
        ]),
      ),
      dataset: Type.Optional(Type.Literal('pafa')),
      language: Type.Optional(Type.Literal('en')),
    }),
  ],
  {
    ref: 'PafAliasAddress',
    description:
      'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
  },
)

export type PafAliasAddress = Static<typeof PafAliasAddressSchema>

export const AddressResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Object({
      hits: Type.Array(
        Type.Union([
          PafAddressSchema,
          MrAddressSchema,
          NybAddressSchema,
          WelshPafAddressSchema,
          PafAliasAddressSchema,
        ]),
        { description: 'List of matching addresses\n' },
      ),
      limit: Type.Optional(Type.Integer({ minimum: 0, maximum: 100, examples: [10], default: 10 })),
      page: Type.Optional(Type.Integer({ minimum: 0, maximum: 10, examples: [0], default: 0 })),
      total: Type.Integer({ minimum: 0, maximum: 10000 }),
    }),
  },
  { ref: 'AddressResponse' },
)

export type AddressResponse = Static<typeof AddressResponseSchema>

export const AddressSuggestionSchema = Type.Object(
  {
    id: IDSchema,
    suggestion: Type.String({
      description: 'Address Suggestion to be displayed to the user',
      examples: ['Flat 6, 12 Roskear, Camborne, TR14'],
    }),
    urls: Type.Object({}),
  },
  {
    ref: 'AddressSuggestion',
    description: 'Represents an address suggestion for any address in the world',
  },
)

export type AddressSuggestion = Static<typeof AddressSuggestionSchema>

export const ContextSchema = Type.String({
  ref: 'Context',
  description: 'Limits search results within a geographical boundary or country.',
})

export type Context = Static<typeof ContextSchema>

export const NoContextSchema = Type.Literal('', {
  ref: 'NoContext',
  description: 'Empty string if no context is provided or key check has failed',
})

export type NoContext = Static<typeof NoContextSchema>

export const AvailableContextsSchema = Type.Array(
  Type.Object({
    description: Type.String({
      description: 'Country descriptor to show in Address Finder\n',
      examples: ['United States'],
    }),
    emoji: Type.String({ description: 'Emoji text icon', examples: ['🇺🇸'] }),
    iso_2: Type.String({ description: '2 letter ISO code', examples: ['US'] }),
    iso_3: Type.String({ description: '3 letter ISO code', examples: ['USA'] }),
    rgeo: Type.Boolean({
      description: 'Indicates availability of reverse geolocation search\n',
      examples: [true],
    }),
  }),
  { ref: 'AvailableContexts', description: 'A list of available contexts for a key' },
)

export type AvailableContexts = Static<typeof AvailableContextsSchema>

export const ApiKeySchema = Type.Object(
  {
    available: Type.Boolean({
      description:
        'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
      examples: [true],
    }),
    context: Type.Union([ContextSchema, NoContextSchema], {
      description:
        'Returns current context if it is in the list of available contexts for this key.\n',
    }),
    contexts: AvailableContextsSchema,
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiKeyAutomatedTopupSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Indicates whether automated top-ups are enabled',
      examples: [true],
    }),
  },
  { ref: 'ApiKeyAutomatedTopup', description: 'Automated topup status' },
)

export type ApiKeyAutomatedTopup = Static<typeof ApiKeyAutomatedTopupSchema>

export const ApiKeyCurrentPurchaseSchema = Type.Object(
  {
    consumed: Type.Integer({
      minimum: 0,
      description: 'Number of consumed lookups off this purchase.',
      examples: [121],
    }),
    expires: Type.String({
      description:
        '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
      examples: ['2022-01-06T11:41:27.092Z'],
    }),
    purchased: Type.Integer({
      minimum: 0,
      description: 'Number of procured lookups from this purchase.',
      examples: [20000],
    }),
  },
  { ref: 'ApiKeyCurrentPurchase' },
)

export type ApiKeyCurrentPurchase = Static<typeof ApiKeyCurrentPurchaseSchema>

export const ApiKeyDailyLimitSchema = Type.Object(
  {
    consumed: Type.Integer({
      minimum: 0,
      description: 'Number of lookups performed today which count towards your daily limit.',
      examples: [288],
    }),
    limit: Type.Integer({
      minimum: 0,
      description:
        '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
      examples: [1000],
    }),
  },
  { ref: 'ApiKeyDailyLimit' },
)

export type ApiKeyDailyLimit = Static<typeof ApiKeyDailyLimitSchema>

export const ApiKeyDatasetsSchema = Type.Object(
  {
    ecad: Type.Boolean({
      description: 'IE Address File. Eircode Address Database',
      examples: [false],
    }),
    ecaf: Type.Boolean({
      description: 'IE Base Address File. Eircode Address File',
      examples: [false],
    }),
    herewe: Type.Optional(
      Type.Boolean({ description: 'Western Europe Address File', examples: [true] }),
    ),
    mr: Type.Boolean({ description: 'UK Multiple Residence Dataset', examples: [true] }),
    nyb: Type.Boolean({ description: 'UK Not Yet Built Dataset', examples: [false] }),
    paf: Type.Boolean({
      description: 'UK Main Address File (Postcode Address File)',
      examples: [true],
    }),
    pafa: Type.Boolean({ description: 'UK Property Alias dataset', examples: [false] }),
    pafw: Type.Boolean({ description: 'UK Welsh Language Dataset', examples: [false] }),
    usps: Type.Boolean({ description: 'US Address Dataset', examples: [true] }),
  },
  {
    ref: 'ApiKeyDatasets',
    description:
      'Indicates which datasets are available and added by default to the address responses',
  },
)

export type ApiKeyDatasets = Static<typeof ApiKeyDatasetsSchema>

export const ApiKeyIndividualLimitSchema = Type.Object(
  {
    limit: Type.Integer({
      minimum: 0,
      description:
        '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
      examples: [30],
    }),
  },
  { ref: 'ApiKeyIndividualLimit' },
)

export type ApiKeyIndividualLimit = Static<typeof ApiKeyIndividualLimitSchema>

export const ApiKeyNotificationsSchema = Type.Object(
  {
    emails: Type.Array(Type.String({ examples: ['person@example.com'] }), {
      description:
        'A list of email addresses designated by you to receive notifications about this key.',
    }),
    enabled: Type.Boolean({ description: 'Indicates whether email notifications are enabled.' }),
  },
  { ref: 'ApiKeyNotifications' },
)

export type ApiKeyNotifications = Static<typeof ApiKeyNotificationsSchema>

export const ApiKeyDetailsSchema = Type.Object(
  {
    allowed_urls: Type.Array(Type.String(), {
      description: 'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
    }),
    automated_topups: ApiKeyAutomatedTopupSchema,
    current_purchases: Type.Array(ApiKeyCurrentPurchaseSchema, {
      description: 'Current balance purchases attached to key.',
    }),
    daily_limit: ApiKeyDailyLimitSchema,
    datasets: Type.Optional(ApiKeyDatasetsSchema),
    individual_limit: ApiKeyIndividualLimitSchema,
    lookups_remaining: Type.Integer({ minimum: 0, examples: [19889] }),
    notifications: Type.Optional(ApiKeyNotificationsSchema),
    notificatinos: Type.Unknown(),
  },
  { ref: 'ApiKeyDetails' },
)

export type ApiKeyDetails = Static<typeof ApiKeyDetailsSchema>

export const ApiKeyDetailsResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: ApiKeyDetailsSchema },
  { ref: 'ApiKeyDetailsResponse' },
)

export type ApiKeyDetailsResponse = Static<typeof ApiKeyDetailsResponseSchema>

export const ApiKeyParamSchema = Type.String({
  ref: 'ApiKeyParam',
  description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
  examples: ['ak_test'],
})

export type ApiKeyParam = Static<typeof ApiKeyParamSchema>

export const ApiKeyResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: ApiKeySchema },
  { ref: 'ApiKeyResponse' },
)

export type ApiKeyResponse = Static<typeof ApiKeyResponseSchema>

export const KeyUsageResultSchema = Type.Object(
  {
    dailyCount: Type.Array(
      Type.Object({
        count: Type.Integer({ examples: [132] }),
        date: Type.String({ examples: ['2015-01-22T00:00:00.000Z'] }),
      }),
      {
        description:
          'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
      },
    ),
    end: Type.String({
      description: 'End date in ISO 8601 format.',
      examples: ['2015-01-23T15:08:06.609Z'],
    }),
    start: Type.String({
      description: 'Start date in ISO 8601 format.',
      examples: ['2015-01-22T15:08:06.609Z'],
    }),
    total: Type.Integer({
      description: 'Total of paid lookups performed in specified period.',
      examples: [132],
    }),
  },
  { ref: 'KeyUsageResult' },
)

export type KeyUsageResult = Static<typeof KeyUsageResultSchema>

export const ApiKeyUsageResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: KeyUsageResultSchema },
  { ref: 'ApiKeyUsageResponse' },
)

export type ApiKeyUsageResponse = Static<typeof ApiKeyUsageResponseSchema>

export const UkAddressSuggestionSchema = Type.Object(
  {
    id: IDSchema,
    suggestion: Type.String({
      description: 'Address suggestion for a given query.',
      examples: ['Flat 6, 12 Roskear, Camborne, TR14'],
    }),
    udprn: PafUdprnSchema,
    umprn: Type.Optional(
      Type.Number({
        description:
          'Optionally returned field, representing the UMPRN of a Multiple Residence household',
        examples: [51103417],
      }),
    ),
    urls: Type.Object({
      udprn: Type.String({
        description:
          'URL to retrieve the entire details for a given address suggestion by the UDPRN',
        examples: ['/v1/udprn/50985827'],
      }),
      umprn: Type.Optional(
        Type.String({
          description:
            'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
          examples: ['/v1/umprn/51103417'],
        }),
      ),
    }),
  },
  {
    ref: 'UkAddressSuggestion',
    description:
      "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
  },
)

export type UkAddressSuggestion = Static<typeof UkAddressSuggestionSchema>

export const AutocompleteResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Object({
      hits: Type.Array(Type.Union([AddressSuggestionSchema, UkAddressSuggestionSchema])),
    }),
  },
  { ref: 'AutocompleteResponse' },
)

export type AutocompleteResponse = Static<typeof AutocompleteResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    code: Type.Integer({
      description:
        'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
    }),
    message: Type.String({
      description: 'Human readable error message supplied with every error response.',
    }),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const BadRequestResponseSchema = Type.Intersect(
  [
    ErrorResponseSchema,
    Type.Object({
      code: Type.Integer({ description: '`400X` type error response code' }),
      errors: Type.Optional(
        Type.Array(
          Type.Object({
            errorCode: Type.Optional(Type.String({ examples: ['required.openapi.validation'] })),
            message: Type.String({
              description: 'Indicates location of error in request query or URL parameter',
              examples: ["should have required property 'type'"],
            }),
            path: Type.String({
              description: 'Indicates location of error in request query or URL parameter',
              examples: ['.query.type'],
            }),
          }),
        ),
      ),
      message: Type.String({ description: 'Bad request error description' }),
    }),
  ],
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const BiasCountryIsoParamSchema = Type.String({
  ref: 'BiasCountryIsoParam',
  description:
    'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
  examples: ['GBR'],
})

export type BiasCountryIsoParam = Static<typeof BiasCountryIsoParamSchema>

export const BiasCountryParamSchema = Type.String({
  ref: 'BiasCountryParam',
  description:
    'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
})

export type BiasCountryParam = Static<typeof BiasCountryParamSchema>

export const BiasIpParamSchema = Type.Literal('true', {
  ref: 'BiasIpParam',
  description:
    'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
  examples: ['true'],
})

export type BiasIpParam = Static<typeof BiasIpParamSchema>

export const BiasLonLatParamSchema = Type.String({
  ref: 'BiasLonLatParam',
  description:
    'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
  examples: ['-2.095,57.15,100'],
})

export type BiasLonLatParam = Static<typeof BiasLonLatParamSchema>

export const BiasPostcodeAreaParamSchema = Type.String({
  ref: 'BiasPostcodeAreaParam',
  description: 'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
  examples: ['The postcode area of SW1A 2AA and N1 6RT are SW and N respectively'],
})

export type BiasPostcodeAreaParam = Static<typeof BiasPostcodeAreaParamSchema>

export const BiasPostcodeOutwardParamSchema = Type.String({
  ref: 'BiasPostcodeOutwardParam',
  description: 'Bias by outward code',
})

export type BiasPostcodeOutwardParam = Static<typeof BiasPostcodeOutwardParamSchema>

export const BiasPostcodeParamSchema = Type.String({
  ref: 'BiasPostcodeParam',
  description:
    'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
  examples: ['/addresses?postcode=SW1A2AA&q=10'],
})

export type BiasPostcodeParam = Static<typeof BiasPostcodeParamSchema>

export const BiasPostcodeSectorParamSchema = Type.String({
  ref: 'BiasPostcodeSectorParam',
  description: 'Bias by postcode sector, the outward code plus first numeric of the inward code.',
  examples: ['SW1A 2AA is SW1A 2'],
})

export type BiasPostcodeSectorParam = Static<typeof BiasPostcodeSectorParamSchema>

export const BiasPosttownParamSchema = Type.String({
  ref: 'BiasPosttownParam',
  description: 'Bias by town.',
})

export type BiasPosttownParam = Static<typeof BiasPosttownParamSchema>

export const BiasThoroughfareParamSchema = Type.String({
  ref: 'BiasThoroughfareParam',
  description: 'Bias by street name.',
})

export type BiasThoroughfareParam = Static<typeof BiasThoroughfareParamSchema>

export const BoxParamSchema = Type.String({
  ref: 'BoxParam',
  description:
    'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
  examples: ['2.095,57.15,-2.096,57.14'],
})

export type BoxParam = Static<typeof BoxParamSchema>

export const CarrierSchema = Type.Union([
  Type.Object(
    {
      country: Type.Union([
        Type.String({
          description: 'Country that number is associated with. In ISO 3166-1 alpha-2 format.',
          examples: ['GB'],
        }),
        Type.Null(),
      ]),
      name: Type.Union([
        Type.String({
          description: 'The full name of the carrier that number is associated with.',
          examples: ['BT Group'],
        }),
        Type.Null(),
      ]),
      network_code: Type.Union([
        Type.String({
          description:
            'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
          examples: ['234'],
        }),
        Type.Null(),
      ]),
      network_type: Type.Union([
        Type.Union(
          [
            Type.Literal('mobile'),
            Type.Literal('landline'),
            Type.Literal('landline_premium'),
            Type.Literal('landline_tollfree'),
            Type.Literal('virtual'),
            Type.Literal('unknown'),
            Type.Literal('pager'),
          ],
          { description: 'Type of network that number is associated with.' },
        ),
        Type.Null(),
      ]),
    },
    { ref: 'Carrier' },
  ),
  Type.Null(),
])

export type Carrier = Static<typeof CarrierSchema>

export const GbrCleanseMatchSchema = Type.Object(
  {
    confidence: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
    }),
    count: Type.Number({
      minimum: 0,
      maximum: 10,
      description:
        'The number of addresses we matched to the input. We return the closest match by default.\n',
    }),
    fit: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
    }),
    locality_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the locality' },
    ),
    match: Type.Union(
      [
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
      ],
      { description: 'Nearest matching address' },
    ),
    organisation_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the organisation' },
    ),
    post_town_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the post_town' },
    ),
    postcode_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the postcode' },
    ),
    premise_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the premise' },
    ),
    query: Type.String({ description: 'Originally submitted query' }),
    thoroughfare_match: Type.Union(
      [
        Type.Literal('FULL'),
        Type.Literal('PARTIAL'),
        Type.Literal('INCORRECT'),
        Type.Literal('MISSING'),
        Type.Literal('NA'),
      ],
      { description: 'Match indicator for the street' },
    ),
  },
  { ref: 'GbrCleanseMatch' },
)

export type GbrCleanseMatch = Static<typeof GbrCleanseMatchSchema>

export const GbrCleanseNoMatchSchema = Type.Object(
  {
    confidence: Type.Literal(0, { description: '' }),
    count: Type.Literal(0, { description: '' }),
    fit: Type.Literal(0, { description: '' }),
    locality_match: Type.Literal('NO_MATCH', { description: '' }),
    match: Type.Union([Type.Null({ description: 'Nearest matching address' }), Type.Null()]),
    organisation_match: Type.Literal('NO_MATCH', { description: '' }),
    post_town_match: Type.Literal('NO_MATCH', { description: '' }),
    postcode_match: Type.Literal('NO_MATCH', { description: '' }),
    premise_match: Type.Literal('NO_MATCH', { description: '' }),
    query: Type.String({ description: 'Originally submitted query' }),
    thoroughfare_match: Type.Literal('NO_MATCH', { description: '' }),
  },
  { ref: 'GbrCleanseNoMatch' },
)

export type GbrCleanseNoMatch = Static<typeof GbrCleanseNoMatchSchema>

export const CleanseResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([GbrCleanseMatchSchema, GbrCleanseNoMatchSchema]),
  },
  { ref: 'CleanseResponse' },
)

export type CleanseResponse = Static<typeof CleanseResponseSchema>

export const ConfigSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Timestamp for when the config was updated',
      examples: ['2016-01-21T17:14:49.971Z'],
    }),
    name: Type.String({
      description: 'A unique name to identify the configuration payload',
      examples: ['woocommerce'],
    }),
    payload: Type.String({
      description: 'A serialised payload of up to `4096` characters',
      examples: ['{\n  "removeOrganisation": false\n}\n'],
    }),
    updatedAt: Type.String({
      description: 'Timestamp for when the config was created',
      examples: ['2016-01-21T17:14:49.971Z'],
    }),
  },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const ConfigNewParamSchema = Type.Object(
  {
    name: Type.String({
      description: 'A unique name to identify the configuration payload',
      examples: ['woocommerce'],
    }),
    payload: Type.String({
      description: 'A serialised payload of up to `4096` characters',
      examples: ['{\n  "removeOrganisation": false\n}\n'],
    }),
  },
  { ref: 'ConfigNewParam', description: 'Required configuration object parameters' },
)

export type ConfigNewParam = Static<typeof ConfigNewParamSchema>

export const ConfigParamSchema = Type.String({
  ref: 'ConfigParam',
  description: 'User provided configuration object name',
  examples: ['idpc-be'],
})

export type ConfigParam = Static<typeof ConfigParamSchema>

export const ConfigResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: ConfigSchema },
  { ref: 'ConfigResponse' },
)

export type ConfigResponse = Static<typeof ConfigResponseSchema>

export const ConfigUpdateParamSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.String({
        description: 'A serialised payload of up to `4096` characters',
        examples: ['{\n  "removeOrganisation": false\n}\n'],
      }),
    ),
  },
  { ref: 'ConfigUpdateParam', description: 'Config object update parameters' },
)

export type ConfigUpdateParam = Static<typeof ConfigUpdateParamSchema>

export const ConfigsResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Object(
      { configs: Type.Array(ConfigSchema) },
      { description: 'List of configurations' },
    ),
  },
  { ref: 'ConfigsResponse' },
)

export type ConfigsResponse = Static<typeof ConfigsResponseSchema>

export const CountrySchema = Type.Union(
  [
    Type.Literal('United States'),
    Type.Literal('Guam'),
    Type.Literal('Puerto Rico'),
    Type.Literal('England'),
    Type.Literal('Scotland'),
    Type.Literal('Wales'),
    Type.Literal('Northern Ireland'),
    Type.Literal('Jersey'),
    Type.Literal('Guernsey'),
    Type.Literal('Isle of Man'),
    Type.Literal('Ireland'),
  ],
  { ref: 'Country', description: '  Full country names (ISO 3166)\n', examples: ['England'] },
)

export type Country = Static<typeof CountrySchema>

export const CountryISOSchema = Type.Union(
  [
    Type.Literal('GBR'),
    Type.Literal('IMN'),
    Type.Literal('JEY'),
    Type.Literal('GGY'),
    Type.Literal('USA'),
    Type.Literal('PRI'),
    Type.Literal('GUM'),
    Type.Literal('IRL'),
  ],
  { ref: 'CountryISO', description: '  3 letter country code (ISO 3166-1)\n' },
)

export type CountryISO = Static<typeof CountryISOSchema>

export const CountryISO2Schema = Type.Union(
  [
    Type.Literal('GB'),
    Type.Literal('IM'),
    Type.Literal('JE'),
    Type.Literal('GG'),
    Type.Literal('US'),
    Type.Literal('PR'),
    Type.Literal('GU'),
    Type.Literal('IE'),
  ],
  { ref: 'CountryISO2', description: ' 2 letter country code (ISO 3166-1)\n' },
)

export type CountryISO2 = Static<typeof CountryISO2Schema>

export const CountryIsoParamSchema = Type.String({
  ref: 'CountryIsoParam',
  description:
    'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
  examples: ['GBR'],
})

export type CountryIsoParam = Static<typeof CountryIsoParamSchema>

export const CountryParamSchema = Type.String({
  ref: 'CountryParam',
  description:
    'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
  examples: ['England'],
})

export type CountryParam = Static<typeof CountryParamSchema>

export const DatasetSchema = Type.Union(
  [
    Type.Literal('paf'),
    Type.Literal('pafw'),
    Type.Literal('pafa'),
    Type.Literal('mr'),
    Type.Literal('nyb'),
    Type.Literal('usps'),
    Type.Literal('ecaf'),
    Type.Literal('ecad'),
  ],
  {
    ref: 'Dataset',
    description:
      'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
  },
)

export type Dataset = Static<typeof DatasetSchema>

export const EircBaseSchema = Type.Object(
  {
    address_reference: Type.String({
      minLength: 0,
      maxLength: 16,
      description:
        'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
    }),
    building_group: Type.String({
      minLength: 0,
      maxLength: 60,
      description:
        'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
      examples: ['Marrian Terrace'],
    }),
    building_name: Type.String({
      minLength: 0,
      maxLength: 60,
      description:
        'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
      examples: ['Rose Cottage'],
    }),
    building_number: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
      examples: [22],
    }),
    country: Type.Literal('Ireland', { description: '  Full country names (ISO 3166)\n' }),
    country_iso: Type.Literal('IRL', { description: '  3 letter country code (ISO 3166-1)\n' }),
    country_iso_2: Type.Literal('IE', { description: ' 2 letter country code (ISO 3166-1)\n' }),
    dataset: Type.String({ description: 'Source of address' }),
    department: Type.String({
      minLength: 0,
      maxLength: 60,
      description:
        'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
      examples: ['Accounts Department'],
    }),
    eircode: Type.String({
      minLength: 0,
      maxLength: 60,
      description:
        'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
      examples: ['A65 R2AF'],
    }),
    id: IDSchema,
    language: Type.Union([Type.Literal('en'), Type.Literal('ga')], {
      description: 'Language represented by 2 letter ISO Code (639-1)\n',
    }),
    latitude: LatitudeSchema,
    line_1: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 1' }),
    line_2: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 2' }),
    line_3: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 3' }),
    line_4: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 4' }),
    line_5: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 5' }),
    line_6: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 6' }),
    line_7: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 7' }),
    line_8: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 8' }),
    line_9: Type.String({ minLength: 0, maxLength: 200, description: 'Address Line 9' }),
    longitude: LongitudeSchema,
    organisation: Type.String({
      minLength: 0,
      maxLength: 60,
      description: 'Organisation name',
      examples: ['Oak Tree Limited'],
    }),
    post_county: Type.String({
      minLength: 0,
      maxLength: 30,
      description:
        'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
      examples: ['Cork'],
    }),
    primary_locality: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
      examples: ['Cookstown Industrial Estate'],
    }),
    primary_thoroughfare: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
      examples: ['Griffith Road'],
    }),
    secondary_locality: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
      examples: ['Manorhamilton'],
    }),
    secondary_thoroughfare: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
      examples: ['Navan Road'],
    }),
    sub_building_name: Type.String({
      minLength: 0,
      maxLength: 60,
      description: 'The sub-building refers to an apartment, flat or unit within a building.',
      examples: ['Flat 1'],
    }),
    tertiary_locality: Type.String({
      minLength: 0,
      maxLength: 40,
      description:
        'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
      examples: ['Dublin 14'],
    }),
  },
  { ref: 'EircBase' },
)

export type EircBase = Static<typeof EircBaseSchema>

export const EcadAddressSchema = Type.Intersect(
  [
    EircBaseSchema,
    Type.Object({
      address_point_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Address Point ID',
          examples: ['10098783'],
        }),
      ),
      address_type: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
        }),
      ),
      building_address_type: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
        }),
      ),
      building_group_address_type: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
        }),
      ),
      building_group_id: Type.Optional(
        Type.String({ description: 'Building Group ID', examples: ['10098783'] }),
      ),
      building_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Building ID',
          examples: ['10098783'],
        }),
      ),
      building_type: Type.Optional(
        Type.String({
          minLength: 0,
          description: 'Describes the type of building, e.g. detached, semi-detached, bungalow.',
        }),
      ),
      building_use: Type.Optional(
        Type.Union([Type.Literal('R'), Type.Literal('C'), Type.Literal('B'), Type.Literal('U')], {
          description:
            'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
        }),
      ),
      dataset: Type.Optional(Type.Literal('ecad')),
      ded_id: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      ecad_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Unique 10 digit ECAD ID',
          examples: ['17000000'],
        }),
      ),
      gaeltacht: Type.Optional(
        Type.Boolean({
          description:
            'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
        }),
      ),
      gaeltacht_id: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      holiday_home: Type.Optional(
        Type.Union([Type.Literal('N'), Type.Literal('Y'), Type.Literal('')], {
          description: 'A Yes/No field, indicating whether or not the building is a holiday home.',
        }),
      ),
      local_authority: Type.Optional(
        Type.String({ minLength: 0, description: 'Name of local authority' }),
      ),
      nace_category: Type.Optional(
        Type.String({ minLength: 0, description: 'Name of the NACE Category' }),
      ),
      nace_code: Type.Optional(
        Type.String({ minLength: 0, description: 'The NACE Code for the Category.' }),
      ),
      nua: Type.Optional(
        Type.Boolean({
          description:
            'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
        }),
      ),
      org_vacant: Type.Optional(
        Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
          description: 'A Yes/No field, indicating whether the organisation is vacant.',
        }),
      ),
      organisation_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Organisation ID',
          examples: ['10098783'],
        }),
      ),
      post_county_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Post County ID',
          examples: ['10098783'],
        }),
      ),
      post_town: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
        }),
      ),
      post_town_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Post Town ID',
          examples: ['10098783'],
        }),
      ),
      postaim_presort_152: Type.Optional(
        Type.String({ minLength: 0, description: 'An Post sorting information.' }),
      ),
      postaim_presort_61: Type.Optional(
        Type.String({ minLength: 0, description: 'An Post sorting information.' }),
      ),
      primary_locality_address_type: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        }),
      ),
      primary_locality_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Primary Locality ID',
          examples: ['10098783'],
        }),
      ),
      primary_thoroughfare_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'Primary Thoroughfare ID',
          examples: ['10098783'],
        }),
      ),
      publicity_post_zone: Type.Optional(
        Type.String({ minLength: 0, description: 'An Post publicity post zone information.' }),
      ),
      secondary_locality_address_type: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        }),
      ),
      secondary_locality_id: Type.Optional(
        Type.String({ description: 'Secondary Locality ID', examples: ['10098783'] }),
      ),
      secondary_thoroughfare_id: Type.Optional(
        Type.String({ description: 'Secondary Thoroughfare ID', examples: ['10098783'] }),
      ),
      small_area_id: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      townland_id: Type.Optional(
        Type.String({
          minLength: 0,
          description:
            'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      under_construction: Type.Optional(
        Type.Union([Type.Literal('N'), Type.Literal('Y'), Type.Literal('')], {
          description:
            'A Yes/No field, indicating whether or not the building is under construction.',
        }),
      ),
      vacant: Type.Optional(
        Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
          description: 'A Yes/No field, indicating whether the building is vacant.',
        }),
      ),
    }),
  ],
  { ref: 'EcadAddress', description: 'The ECAD contains additional data for each ECAF address.' },
)

export type EcadAddress = Static<typeof EcadAddressSchema>

export const EcafAddressSchema = Type.Intersect(
  [
    EircBaseSchema,
    Type.Object({
      dataset: Type.Optional(Type.Literal('ecaf')),
      ecaf_id: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 10,
          description:
            'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
        }),
      ),
    }),
  ],
  {
    ref: 'EcafAddress',
    description:
      'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
  },
)

export type EcafAddress = Static<typeof EcafAddressSchema>

export const EmailSchema = Type.Object(
  {
    catchall: Type.Boolean({
      description: 'Returns `true` if this domain accepts all emails regardless of username',
    }),
    deliverable: Type.Boolean({ description: 'Returns `true` if the email can be delivered' }),
    disposable: Type.Boolean({
      description: 'Returns `true` if email comes from a disposable email service like temp-mail',
    }),
    free: Type.Boolean({
      description:
        'Returns `true` if the email originates from a free service like Outlook or Gmail.',
    }),
    result: Type.Union([Type.Literal('deliverable'), Type.Literal('not_deliverable')]),
    role: Type.Boolean({
      description:
        'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
    }),
  },
  { ref: 'Email' },
)

export type Email = Static<typeof EmailSchema>

export const UnknownEmailSchema = Type.Object(
  {
    catchall: Type.Union([
      Type.Null({ description: 'Catch-all status is not known' }),
      Type.Null(),
    ]),
    deliverable: Type.Union([
      Type.Null({ description: 'Deliverability is not known' }),
      Type.Null(),
    ]),
    disposable: Type.Union([Type.Null({ description: 'Disposability is not known' }), Type.Null()]),
    free: Type.Union([Type.Null({ description: 'Free email provider is not known' }), Type.Null()]),
    result: Type.Literal('unknown'),
    role: Type.Union([Type.Null({ description: 'Role is not known' }), Type.Null()]),
  },
  { ref: 'UnknownEmail' },
)

export type UnknownEmail = Static<typeof UnknownEmailSchema>

export const EmailResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([EmailSchema, UnknownEmailSchema]),
  },
  { ref: 'EmailResponse' },
)

export type EmailResponse = Static<typeof EmailResponseSchema>

export const EndParamSchema = Type.Integer({
  ref: 'EndParam',
  description:
    'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
  examples: [1418556477882],
})

export type EndParam = Static<typeof EndParamSchema>

export const FilterParamSchema = Type.String({
  ref: 'FilterParam',
  description:
    'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
  examples: ['line_1,line_2,line_3'],
})

export type FilterParam = Static<typeof FilterParamSchema>

export const LanguageSchema = Type.Union(
  [Type.Literal('en'), Type.Literal('cy'), Type.Literal('ga')],
  { ref: 'Language', description: 'Language represented by 2 letter ISO Code (639-1)\n' },
)

export type Language = Static<typeof LanguageSchema>

export const AddressSecondaryAbbreviationSchema = Type.String({
  ref: 'address_secondary_abbreviation',
  description:
    'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
})

export type AddressSecondaryAbbreviation = Static<typeof AddressSecondaryAbbreviationSchema>

export const BaseAlternateCodeSchema = Type.Union(
  [Type.Literal('A'), Type.Literal('B'), Type.Literal('')],
  {
    ref: 'base_alternate_code',
    description:
      'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
  },
)

export type BaseAlternateCode = Static<typeof BaseAlternateCodeSchema>

export const BuildingOrFirmNameSchema = Type.String({
  ref: 'building_or_firm_name',
  description:
    'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
  examples: ['POSTMASTER'],
})

export type BuildingOrFirmName = Static<typeof BuildingOrFirmNameSchema>

export const CarrierRouteIdSchema = Type.String({
  ref: 'carrier_route_id',
  description:
    'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
  examples: ['R012'],
})

export type CarrierRouteId = Static<typeof CarrierRouteIdSchema>

export const CarrierRouteRateSortationSchema = Type.String({
  ref: 'carrier_route_rate_sortation',
  description:
    'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
})

export type CarrierRouteRateSortation = Static<typeof CarrierRouteRateSortationSchema>

export const CitySchema = Type.String({
  ref: 'city',
  description:
    'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
  examples: ['HOLTSVILLE'],
})

export type City = Static<typeof CitySchema>

export const CityAbbreviationSchema = Type.String({
  ref: 'city_abbreviation',
  description:
    'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
  examples: ['W TOWNSHEND'],
})

export type CityAbbreviation = Static<typeof CityAbbreviationSchema>

export const CityStateMailingNameIndicatorSchema = Type.String({
  ref: 'city_state_mailing_name_indicator',
  description:
    'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
})

export type CityStateMailingNameIndicator = Static<typeof CityStateMailingNameIndicatorSchema>

export const CityStateNameFacilityCodeSchema = Type.Union(
  [
    Type.Literal('B'),
    Type.Literal('C'),
    Type.Literal('N'),
    Type.Literal('P'),
    Type.Literal('S'),
    Type.Literal('U'),
    Type.Literal('Y'),
    Type.Literal(''),
  ],
  {
    ref: 'city_state_name_facility_code',
    description:
      'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
  },
)

export type CityStateNameFacilityCode = Static<typeof CityStateNameFacilityCodeSchema>

export const CongressionalDistrictNumberSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({ description: 'Congressional district number', examples: [6] }),
  ],
  {
    ref: 'congressional_district_number',
    description:
      'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
  },
)

export type CongressionalDistrictNumber = Static<typeof CongressionalDistrictNumberSchema>

export const UspsCountrySchema = Type.Union(
  [Type.Literal('United States'), Type.Literal('Guam'), Type.Literal('Puerto Rico')],
  { ref: 'usps_country', description: '  Full country names (ISO 3166)\n' },
)

export type UspsCountry = Static<typeof UspsCountrySchema>

export const UspsCountryIsoSchema = Type.Union(
  [Type.Literal('USA'), Type.Literal('PRI'), Type.Literal('GUM')],
  { ref: 'usps_country_iso', description: '  3 letter country code (ISO 3166-1)\n' },
)

export type UspsCountryIso = Static<typeof UspsCountryIsoSchema>

export const UspsCountryIso2Schema = Type.Union(
  [Type.Literal('US'), Type.Literal('PR'), Type.Literal('GU')],
  { ref: 'usps_country_iso_2', description: ' 2 letter country code (ISO 3166-1)\n' },
)

export type UspsCountryIso2 = Static<typeof UspsCountryIso2Schema>

export const CountySchema = Type.String({
  ref: 'county',
  description:
    'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
  examples: ['Suffolk'],
})

export type County = Static<typeof CountySchema>

export const CountyNumberSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({ description: 'FIPS code', examples: [53] }),
  ],
  {
    ref: 'county_number',
    description:
      'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
  },
)

export type CountyNumber = Static<typeof CountyNumberSchema>

export const UspsDatasetSchema = Type.Literal('usps', {
  ref: 'usps_dataset',
  description: 'Identifies the address as sourced from USPS',
})

export type UspsDataset = Static<typeof UspsDatasetSchema>

export const FinanceNumberSchema = Type.Union(
  [
    Type.String({ description: 'Empty string `""` if not available' }),
    Type.Number({ description: 'Finance Number', examples: [351560] }),
  ],
  {
    ref: 'finance_number',
    description:
      'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
  },
)

export type FinanceNumber = Static<typeof FinanceNumberSchema>

export const GovernmentBuildingIndicatorSchema = Type.Union(
  [
    Type.Literal(''),
    Type.Literal('A'),
    Type.Literal('B'),
    Type.Literal('C'),
    Type.Literal('D'),
    Type.Literal('E'),
    Type.Literal('F'),
    Type.Literal('G'),
  ],
  {
    ref: 'government_building_indicator',
    description:
      'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
  },
)

export type GovernmentBuildingIndicator = Static<typeof GovernmentBuildingIndicatorSchema>

export const LacsStatusIndicatorSchema = Type.Union([Type.Literal(''), Type.Literal('L')], {
  ref: 'lacs_status_indicator',
  description:
    'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
})

export type LacsStatusIndicator = Static<typeof LacsStatusIndicatorSchema>

export const UspsLanguageSchema = Type.Literal('en', {
  ref: 'usps_language',
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export type UspsLanguage = Static<typeof UspsLanguageSchema>

export const LastLineSchema = Type.String({
  ref: 'last_line',
  description: 'Last line of the address comprising of city, state, zip code and zip+4',
  examples: ['Greenwich CT 06830-1234'],
})

export type LastLine = Static<typeof LastLineSchema>

export const Line1Schema = Type.String({
  ref: 'line_1',
  description: 'The primary delivery line (usually the street address) of the address.',
  examples: ['12 Armstrong Ct Apt 12'],
})

export type Line1 = Static<typeof Line1Schema>

export const Line2Schema = Type.String({
  ref: 'line_2',
  description:
    'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
  examples: ['9450 Pinecroft Dr'],
})

export type Line2 = Static<typeof Line2Schema>

export const MunicipalityCityStateKeySchema = Type.String({
  ref: 'municipality_city_state_key',
  description: 'Municipality City State Key. Currently blank.',
})

export type MunicipalityCityStateKey = Static<typeof MunicipalityCityStateKeySchema>

export const Plus4CodeSchema = Type.String({
  ref: 'plus_4_code',
  description: '4 digit ZIP add-on code.',
  examples: ['1234'],
})

export type Plus4Code = Static<typeof Plus4CodeSchema>

export const PreferredCitySchema = Type.String({
  ref: 'preferred_city',
  description:
    'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
  examples: ['AGUADA'],
})

export type PreferredCity = Static<typeof PreferredCitySchema>

export const PreferredLastLineCityStateKeySchema = Type.String({
  ref: 'preferred_last_line_city_state_key',
  description:
    'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
  examples: ['V13916'],
})

export type PreferredLastLineCityStateKey = Static<typeof PreferredLastLineCityStateKeySchema>

export const PrimaryNumberSchema = Type.String({
  ref: 'primary_number',
  description:
    'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
  examples: ['A298'],
})

export type PrimaryNumber = Static<typeof PrimaryNumberSchema>

export const RecordTypeCodeSchema = Type.Union(
  [
    Type.Literal('G'),
    Type.Literal('H'),
    Type.Literal('F'),
    Type.Literal('S'),
    Type.Literal('P'),
    Type.Literal('R'),
    Type.Literal('M'),
    Type.Literal(''),
  ],
  {
    ref: 'record_type_code',
    description:
      'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
  },
)

export type RecordTypeCode = Static<typeof RecordTypeCodeSchema>

export const SecondaryNumberSchema = Type.String({
  ref: 'secondary_number',
  description: 'Number of the sub unit, apartment, suite etc',
  examples: ['123A'],
})

export type SecondaryNumber = Static<typeof SecondaryNumberSchema>

export const StateSchema = Type.String({
  ref: 'state',
  description: 'Full name of a state, U.S. territory, or armed forces ZIP Code designation.',
  examples: ['New York'],
})

export type State = Static<typeof StateSchema>

export const StateAbbreviationSchema = Type.String({
  ref: 'state_abbreviation',
  description:
    'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
  examples: ['NY'],
})

export type StateAbbreviation = Static<typeof StateAbbreviationSchema>

export const StreetNameSchema = Type.String({
  ref: 'street_name',
  description:
    'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
  examples: ['GOSHEN'],
})

export type StreetName = Static<typeof StreetNameSchema>

export const StreetPostDirectionalAbbreviationSchema = Type.String({
  ref: 'street_post_directional_abbreviation',
  description: 'A geographic direction that follows the street name.',
})

export type StreetPostDirectionalAbbreviation = Static<
  typeof StreetPostDirectionalAbbreviationSchema
>

export const StreetPreDirectionalAbbreviationSchema = Type.String({
  ref: 'street_pre_directional_abbreviation',
  description: 'A geographic direction that precedes the street name.',
})

export type StreetPreDirectionalAbbreviation = Static<typeof StreetPreDirectionalAbbreviationSchema>

export const StreetSuffixAbbreviationSchema = Type.String({
  ref: 'street_suffix_abbreviation',
  description:
    'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
  examples: ['ST'],
})

export type StreetSuffixAbbreviation = Static<typeof StreetSuffixAbbreviationSchema>

export const UpdateKeyNumberSchema = Type.String({
  ref: 'update_key_number',
  description:
    'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
  examples: ['00000001'],
})

export type UpdateKeyNumber = Static<typeof UpdateKeyNumberSchema>

export const UrbanizationCityStateKeySchema = Type.String({
  ref: 'urbanization_city_state_key',
  description:
    'An index to the City State file that provides the urbanization name for this delivery range.',
  examples: ['V18475'],
})

export type UrbanizationCityStateKey = Static<typeof UrbanizationCityStateKeySchema>

export const ZipClassificationCodeSchema = Type.Union(
  [Type.Literal(''), Type.Literal('M'), Type.Literal('P'), Type.Literal('U')],
  {
    ref: 'zip_classification_code',
    description:
      'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
  },
)

export type ZipClassificationCode = Static<typeof ZipClassificationCodeSchema>

export const ZipCodeSchema = Type.String({
  ref: 'zip_code',
  description:
    'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
  examples: ['1234'],
})

export type ZipCode = Static<typeof ZipCodeSchema>

export const ZipPlus4CodeSchema = Type.String({
  ref: 'zip_plus_4_code',
  description:
    'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
  examples: ['12345-6789'],
})

export type ZipPlus4Code = Static<typeof ZipPlus4CodeSchema>

export const UspsAddressSchema = Type.Object(
  {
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
  },
  { ref: 'UspsAddress', description: 'Standard USA Address' },
)

export type UspsAddress = Static<typeof UspsAddressSchema>

export const GbrGlobalAddressSchema = Type.Object(
  {
    administrative_county: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    building_name: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    building_number: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: Type.String({ description: 'State or county name', examples: ['Georgia'] }),
    county_code: Type.String({
      description: 'Code abbreviation for state or county used in some countries.',
      examples: ['GA'],
    }),
    dataset: DatasetSchema,
    delivery_point_suffix: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    department_name: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    dependant_locality: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    dependant_thoroughfare: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    district: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    double_dependant_locality: Type.Literal('', {
      description: 'Not available for non-UK addresses',
    }),
    eastings: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    id: IDSchema,
    language: LanguageSchema,
    latitude: LatitudeSchema,
    line_1: Type.String({
      description: 'First line of the address. Typically the building number and street name',
      examples: ['10 Georgia Ave'],
    }),
    line_2: Type.String({
      description: 'Second line of the address. Can be blank',
      examples: [''],
    }),
    line_3: Type.String({
      description: 'Third line of the address. Can also be blank',
      examples: [''],
    }),
    longitude: LongitudeSchema,
    native: Type.Union([EcadAddressSchema, EcafAddressSchema, UspsAddressSchema], {
      description: 'The native representation of a non-UK address',
    }),
    northings: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    organisation_name: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    po_box: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    post_town: Type.String({
      description: 'The city, town or other primary locality\n',
      examples: ['Commerce'],
    }),
    postal_county: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode: Type.String({
      description: 'Represents the postal or zip code',
      examples: ['30529-2320'],
    }),
    postcode_inward: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode_outward: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode_type: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    premise: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    su_organisation_indicator: Type.Literal('', {
      description: 'Not available for non-UK addresses',
    }),
    sub_building_name: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    thoroughfare: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    traditional_county: Type.Literal('', { description: 'Not available for non-UK addresses' }),
    udprn: Type.String({
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    umprn: Type.Literal('', {
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    uprn: Type.Literal('', {
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    ward: Type.Literal('', { description: 'Not available for non-UK addresses' }),
  },
  { ref: 'GbrGlobalAddress', description: 'Global (non-UK) address in the UK address format' },
)

export type GbrGlobalAddress = Static<typeof GbrGlobalAddressSchema>

export const GbrResolveAddressResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([
      PafAddressSchema,
      MrAddressSchema,
      WelshPafAddressSchema,
      PafAliasAddressSchema,
      NybAddressSchema,
      GbrGlobalAddressSchema,
    ]),
  },
  { ref: 'GbrResolveAddressResponse' },
)

export type GbrResolveAddressResponse = Static<typeof GbrResolveAddressResponseSchema>

export const GeonamesPlaceSchema = Type.Object({
  admin1_code: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 20,
      description: 'Fipscode (subject to change to iso code)',
      examples: ['ENG'],
    }),
  ),
  admin1_geonameid: Type.Optional(
    Type.Union([
      Type.Integer({ description: 'GeoName ID for first administrative area', examples: [5353] }),
      Type.Null(),
    ]),
  ),
  admin1_name: Type.Optional(
    Type.String({ description: 'Name of first administrative area', examples: ['England'] }),
  ),
  admin2_code: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 20,
      description: 'Code for the second administrative division',
      examples: ['06'],
    }),
  ),
  admin2_geonameid: Type.Optional(
    Type.Union([
      Type.Integer({ description: 'GeoName ID for second administrative area', examples: [5353] }),
      Type.Null(),
    ]),
  ),
  admin2_name: Type.Optional(
    Type.String({ description: 'Name of second administrative area', examples: ['England'] }),
  ),
  admin3_code: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 20,
      description: 'Code for third level administrative division',
      examples: ['08'],
    }),
  ),
  admin4_code: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 20,
      description: 'Code for fourth level administrative division',
      examples: ['07'],
    }),
  ),
  alternatenames: Type.Optional(
    Type.Array(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 40,
          description: 'Alternate name for place',
          examples: ['London'],
        }),
      ]),
      { description: 'List of alternate ASCII names' },
    ),
  ),
  asciiname: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 200,
      description: 'Place Name (ASCII)',
      examples: ['London'],
    }),
  ),
  cc2: Type.Optional(
    Type.Array(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description: 'Alternate name for place',
          examples: ['IE'],
        }),
      ]),
      { description: 'List of other countries codes mapping to this place' },
    ),
  ),
  country_code: Type.Optional(
    Type.String({
      minLength: 2,
      maxLength: 2,
      description: '2 Letter ISO country code',
      examples: ['GB'],
    }),
  ),
  dataset: Type.Optional(Type.Literal('geonames')),
  dem: Type.Optional(
    Type.Union([
      Type.Integer({ description: 'Digital elevation model', examples: [32] }),
      Type.Null(),
    ]),
  ),
  elevation: Type.Optional(
    Type.Union([Type.Integer({ description: 'Elevation in meters' }), Type.Null()]),
  ),
  feature_class: Type.Optional(
    Type.Union(
      [
        Type.Literal('A'),
        Type.Literal('H'),
        Type.Literal('L'),
        Type.Literal('P'),
        Type.Literal('R'),
        Type.Literal('S'),
        Type.Literal('T'),
        Type.Literal('U'),
        Type.Literal('V'),
      ],
      { description: 'GeoNames single letter feature code' },
    ),
  ),
  feature_code: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 7,
      description: 'Full GeoNames feature code (http://www.geonames.org/export/codes.html)',
      examples: ['ADM1'],
    }),
  ),
  geonameid: Type.Optional(
    Type.Integer({ description: 'Unique identifier for GeoNames place', examples: [5353] }),
  ),
  id: Type.Optional(Type.String({ description: 'Unique place ID', examples: ['geonames_5353'] })),
  latitude: Type.Optional(LatitudeSchema),
  longitude: Type.Optional(LongitudeSchema),
  modification_date: Type.Optional(
    Type.String({
      minLength: 10,
      maxLength: 10,
      description: 'Datetime format',
      examples: ['2015-03-09'],
    }),
  ),
  name: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 200,
      description: 'Place name (UTF8)',
      examples: ['London'],
    }),
  ),
  population: Type.Optional(
    Type.String({
      description:
        'Population at place. Represented as string as it could be a larger than a 32bit integer',
      examples: ['7392832'],
    }),
  ),
  timezone: Type.Optional(
    Type.String({
      minLength: 0,
      maxLength: 40,
      description: 'The IANA timezone ID',
      examples: ['Europe/London'],
    }),
  ),
})

export type GeonamesPlace = Static<typeof GeonamesPlaceSchema>

export const InvalidPhoneNumberSchema = Type.Object(
  {
    country: Type.Union([Type.Null({ description: 'Full country name' }), Type.Null()]),
    current_carrier: Type.Optional(
      Type.Union([
        Type.Null({
          description:
            'Representation of current phone carrier information like network code, name, country, network type',
        }),
        Type.Null(),
      ]),
    ),
    international_format: Type.Union([
      Type.Null({ description: 'Phone number formatted to international standard' }),
      Type.Null(),
    ]),
    iso_country: Type.Union([
      Type.Null({ description: 'Country code in 3 letter ISO format' }),
      Type.Null(),
    ]),
    iso_country_2: Type.Union([
      Type.Null({ description: 'Country code in 2 letter ISO format' }),
      Type.Null(),
    ]),
    national_format: Type.Union([
      Type.Null({ description: 'Phone number formatted to local standard' }),
      Type.Null(),
    ]),
    original_carrier: Type.Optional(
      Type.Union([
        Type.Null({
          description:
            'Representation of original phone carrier information like network code, name, country, network type',
        }),
        Type.Null(),
      ]),
    ),
    valid: Type.Literal(false),
  },
  { ref: 'InvalidPhoneNumber' },
)

export type InvalidPhoneNumber = Static<typeof InvalidPhoneNumberSchema>

export const LicenseeEditableSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          "Licensee's first, second and third line address as well as post town concatenated by commas",
        examples: ['12 High Street, Manchester'],
      }),
    ),
    daily: Type.Optional(
      Type.Object({
        limit: Type.Optional(
          Type.Number({
            minimum: 0,
            description:
              'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
            examples: [10000],
          }),
        ),
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Licensee individual or organisation name',
        examples: ['Qwerty Widgets Limited'],
      }),
    ),
    postcode: Type.Optional(
      Type.String({ description: "Licensee's postcode", examples: ['ID1 1QD'] }),
    ),
    whitelist: Type.Optional(
      Type.Array(Type.String({ examples: ['https://www.example.com'] }), {
        description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
      }),
    ),
  },
  { ref: 'LicenseeEditable', description: 'Licensee object which can be defined by user' },
)

export type LicenseeEditable = Static<typeof LicenseeEditableSchema>

export const LicenseeSchema = Type.Intersect(
  [
    LicenseeEditableSchema,
    Type.Object({
      createdAt: Type.String({
        description: 'Timestamp for when the licensee was created',
        examples: ['2016-01-21T17:14:49.971Z'],
      }),
      daily: Type.Object({
        count: Type.Number({
          minimum: 0,
          description:
            'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
          examples: [232],
        }),
        updatedAt: Type.String({
          description: 'The timestamp when the limit was last used.',
          examples: ['2016-08-05T16:43:28.865Z'],
        }),
      }),
      id: Type.String({
        description:
          'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
        examples: ['56a11209ebe230380bf104c3'],
      }),
      key: Type.String({
        description:
          'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
        examples: ['sl_ijoiqsxeQgXW2gkiE0X94'],
      }),
      name: Type.Unknown(),
      address: Type.Unknown(),
      postcode: Type.Unknown(),
      whitelist: Type.Unknown(),
    }),
  ],
  { ref: 'Licensee' },
)

export type Licensee = Static<typeof LicenseeSchema>

export const LicenseeParamSchema = Type.String({
  ref: 'LicenseeParam',
  description: 'Uniquely identifies a licensee\n',
  examples: ['sk_hk71kco54zGSGvF9eXXrvvnMOLLNh'],
})

export type LicenseeParam = Static<typeof LicenseeParamSchema>

export const LicenseeResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: LicenseeSchema },
  { ref: 'LicenseeResponse' },
)

export type LicenseeResponse = Static<typeof LicenseeResponseSchema>

export const LicenseesResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Object(
      {
        hasMore: Type.Optional(
          Type.Boolean({
            description:
              'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
          }),
        ),
        licensees: Type.Optional(Type.Array(LicenseeSchema)),
      },
      { description: 'List of licensees' },
    ),
  },
  { ref: 'LicenseesResponse' },
)

export type LicenseesResponse = Static<typeof LicenseesResponseSchema>

export const LimitParamSchema = Type.Optional(
  Type.Integer({
    ref: 'LimitParam',
    minimum: 1,
    maximum: 100,
    description:
      'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
    examples: [5],
    default: 10,
  }),
)

export type LimitParam = Static<typeof LimitParamSchema>

export const NotFoundResponseSchema = Type.Intersect(
  [
    ErrorResponseSchema,
    Type.Object({
      code: Type.Integer({ description: '`404X` type error response code' }),
      message: Type.String({ description: 'Resource not found error description' }),
    }),
  ],
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const PageParamSchema = Type.Optional(
  Type.Integer({
    ref: 'PageParam',
    minimum: 0,
    description:
      '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
    examples: [0],
    default: 0,
  }),
)

export type PageParam = Static<typeof PageParamSchema>

export const PhoneNumberSchema = Type.Object(
  {
    country: Type.String({ description: 'Full country name', examples: ['United Kingdom'] }),
    current_carrier: CarrierSchema,
    international_format: Type.String({
      description: 'Phone number formatted to international standard',
      examples: ['442071128019'],
    }),
    iso_country: Type.String({
      description: 'Country code in 3 letter ISO format',
      examples: ['GBR'],
    }),
    iso_country_2: Type.String({
      description: 'Country code in 2 letter ISO format',
      examples: ['GB'],
    }),
    national_format: Type.String({
      description: 'Phone number formatted to local standard',
      examples: ['020 7112 8019'],
    }),
    original_carrier: CarrierSchema,
    valid: Type.Literal(true),
  },
  { ref: 'PhoneNumber' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhoneNumberResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([PhoneNumberSchema, InvalidPhoneNumberSchema]),
  },
  { ref: 'PhoneNumberResponse' },
)

export type PhoneNumberResponse = Static<typeof PhoneNumberResponseSchema>

export const PlaceCountryIsoSchema = Type.String({
  ref: 'place_country_iso',
  description: '  3 letter country code (ISO 3166-1)\n',
  examples: ['GBR'],
})

export type PlaceCountryIso = Static<typeof PlaceCountryIsoSchema>

export const PlaceDescriptiveNameSchema = Type.String({
  ref: 'place_descriptive_name',
  description: 'Longer form description of the place.\n',
  examples: ['London, United Kingdom'],
})

export type PlaceDescriptiveName = Static<typeof PlaceDescriptiveNameSchema>

export const PlaceNameSchema = Type.String({
  ref: 'place_name',
  description: 'Place name\n',
  examples: ['London'],
})

export type PlaceName = Static<typeof PlaceNameSchema>

export const PlaceSchema = Type.Object(
  {
    country_iso: PlaceCountryIsoSchema,
    dataset: Type.Literal('geonames', {
      description: 'Indicates the provenance of a place.\n\n  - `geonames` GeoNames place',
    }),
    descriptive_name: PlaceDescriptiveNameSchema,
    id: Type.String({
      description: 'Global unique internally generated identifier for a place',
      examples: ['geonames_5353'],
    }),
    language: LanguageSchema,
    latitude: LatitudeSchema,
    longitude: LongitudeSchema,
    name: PlaceNameSchema,
    native: Type.Optional(
      Type.Union([GeonamesPlaceSchema], { description: 'Native representation of a place' }),
    ),
  },
  { ref: 'Place', description: 'Represents a geographical place' },
)

export type Place = Static<typeof PlaceSchema>

export const PlaceIdSchema = Type.String({
  ref: 'place_id',
  description: 'Unique identifier for place\n',
  examples: ['geonames_5324'],
})

export type PlaceId = Static<typeof PlaceIdSchema>

export const PlaceSuggestionSchema = Type.Object(
  {
    country_iso: PlaceCountryIsoSchema,
    descriptive_name: PlaceDescriptiveNameSchema,
    id: PlaceIdSchema,
    name: PlaceNameSchema,
  },
  {
    ref: 'PlaceSuggestion',
    description: 'Represents a possible place given an autocomplete query.\n',
  },
)

export type PlaceSuggestion = Static<typeof PlaceSuggestionSchema>

export const PlaceResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Object({
      hits: Type.Array(Type.Union([PlaceSuggestionSchema]), {
        description: 'List of up to 10 matching places\n',
      }),
    }),
  },
  { ref: 'PlaceResponse' },
)

export type PlaceResponse = Static<typeof PlaceResponseSchema>

export const PostTownParamSchema = Type.String({
  ref: 'PostTownParam',
  description: 'Filter by town. ',
  examples: ['London'],
})

export type PostTownParam = Static<typeof PostTownParamSchema>

export const PostcodeAreaParamSchema = Type.String({
  ref: 'PostcodeAreaParam',
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
  examples: ['SW'],
})

export type PostcodeAreaParam = Static<typeof PostcodeAreaParamSchema>

export const PostcodeNotFoundResponseSchema = Type.Object(
  {
    code: Type.Literal(4040),
    message: Type.Literal('Postcode not found'),
    suggestions: Type.Array(Type.String({ examples: ['SN13 0SF'] }), {
      description: 'A list of alternate nearest matching postcodes you can try',
    }),
  },
  { ref: 'PostcodeNotFoundResponse' },
)

export type PostcodeNotFoundResponse = Static<typeof PostcodeNotFoundResponseSchema>

export const PostcodeOutwardParamSchema = Type.String({
  ref: 'PostcodeOutwardParam',
  description: 'Filter by outward code.',
  examples: ['1AA'],
})

export type PostcodeOutwardParam = Static<typeof PostcodeOutwardParamSchema>

export const PostcodeParamSchema = Type.String({
  ref: 'PostcodeParam',
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
  examples: ['SW1A 2AA'],
})

export type PostcodeParam = Static<typeof PostcodeParamSchema>

export const PostcodeResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Array(
      Type.Union([
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
        GbrGlobalAddressSchema,
      ]),
      {
        description:
          'All addresses listed at the postcode.\n\nIf Eircode is enabled, addreses for the Republic of Ireland will be returned in the English format.\n',
      },
    ),
  },
  { ref: 'PostcodeResponse' },
)

export type PostcodeResponse = Static<typeof PostcodeResponseSchema>

export const PostcodeSectorParamSchema = Type.String({
  ref: 'PostcodeSectorParam',
  description:
    'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
  examples: ['SW1A 2'],
})

export type PostcodeSectorParam = Static<typeof PostcodeSectorParamSchema>

export const PostcodeTypeParamSchema = Type.String({
  ref: 'PostcodeTypeParam',
  description:
    'Filter by Postcode Type. Useful for separating organisational and residential addresses',
  examples: ['L'],
})

export type PostcodeTypeParam = Static<typeof PostcodeTypeParamSchema>

export const RateLimitedResponseSchema = Type.Intersect(
  [
    ErrorResponseSchema,
    Type.Object({
      code: Type.Integer({ description: '`429X` type error response code' }),
      message: Type.String({ description: 'Request is being rate limited' }),
    }),
  ],
  { ref: 'RateLimitedResponse' },
)

export type RateLimitedResponse = Static<typeof RateLimitedResponseSchema>

export const ResolvePlaceResponseSchema = Type.Object(
  { code: Type.Literal(2000), message: Type.Literal('Success'), result: Type.Union([PlaceSchema]) },
  { ref: 'ResolvePlaceResponse' },
)

export type ResolvePlaceResponse = Static<typeof ResolvePlaceResponseSchema>

export const SmallUserParamSchema = Type.String({
  ref: 'SmallUserParam',
  description:
    'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
  examples: ['Y'],
})

export type SmallUserParam = Static<typeof SmallUserParamSchema>

export const StartParamSchema = Type.Integer({
  ref: 'StartParam',
  description:
    'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
  examples: [1418556452651],
})

export type StartParam = Static<typeof StartParamSchema>

export const TagsParamSchema = Type.String({
  ref: 'TagsParam',
  description:
    'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
  examples: ['foo,bar'],
})

export type TagsParam = Static<typeof TagsParamSchema>

export const UDPRNResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([PafAddressSchema, NybAddressSchema]),
  },
  { ref: 'UDPRNResponse' },
)

export type UDPRNResponse = Static<typeof UDPRNResponseSchema>

export const UMPRNResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([MrAddressSchema]),
  },
  { ref: 'UMPRNResponse' },
)

export type UMPRNResponse = Static<typeof UMPRNResponseSchema>

export const UPRNParamSchema = Type.Integer({
  ref: 'UPRNParam',
  description:
    'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
  examples: ['100023336956'],
})

export type UPRNParam = Static<typeof UPRNParamSchema>

export const UnauthorizedResponseSchema = Type.Intersect(
  [
    ErrorResponseSchema,
    Type.Object({
      code: Type.Integer({ description: '`401X` type error response code' }),
      message: Type.String({ description: 'Unauthorized request error description' }),
    }),
  ],
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UsaGlobalAddressSchema = Type.Object(
  {
    address_secondary_abbreviation: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    base_alternate_code: Type.Literal('', { description: 'Not available for non-US addresses' }),
    building_or_firm_name: Type.Literal('', { description: 'Not available for non-US addresses' }),
    carrier_route_id: Type.Literal('', { description: 'Not available for non-US addresses' }),
    carrier_route_rate_sortation: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    city: Type.String({ description: 'City name' }),
    city_abbreviation: Type.String({ description: 'City name abbreviation (if available)' }),
    city_state_mailing_name_indicator: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    city_state_name_facility_code: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    congressional_district_number: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: Type.String({ description: 'County name' }),
    county_number: Type.Literal('', { description: 'Not available for non-US addresses' }),
    dataset: DatasetSchema,
    finance_number: Type.Literal('', { description: 'Not available for non-US addresses' }),
    government_building_indicator: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    id: IDSchema,
    lacs_status_indicator: Type.Literal('', { description: 'Not available for non-US addresses' }),
    language: LanguageSchema,
    last_line: Type.Literal('', { description: 'Not available for non-US addresses' }),
    line_1: Type.String({ description: 'First line of address' }),
    line_2: Type.String({ description: 'Second line of address' }),
    municipality_city_state_key: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    native: Type.Union(
      [
        EcadAddressSchema,
        EcafAddressSchema,
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
      ],
      { description: 'The native representation of a non-US address' },
    ),
    plus_4_code: Type.Literal('', { description: 'Not available for non-US addresses' }),
    preferred_city: Type.Literal('', { description: 'Not available for non-US addresses' }),
    preferred_last_line_city_state_key: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    primary_number: Type.Literal('', { description: 'Not available for non-US addresses' }),
    record_type_code: Type.Literal('', { description: 'Not available for non-US addresses' }),
    secondary_number: Type.Literal('', { description: 'Not available for non-US addresses' }),
    state: Type.String({ description: 'State or province' }),
    state_abbreviation: Type.String({ description: 'Code of state or province (if available)' }),
    street_name: Type.Literal('', { description: 'Not available for non-US addresses' }),
    street_post_directional_abbreviation: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    street_pre_directional_abbreviation: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    street_suffix_abbreviation: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    update_key_number: Type.Literal('', { description: 'Not available for non-US addresses' }),
    urbanization_city_state_key: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    zip_classification_code: Type.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    zip_code: Type.String({ description: 'Partial postcode of address' }),
    zip_plus_4_code: Type.String({ description: 'Full postal code of address' }),
  },
  { ref: 'UsaGlobalAddress', description: 'Global (non-US) Address in the US address format' },
)

export type UsaGlobalAddress = Static<typeof UsaGlobalAddressSchema>

export const UsaResolveAddressResponseSchema = Type.Object(
  {
    code: Type.Literal(2000),
    message: Type.Literal('Success'),
    result: Type.Union([UspsAddressSchema, UsaGlobalAddressSchema]),
  },
  { ref: 'UsaResolveAddressResponse' },
)

export type UsaResolveAddressResponse = Static<typeof UsaResolveAddressResponseSchema>

export const UserTokenParamSchema = Type.String({
  ref: 'UserTokenParam',
  description:
    'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
  examples: ['uk_B59ScW1p1HHouf1VqclEPZUx'],
})

export type UserTokenParam = Static<typeof UserTokenParamSchema>

export const EcadSchema = EcadAddressSchema

export type Ecad = Static<typeof EcadSchema>

export const EcafSchema = EcafAddressSchema

export type Ecaf = Static<typeof EcafSchema>

export const GeonamesSchema = GeonamesPlaceSchema

export type Geonames = Static<typeof GeonamesSchema>
