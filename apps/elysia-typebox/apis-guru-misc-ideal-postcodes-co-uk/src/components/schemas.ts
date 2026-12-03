import { t } from 'elysia'

export const AddressLatitudeParamSchema = t.Number({
  format: 'float',
  minimum: -90,
  maximum: 90,
  example: 51.503541,
  title: 'Latitude',
  description:
    'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
})

export const AddressLongitudeParamSchema = t.Number({
  format: 'float',
  minimum: -90,
  maximum: 90,
  example: -0.12767,
  title: 'Longitude',
  description:
    'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
})

export const PafAdministrativeCountySchema = t.String({
  example: '',
  title: 'Administrative County',
  description:
    'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
})

export const PafBuildingNameSchema = t.String({
  maxLength: 50,
  example: '',
  title: 'Building Name',
  description:
    'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
})

export const PafBuildingNumberSchema = t.String({
  maxLength: 4,
  example: '10',
  title: 'Building Number',
  description: 'Number to identify premise on a thoroughfare or dependant thoroughfare.',
})

export const PafCountrySchema = t.String({
  example: 'England',
  title: 'Country',
  description: '  Full country names (ISO 3166)\n',
})

export const PafCountryIsoSchema = t.String({
  title: 'ISO Country Code (3)',
  description: '  3 letter country code (ISO 3166-1)\n',
})

export const PafCountryIso2Schema = t.String({
  title: 'ISO Country Code (2)',
  description: ' 2 letter country code (ISO 3166-1)\n',
})

export const PafCountySchema = t.String({
  example: 'London',
  title: 'County',
  description:
    'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
})

export const PafDatasetSchema = t.String({
  title: 'Dataset',
  description: 'Indicates the provenance of an address',
})

export const PafDeliveryPointSuffixSchema = t.String({
  example: '1A',
  title: 'Delivery Point Suffix',
  description:
    "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
})

export const PafDepartmentNameSchema = t.String({
  maxLength: 60,
  example: '',
  title: 'Department Name',
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation.',
})

export const PafDependantLocalitySchema = t.String({
  maxLength: 35,
  example: '',
  title: 'Dependant Locality',
  description:
    'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
})

export const PafDependantThoroughfareSchema = t.String({
  maxLength: 80,
  example: '',
  title: 'Dependant Thoroughfare',
  description:
    'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
})

export const PafDistrictSchema = t.String({
  example: 'Westminster',
  title: 'District',
  description: 'The current district/unitary authority to which the postcode has been assigned.',
})

export const PafDoubleDependantLocalitySchema = t.String({
  maxLength: 35,
  example: '',
  title: 'Double Dependant Locality',
  description:
    'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
})

export const EastingsSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({
      minimum: 0,
      maximum: 999999,
      example: 9382,
      description: 'Metres offset east from origin',
    }),
  ],
  {
    title: 'Eastings',
    description:
      'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
  },
)

export const IDSchema = t.String({
  example: 'paf_8387729',
  title: 'ID',
  description: 'Global unique internally generated identifier for an address',
})

export const PafLanguageSchema = t.String({
  title: 'Language',
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export const LatitudeSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({ minimum: -90, maximum: 90, example: 52.938278, description: 'Represents latitude' }),
  ],
  {
    title: 'Longitude',
    description:
      'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
  },
)

export const PafLine1Schema = t.String({
  example: 'Prime Minister &amp; First Lord of Treasury',
  title: 'Line 1',
  description:
    'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
})

export const PafLine2Schema = t.String({
  example: '10 Downing Street',
  title: 'Line 2',
  description:
    'Second Address Line. Often contains thoroughfare and locality information. May be empty',
})

export const PafLine3Schema = t.String({
  example: '',
  title: 'Line 3',
  description: 'Third address line. May be empty.',
})

export const LongitudeSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({
      minimum: -180,
      maximum: 180,
      example: 0.002823,
      description: 'Represents longitude',
    }),
  ],
  {
    title: 'Longitude',
    description:
      'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
  },
)

export const NorthingsSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({
      minimum: 0,
      maximum: 999999,
      example: 123932,
      description: 'Metres offset north from origin',
    }),
  ],
  {
    title: 'Northings',
    description:
      'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
  },
)

export const PafOrganisationNameSchema = t.String({
  maxLength: 60,
  example: 'Prime Minister &amp; First Lord Of The Treasury',
  title: 'Organisation Name',
  description:
    'Used to supplment Organisation Name to identify a deparment within the organisation',
})

export const PafPoboxSchema = t.String({
  maxLength: 6,
  example: '100',
  title: 'PO Box',
  description:
    'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
})

export const PafPostTownSchema = t.String({
  maxLength: 30,
  example: 'London',
  title: 'Post Town',
  description:
    'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
})

export const PafPostalCountySchema = t.String({
  example: 'London',
  title: 'Postal County',
  description:
    'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
})

export const PafPostcodeSchema = t.String({
  minLength: 6,
  maxLength: 8,
  example: 'SW1A 2AA',
  title: 'Postcode',
  description: 'Correctly formatted postcode. Capitalised and spaced.',
})

export const PafPostcodeInwardSchema = t.String({
  minLength: 3,
  maxLength: 3,
  example: '2AA',
  title: 'Postcode Inward',
  description:
    'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
})

export const PafPostcodeOutwardSchema = t.String({
  minLength: 2,
  maxLength: 4,
  example: 'SW1A',
  title: 'Postcode Outward',
  description:
    'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
})

export const PafPostcodeTypeSchema = t.UnionEnum(['S', 'L'], {
  title: 'Postcode Type',
  description:
    "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
  default: undefined,
})

export const PafPremiseSchema = t.String({
  maxLength: 84,
  example: '10',
  title: 'Premise',
  description:
    "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
})

export const PafSuOrganisationIndicatorSchema = t.String({
  example: 'Y',
  title: 'Small User Organisation Indicator',
  description:
    "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
})

export const PafSubBuildingNameSchema = t.String({
  maxLength: 30,
  example: 'Flat 1',
  title: 'Sub-Building Name',
  description:
    'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
})

export const PafThoroughfareSchema = t.String({
  maxLength: 80,
  example: 'Downing Street',
  title: 'Thoroughfare',
  description:
    'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
})

export const PafTraditionalCountySchema = t.String({
  example: 'Greater London',
  title: 'Traditional County',
  description:
    'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
})

export const PafUdprnSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 23747771,
  title: 'Unique Delivery Point Reference Number (UDPRN)',
  description:
    'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
})

export const PafUmprnSchema = t.Union(
  [
    t.String({ description: 'If premise is not multiple occupancy, this will be an empty string' }),
    t.Number({
      minimum: 0,
      maximum: 99999999,
      example: 983729,
      description: 'If premise is multiple occupancy, this will be an integer',
    }),
  ],
  {
    title: 'UMPRN',
    description:
      'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
  },
)

export const PafUprnSchema = t.String({
  title: 'Unique Property Reference Number',
  description:
    'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
})

export const PafWardSchema = t.String({
  example: "St. James'",
  title: 'Ward',
  description:
    'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
})

export const PafBaseSchema = t.Object({
  administrative_county: PafAdministrativeCountySchema,
  building_name: PafBuildingNameSchema,
  building_number: PafBuildingNumberSchema,
  country: PafCountrySchema,
  country_iso: PafCountryIsoSchema,
  country_iso_2: PafCountryIso2Schema,
  county: PafCountySchema,
  county_code: t.String({
    example: '',
    title: 'County Code',
    description: 'Short code representing the county or province. May be empty (`""`)',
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

export const PafAddressSchema = t.Intersect(
  [
    PafBaseSchema,
    t.Object({
      country: t.Optional(
        t.UnionEnum(
          ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Jersey', 'Guernsey', 'Isle of Man'],
          { default: undefined },
        ),
      ),
      country_iso: t.Optional(t.UnionEnum(['GBR', 'IMN', 'JEY', 'GGY'], { default: undefined })),
      country_iso_2: t.Optional(t.UnionEnum(['GB', 'IM', 'JE', 'GG'], { default: undefined })),
      dataset: t.Optional(t.Literal('paf')),
      language: t.Optional(t.Literal('en')),
    }),
  ],
  {
    title: 'Postcode Address File Address',
    description:
      'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
  },
)

export const MrAddressSchema = t.Intersect(
  [
    PafBaseSchema,
    t.Object({
      country: t.Optional(
        t.UnionEnum(
          ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Jersey', 'Guernsey', 'Isle of Man'],
          { default: undefined },
        ),
      ),
      country_iso: t.Optional(t.UnionEnum(['GBR', 'IMN', 'JEY', 'GGY'], { default: undefined })),
      country_iso_2: t.Optional(t.UnionEnum(['GB', 'IM', 'JE', 'GG'], { default: undefined })),
      dataset: t.Optional(t.Literal('mr')),
      language: t.Optional(t.Literal('en')),
    }),
  ],
  {
    title: 'Multiple Residence Address',
    description:
      'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
  },
)

export const NybAddressSchema = t.Intersect(
  [
    PafBaseSchema,
    t.Object({
      country: t.Optional(
        t.UnionEnum(
          ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Jersey', 'Guernsey', 'Isle of Man'],
          { default: undefined },
        ),
      ),
      country_iso: t.Optional(t.UnionEnum(['GBR', 'IMN', 'JEY', 'GGY'], { default: undefined })),
      country_iso_2: t.Optional(t.UnionEnum(['GB', 'IM', 'JE', 'GG'], { default: undefined })),
      dataset: t.Optional(t.Literal('nyb')),
      language: t.Optional(t.Literal('en')),
    }),
  ],
  {
    title: 'Not Yet Built Address',
    description:
      'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
  },
)

export const WelshPafAddressSchema = t.Intersect(
  [
    PafBaseSchema,
    t.Object({
      country: t.Optional(t.Literal('Wales')),
      country_iso: t.Optional(t.Literal('GBR')),
      country_iso_2: t.Optional(t.Literal('GB')),
      dataset: t.Optional(t.Literal('pafw')),
      language: t.Optional(t.Literal('cy')),
    }),
  ],
  { title: 'Welsh PAF Address', description: 'Welsh language alternative for a PAF Address' },
)

export const PafAliasAddressSchema = t.Intersect(
  [
    PafBaseSchema,
    t.Object({
      country: t.Optional(
        t.UnionEnum(
          ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Jersey', 'Guernsey', 'Isle of Man'],
          { default: undefined },
        ),
      ),
      country_iso: t.Optional(t.UnionEnum(['GBR', 'IMN', 'JEY', 'GGY'], { default: undefined })),
      country_iso_2: t.Optional(t.UnionEnum(['GB', 'IM', 'JE', 'GG'], { default: undefined })),
      dataset: t.Optional(t.Literal('pafa')),
      language: t.Optional(t.Literal('en')),
    }),
  ],
  {
    title: 'PAF Alias Address',
    description:
      'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
  },
)

export const AddressResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Object({
      hits: t.Array(
        t.Union([
          PafAddressSchema,
          MrAddressSchema,
          NybAddressSchema,
          WelshPafAddressSchema,
          PafAliasAddressSchema,
        ]),
        { description: 'List of matching addresses\n' },
      ),
      limit: t.Integer({ format: 'int32', minimum: 0, maximum: 100, example: 10, default: 10 }),
      page: t.Integer({ format: 'int32', minimum: 0, maximum: 10, example: 0, default: 0 }),
      total: t.Integer({ format: 'int32', minimum: 0, maximum: 10000 }),
    }),
  },
  { title: 'Address Search Response' },
)

export const AddressSuggestionSchema = t.Object(
  {
    id: IDSchema,
    suggestion: t.String({
      example: 'Flat 6, 12 Roskear, Camborne, TR14',
      description: 'Address Suggestion to be displayed to the user',
    }),
    urls: t.Object({}),
  },
  {
    title: 'Address Suggestion',
    description: 'Represents an address suggestion for any address in the world',
  },
)

export const ContextSchema = t.String({
  title: 'Context',
  description: 'Limits search results within a geographical boundary or country.',
})

export const NoContextSchema = t.Literal('', {
  title: 'No Context Provided',
  description: 'Empty string if no context is provided or key check has failed',
})

export const AvailableContextsSchema = t.Array(
  t.Object({
    description: t.String({
      example: 'United States',
      description: 'Country descriptor to show in Address Finder\n',
    }),
    emoji: t.String({ example: '🇺🇸', description: 'Emoji text icon' }),
    iso_2: t.String({ example: 'US', description: '2 letter ISO code' }),
    iso_3: t.String({ example: 'USA', description: '3 letter ISO code' }),
    rgeo: t.Boolean({
      example: true,
      description: 'Indicates availability of reverse geolocation search\n',
    }),
  }),
  { title: 'Available Contexts', description: 'A list of available contexts for a key' },
)

export const ApiKeySchema = t.Object(
  {
    available: t.Boolean({
      example: true,
      description:
        'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
    }),
    context: t.Union([ContextSchema, NoContextSchema], {
      description:
        'Returns current context if it is in the list of available contexts for this key.\n',
    }),
    contexts: AvailableContextsSchema,
  },
  { title: 'Key' },
)

export const ApiKeyAutomatedTopupSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description: 'Indicates whether automated top-ups are enabled',
    }),
  },
  { title: 'API Key Automated Topup', description: 'Automated topup status' },
)

export const ApiKeyCurrentPurchaseSchema = t.Object(
  {
    consumed: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 121,
      description: 'Number of consumed lookups off this purchase.',
    }),
    expires: t.String({
      example: '2022-01-06T11:41:27.092Z',
      description:
        '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
    }),
    purchased: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 20000,
      description: 'Number of procured lookups from this purchase.',
    }),
  },
  { title: 'API Key Batch Purchase' },
)

export const ApiKeyDailyLimitSchema = t.Object(
  {
    consumed: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 288,
      description: 'Number of lookups performed today which count towards your daily limit.',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 1000,
      description:
        '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
    }),
  },
  { title: 'API Key Daily Limit' },
)

export const ApiKeyDatasetsSchema = t.Object(
  {
    ecad: t.Boolean({ example: false, description: 'IE Address File. Eircode Address Database' }),
    ecaf: t.Boolean({ example: false, description: 'IE Base Address File. Eircode Address File' }),
    herewe: t.Optional(t.Boolean({ example: true, description: 'Western Europe Address File' })),
    mr: t.Boolean({ example: true, description: 'UK Multiple Residence Dataset' }),
    nyb: t.Boolean({ example: false, description: 'UK Not Yet Built Dataset' }),
    paf: t.Boolean({ example: true, description: 'UK Main Address File (Postcode Address File)' }),
    pafa: t.Boolean({ example: false, description: 'UK Property Alias dataset' }),
    pafw: t.Boolean({ example: false, description: 'UK Welsh Language Dataset' }),
    usps: t.Boolean({ example: true, description: 'US Address Dataset' }),
  },
  {
    title: 'API Key Dataset Availability',
    description:
      'Indicates which datasets are available and added by default to the address responses',
  },
)

export const ApiKeyIndividualLimitSchema = t.Object(
  {
    limit: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 30,
      description:
        '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
    }),
  },
  { title: 'API Key Individual Limit' },
)

export const ApiKeyNotificationsSchema = t.Object(
  {
    emails: t.Array(t.String({ example: 'person@example.com' }), {
      description:
        'A list of email addresses designated by you to receive notifications about this key.',
    }),
    enabled: t.Boolean({ description: 'Indicates whether email notifications are enabled.' }),
  },
  { title: 'API Key Notifications' },
)

export const ApiKeyDetailsSchema = t.Object(
  {
    allowed_urls: t.Array(t.String(), {
      description: 'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
    }),
    automated_topups: ApiKeyAutomatedTopupSchema,
    current_purchases: t.Array(ApiKeyCurrentPurchaseSchema, {
      description: 'Current balance purchases attached to key.',
    }),
    daily_limit: ApiKeyDailyLimitSchema,
    datasets: t.Optional(ApiKeyDatasetsSchema),
    individual_limit: ApiKeyIndividualLimitSchema,
    lookups_remaining: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 19889,
    }),
    notifications: t.Optional(ApiKeyNotificationsSchema),
  },
  { title: 'API Key Details' },
)

export const ApiKeyDetailsResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: ApiKeyDetailsSchema },
  { title: 'API Key Details Response' },
)

export const ApiKeyParamSchema = t.String({
  example: 'ak_test',
  title: 'API Key',
  description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
})

export const ApiKeyResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: ApiKeySchema },
  { title: 'API Key Response' },
)

export const KeyUsageResultSchema = t.Object(
  {
    dailyCount: t.Array(
      t.Object({
        count: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 132,
        }),
        date: t.String({ example: '2015-01-22T00:00:00.000Z' }),
      }),
      {
        description:
          'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
      },
    ),
    end: t.String({
      example: '2015-01-23T15:08:06.609Z',
      description: 'End date in ISO 8601 format.',
    }),
    start: t.String({
      example: '2015-01-22T15:08:06.609Z',
      description: 'Start date in ISO 8601 format.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 132,
      description: 'Total of paid lookups performed in specified period.',
    }),
  },
  { title: 'Key Usage' },
)

export const ApiKeyUsageResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: KeyUsageResultSchema },
  { title: 'Key Usage Response' },
)

export const UkAddressSuggestionSchema = t.Object(
  {
    id: IDSchema,
    suggestion: t.String({
      example: 'Flat 6, 12 Roskear, Camborne, TR14',
      description: 'Address suggestion for a given query.',
    }),
    udprn: PafUdprnSchema,
    umprn: t.Optional(
      t.Number({
        format: 'int32',
        example: 51103417,
        description:
          'Optionally returned field, representing the UMPRN of a Multiple Residence household',
      }),
    ),
    urls: t.Object({
      udprn: t.String({
        example: '/v1/udprn/50985827',
        description:
          'URL to retrieve the entire details for a given address suggestion by the UDPRN',
      }),
      umprn: t.Optional(
        t.String({
          example: '/v1/umprn/51103417',
          description:
            'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
        }),
      ),
    }),
  },
  {
    title: 'UK Address Suggestion',
    description:
      "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
  },
)

export const AutocompleteResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Object({
      hits: t.Array(t.Union([AddressSuggestionSchema, UkAddressSuggestionSchema])),
    }),
  },
  { title: 'Address Autocomplete Response' },
)

export const ErrorResponseSchema = t.Object(
  {
    code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
    }),
    message: t.String({
      description: 'Human readable error message supplied with every error response.',
    }),
  },
  { title: 'Basic Error Response' },
)

export const BadRequestResponseSchema = t.Intersect(
  [
    ErrorResponseSchema,
    t.Object({
      code: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '`400X` type error response code',
      }),
      errors: t.Optional(
        t.Array(
          t.Object({
            errorCode: t.Optional(t.String({ example: 'required.openapi.validation' })),
            message: t.String({
              example: "should have required property 'type'",
              description: 'Indicates location of error in request query or URL parameter',
            }),
            path: t.String({
              example: '.query.type',
              description: 'Indicates location of error in request query or URL parameter',
            }),
          }),
        ),
      ),
      message: t.String({ description: 'Bad request error description' }),
    }),
  ],
  { title: 'Bad Request Error Response' },
)

export const BiasCountryIsoParamSchema = t.String({
  example: 'GBR',
  title: 'Country',
  description:
    'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
})

export const BiasCountryParamSchema = t.String({
  title: 'Bias Country',
  description:
    'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
})

export const BiasIpParamSchema = t.Literal('true', {
  example: 'true',
  title: 'Bias query by Geolocation of IP',
  description:
    'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
})

export const BiasLonLatParamSchema = t.String({
  example: '-2.095,57.15,100',
  title: 'Bias Lon/Lat',
  description:
    'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
})

export const BiasPostcodeAreaParamSchema = t.String({
  example: 'The postcode area of SW1A 2AA and N1 6RT are SW and N respectively',
  title: 'Bias Postcode Area',
  description: 'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
})

export const BiasPostcodeOutwardParamSchema = t.String({
  title: 'Bias Postcode Outward',
  description: 'Bias by outward code',
})

export const BiasPostcodeParamSchema = t.String({
  example: '/addresses?postcode=SW1A2AA&q=10',
  title: 'Bias Postcode',
  description:
    'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
})

export const BiasPostcodeSectorParamSchema = t.String({
  example: 'SW1A 2AA is SW1A 2',
  title: 'Bias Postcode Sector',
  description: 'Bias by postcode sector, the outward code plus first numeric of the inward code.',
})

export const BiasPosttownParamSchema = t.String({
  title: 'Bias Post Town',
  description: 'Bias by town.',
})

export const BiasThoroughfareParamSchema = t.String({
  title: 'Bias Thoroughfare',
  description: 'Bias by street name.',
})

export const BoxParamSchema = t.String({
  example: '2.095,57.15,-2.096,57.14',
  title: 'Box',
  description:
    'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
})

export const CarrierSchema = t.Union([
  t.Object(
    {
      country: t.Union([
        t.String({
          example: 'GB',
          title: 'Country ISO Alpha-2 Code',
          description: 'Country that number is associated with. In ISO 3166-1 alpha-2 format.',
        }),
        t.Null(),
      ]),
      name: t.Union([
        t.String({
          example: 'BT Group',
          title: 'Name',
          description: 'The full name of the carrier that number is associated with.',
        }),
        t.Null(),
      ]),
      network_code: t.Union([
        t.String({
          example: '234',
          title: 'Network Code',
          description:
            'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
        }),
        t.Null(),
      ]),
      network_type: t.Union([
        t.UnionEnum(
          [
            'mobile',
            'landline',
            'landline_premium',
            'landline_tollfree',
            'virtual',
            'unknown',
            'pager',
          ],
          {
            title: 'Network Type',
            description: 'Type of network that number is associated with.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    },
    { title: 'Carrier Object' },
  ),
  t.Null(),
])

export const GbrCleanseMatchSchema = t.Object(
  {
    confidence: t.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
    }),
    count: t.Number({
      minimum: 0,
      maximum: 10,
      description:
        'The number of addresses we matched to the input. We return the closest match by default.\n',
    }),
    fit: t.Number({
      minimum: 0,
      maximum: 1,
      description:
        'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
    }),
    locality_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the locality',
      default: undefined,
    }),
    match: t.Union(
      [
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
      ],
      { description: 'Nearest matching address' },
    ),
    organisation_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the organisation',
      default: undefined,
    }),
    post_town_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the post_town',
      default: undefined,
    }),
    postcode_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the postcode',
      default: undefined,
    }),
    premise_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the premise',
      default: undefined,
    }),
    query: t.String({ description: 'Originally submitted query' }),
    thoroughfare_match: t.UnionEnum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'], {
      description: 'Match indicator for the street',
      default: undefined,
    }),
  },
  { title: 'Address Match' },
)

export const GbrCleanseNoMatchSchema = t.Object(
  {
    confidence: t.Literal(0, { description: '' }),
    count: t.Literal(0, { description: '' }),
    fit: t.Literal(0, { description: '' }),
    locality_match: t.Literal('NO_MATCH', { description: '' }),
    match: t.Union([t.Null({ description: 'Nearest matching address' }), t.Null()]),
    organisation_match: t.Literal('NO_MATCH', { description: '' }),
    post_town_match: t.Literal('NO_MATCH', { description: '' }),
    postcode_match: t.Literal('NO_MATCH', { description: '' }),
    premise_match: t.Literal('NO_MATCH', { description: '' }),
    query: t.String({ description: 'Originally submitted query' }),
    thoroughfare_match: t.Literal('NO_MATCH', { description: '' }),
  },
  { title: 'No Address Match' },
)

export const CleanseResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([GbrCleanseMatchSchema, GbrCleanseNoMatchSchema]),
  },
  { title: 'Address Cleanse Response' },
)

export const ConfigSchema = t.Object(
  {
    createdAt: t.String({
      example: '2016-01-21T17:14:49.971Z',
      description: 'Timestamp for when the config was updated',
    }),
    name: t.String({
      example: 'woocommerce',
      description: 'A unique name to identify the configuration payload',
    }),
    payload: t.String({
      example: '{\n  "removeOrganisation": false\n}\n',
      description: 'A serialised payload of up to `4096` characters',
    }),
    updatedAt: t.String({
      example: '2016-01-21T17:14:49.971Z',
      description: 'Timestamp for when the config was created',
    }),
  },
  { title: 'Config Object' },
)

export const ConfigNewParamSchema = t.Object(
  {
    name: t.String({
      example: 'woocommerce',
      description: 'A unique name to identify the configuration payload',
    }),
    payload: t.String({
      example: '{\n  "removeOrganisation": false\n}\n',
      description: 'A serialised payload of up to `4096` characters',
    }),
  },
  { title: 'New Config Object', description: 'Required configuration object parameters' },
)

export const ConfigParamSchema = t.String({
  example: 'idpc-be',
  title: 'Configuration Name',
  description: 'User provided configuration object name',
})

export const ConfigResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: ConfigSchema },
  { title: 'Config Response' },
)

export const ConfigUpdateParamSchema = t.Object(
  {
    payload: t.Optional(
      t.String({
        example: '{\n  "removeOrganisation": false\n}\n',
        description: 'A serialised payload of up to `4096` characters',
      }),
    ),
  },
  { title: 'Update Config Object', description: 'Config object update parameters' },
)

export const ConfigsResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Object({ configs: t.Array(ConfigSchema) }, { description: 'List of configurations' }),
  },
  { title: 'Config List Response' },
)

export const CountrySchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'England',
    title: 'Country',
    description: '  Full country names (ISO 3166)\n',
    default: undefined,
  },
)

export const CountryISOSchema = t.UnionEnum(
  ['GBR', 'IMN', 'JEY', 'GGY', 'USA', 'PRI', 'GUM', 'IRL'],
  {
    title: 'ISO Country Code (3)',
    description: '  3 letter country code (ISO 3166-1)\n',
    default: undefined,
  },
)

export const CountryISO2Schema = t.UnionEnum(['GB', 'IM', 'JE', 'GG', 'US', 'PR', 'GU', 'IE'], {
  title: 'ISO Country Code (2)',
  description: ' 2 letter country code (ISO 3166-1)\n',
  default: undefined,
})

export const CountryIsoParamSchema = t.String({
  example: 'GBR',
  title: 'Country',
  description:
    'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
})

export const CountryParamSchema = t.String({
  example: 'England',
  title: 'Country',
  description:
    'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
})

export const DatasetSchema = t.UnionEnum(
  ['paf', 'pafw', 'pafa', 'mr', 'nyb', 'usps', 'ecaf', 'ecad'],
  {
    title: 'Dataset',
    description:
      'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
    default: undefined,
  },
)

export const EircBaseSchema = t.Object({
  address_reference: t.String({
    minLength: 0,
    maxLength: 16,
    description:
      'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
  }),
  building_group: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'Marrian Terrace',
    description:
      'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
  }),
  building_name: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'Rose Cottage',
    description:
      'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
  }),
  building_number: t.String({
    minLength: 0,
    maxLength: 40,
    example: 22,
    description:
      "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
  }),
  country: t.Literal('Ireland', { description: '  Full country names (ISO 3166)\n' }),
  country_iso: t.Literal('IRL', { description: '  3 letter country code (ISO 3166-1)\n' }),
  country_iso_2: t.Literal('IE', { description: ' 2 letter country code (ISO 3166-1)\n' }),
  dataset: t.String({ description: 'Source of address' }),
  department: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'Accounts Department',
    description:
      'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
  }),
  eircode: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'A65 R2AF',
    description:
      'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
  }),
  id: IDSchema,
  language: t.UnionEnum(['en', 'ga'], {
    description: 'Language represented by 2 letter ISO Code (639-1)\n',
    default: undefined,
  }),
  latitude: LatitudeSchema,
  line_1: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 1' }),
  line_2: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 2' }),
  line_3: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 3' }),
  line_4: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 4' }),
  line_5: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 5' }),
  line_6: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 6' }),
  line_7: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 7' }),
  line_8: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 8' }),
  line_9: t.String({ minLength: 0, maxLength: 200, description: 'Address Line 9' }),
  longitude: LongitudeSchema,
  organisation: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'Oak Tree Limited',
    description: 'Organisation name',
  }),
  post_county: t.String({
    minLength: 0,
    maxLength: 30,
    example: 'Cork',
    description:
      'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
  }),
  primary_locality: t.String({
    minLength: 0,
    maxLength: 40,
    example: 'Cookstown Industrial Estate',
    description:
      'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
  }),
  primary_thoroughfare: t.String({
    minLength: 0,
    maxLength: 40,
    example: 'Griffith Road',
    description:
      'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
  }),
  secondary_locality: t.String({
    minLength: 0,
    maxLength: 40,
    example: 'Manorhamilton',
    description:
      'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
  }),
  secondary_thoroughfare: t.String({
    minLength: 0,
    maxLength: 40,
    example: 'Navan Road',
    description:
      'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
  }),
  sub_building_name: t.String({
    minLength: 0,
    maxLength: 60,
    example: 'Flat 1',
    description: 'The sub-building refers to an apartment, flat or unit within a building.',
  }),
  tertiary_locality: t.String({
    minLength: 0,
    maxLength: 40,
    example: 'Dublin 14',
    description:
      'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
  }),
})

export const EcadAddressSchema = t.Intersect(
  [
    EircBaseSchema,
    t.Object({
      address_point_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '10098783',
          description: 'Address Point ID',
        }),
      ),
      address_type: t.Optional(
        t.String({
          minLength: 0,
          description:
            'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
        }),
      ),
      building_address_type: t.Optional(
        t.String({
          minLength: 0,
          description:
            'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
        }),
      ),
      building_group_address_type: t.Optional(
        t.String({
          minLength: 0,
          description:
            'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
        }),
      ),
      building_group_id: t.Optional(
        t.String({ example: '10098783', description: 'Building Group ID' }),
      ),
      building_id: t.Optional(
        t.String({ minLength: 1, maxLength: 10, example: '10098783', description: 'Building ID' }),
      ),
      building_type: t.Optional(
        t.String({
          minLength: 0,
          description: 'Describes the type of building, e.g. detached, semi-detached, bungalow.',
        }),
      ),
      building_use: t.Optional(
        t.UnionEnum(['R', 'C', 'B', 'U'], {
          description:
            'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
          default: undefined,
        }),
      ),
      dataset: t.Optional(t.Literal('ecad')),
      ded_id: t.Optional(
        t.String({
          minLength: 0,
          description:
            'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      ecad_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '17000000',
          description: 'Unique 10 digit ECAD ID',
        }),
      ),
      gaeltacht: t.Optional(
        t.Boolean({
          description:
            'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
        }),
      ),
      gaeltacht_id: t.Optional(
        t.String({
          minLength: 0,
          description:
            'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      holiday_home: t.Optional(
        t.UnionEnum(['N', 'Y', ''], {
          description: 'A Yes/No field, indicating whether or not the building is a holiday home.',
          default: undefined,
        }),
      ),
      local_authority: t.Optional(
        t.String({ minLength: 0, description: 'Name of local authority' }),
      ),
      nace_category: t.Optional(
        t.String({ minLength: 0, description: 'Name of the NACE Category' }),
      ),
      nace_code: t.Optional(
        t.String({ minLength: 0, description: 'The NACE Code for the Category.' }),
      ),
      nua: t.Optional(
        t.Boolean({
          description:
            'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
        }),
      ),
      org_vacant: t.Optional(
        t.UnionEnum(['Y', 'N', ''], {
          description: 'A Yes/No field, indicating whether the organisation is vacant.',
          default: undefined,
        }),
      ),
      organisation_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '10098783',
          description: 'Organisation ID',
        }),
      ),
      post_county_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '10098783',
          description: 'Post County ID',
        }),
      ),
      post_town: t.Optional(
        t.String({
          minLength: 0,
          description:
            'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
        }),
      ),
      post_town_id: t.Optional(
        t.String({ minLength: 1, maxLength: 10, example: '10098783', description: 'Post Town ID' }),
      ),
      postaim_presort_152: t.Optional(
        t.String({ minLength: 0, description: 'An Post sorting information.' }),
      ),
      postaim_presort_61: t.Optional(
        t.String({ minLength: 0, description: 'An Post sorting information.' }),
      ),
      primary_locality_address_type: t.Optional(
        t.String({
          minLength: 0,
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        }),
      ),
      primary_locality_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '10098783',
          description: 'Primary Locality ID',
        }),
      ),
      primary_thoroughfare_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: '10098783',
          description: 'Primary Thoroughfare ID',
        }),
      ),
      publicity_post_zone: t.Optional(
        t.String({ minLength: 0, description: 'An Post publicity post zone information.' }),
      ),
      secondary_locality_address_type: t.Optional(
        t.String({
          minLength: 0,
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        }),
      ),
      secondary_locality_id: t.Optional(
        t.String({ example: '10098783', description: 'Secondary Locality ID' }),
      ),
      secondary_thoroughfare_id: t.Optional(
        t.String({ example: '10098783', description: 'Secondary Thoroughfare ID' }),
      ),
      small_area_id: t.Optional(
        t.String({
          minLength: 0,
          description:
            'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      townland_id: t.Optional(
        t.String({
          minLength: 0,
          description:
            'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        }),
      ),
      under_construction: t.Optional(
        t.UnionEnum(['N', 'Y', ''], {
          description:
            'A Yes/No field, indicating whether or not the building is under construction.',
          default: undefined,
        }),
      ),
      vacant: t.Optional(
        t.UnionEnum(['Y', 'N', ''], {
          description: 'A Yes/No field, indicating whether the building is vacant.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Ireland ECAD Address',
    description: 'The ECAD contains additional data for each ECAF address.',
  },
)

export const EcafAddressSchema = t.Intersect(
  [
    EircBaseSchema,
    t.Object({
      dataset: t.Optional(t.Literal('ecaf')),
      ecaf_id: t.Optional(
        t.String({
          minLength: 0,
          maxLength: 10,
          description:
            'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
        }),
      ),
    }),
  ],
  {
    title: 'Ireland ECAF Address',
    description:
      'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
  },
)

export const EmailSchema = t.Object(
  {
    catchall: t.Boolean({
      description: 'Returns `true` if this domain accepts all emails regardless of username',
    }),
    deliverable: t.Boolean({ description: 'Returns `true` if the email can be delivered' }),
    disposable: t.Boolean({
      description: 'Returns `true` if email comes from a disposable email service like temp-mail',
    }),
    free: t.Boolean({
      description:
        'Returns `true` if the email originates from a free service like Outlook or Gmail.',
    }),
    result: t.UnionEnum(['deliverable', 'not_deliverable'], { default: undefined }),
    role: t.Boolean({
      description:
        'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
    }),
  },
  { title: 'Email Object' },
)

export const UnknownEmailSchema = t.Object(
  {
    catchall: t.Union([t.Null({ description: 'Catch-all status is not known' }), t.Null()]),
    deliverable: t.Union([t.Null({ description: 'Deliverability is not known' }), t.Null()]),
    disposable: t.Union([t.Null({ description: 'Disposability is not known' }), t.Null()]),
    free: t.Union([t.Null({ description: 'Free email provider is not known' }), t.Null()]),
    result: t.Literal('unknown'),
    role: t.Union([t.Null({ description: 'Role is not known' }), t.Null()]),
  },
  { title: 'Unknown Email Object' },
)

export const EmailResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([EmailSchema, UnknownEmailSchema]),
  },
  { title: 'Email Verification Response' },
)

export const EndParamSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 1418556477882,
  title: 'End Time',
  description:
    'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
})

export const FilterParamSchema = t.String({
  example: 'line_1,line_2,line_3',
  title: 'Filter',
  description:
    'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
})

export const LanguageSchema = t.UnionEnum(['en', 'cy', 'ga'], {
  title: 'Language',
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
  default: undefined,
})

export const AddressSecondaryAbbreviationSchema = t.String({
  title: 'Address Secondary Abbreviation',
  description:
    'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
})

export const BaseAlternateCodeSchema = t.UnionEnum(['A', 'B', ''], {
  title: 'Base Alternate Code',
  description:
    'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
  default: undefined,
})

export const BuildingOrFirmNameSchema = t.String({
  example: 'POSTMASTER',
  title: 'Building or Firm Name',
  description:
    'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
})

export const CarrierRouteIdSchema = t.String({
  example: 'R012',
  title: 'Carrier Route ID',
  description:
    'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
})

export const CarrierRouteRateSortationSchema = t.String({
  title: 'Carrier Route Rate Sortation and Merged 5-Digit Indicator',
  description:
    'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
})

export const CitySchema = t.String({
  example: 'HOLTSVILLE',
  title: 'City Name',
  description:
    'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
})

export const CityAbbreviationSchema = t.String({
  example: 'W TOWNSHEND',
  title: 'City State Name Abbreviation',
  description:
    'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
})

export const CityStateMailingNameIndicatorSchema = t.String({
  title: 'City State Mailing Name Indicator',
  description:
    'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
})

export const CityStateNameFacilityCodeSchema = t.UnionEnum(
  ['B', 'C', 'N', 'P', 'S', 'U', 'Y', ''],
  {
    title: 'City State Name Facility Code',
    description:
      'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
    default: undefined,
  },
)

export const CongressionalDistrictNumberSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({ example: 6, description: 'Congressional district number' }),
  ],
  {
    title: 'Congressional District Number',
    description:
      'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
  },
)

export const UspsCountrySchema = t.UnionEnum(['United States', 'Guam', 'Puerto Rico'], {
  title: 'Country',
  description: '  Full country names (ISO 3166)\n',
  default: undefined,
})

export const UspsCountryIsoSchema = t.UnionEnum(['USA', 'PRI', 'GUM'], {
  title: 'ISO Country Code (3)',
  description: '  3 letter country code (ISO 3166-1)\n',
  default: undefined,
})

export const UspsCountryIso2Schema = t.UnionEnum(['US', 'PR', 'GU'], {
  title: 'ISO Country Code (2)',
  description: ' 2 letter country code (ISO 3166-1)\n',
  default: undefined,
})

export const CountySchema = t.String({
  example: 'Suffolk',
  title: 'County Name',
  description:
    'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
})

export const CountyNumberSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({ example: 53, description: 'FIPS code' }),
  ],
  {
    title: 'County Number',
    description:
      'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
  },
)

export const UspsDatasetSchema = t.Literal('usps', {
  title: 'USA Dataset',
  description: 'Identifies the address as sourced from USPS',
})

export const FinanceNumberSchema = t.Union(
  [
    t.String({ description: 'Empty string `""` if not available' }),
    t.Number({ example: 351560, description: 'Finance Number' }),
  ],
  {
    title: 'Finance Number',
    description:
      'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
  },
)

export const GovernmentBuildingIndicatorSchema = t.UnionEnum(
  ['', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
  {
    title: 'Government Building Indicator',
    description:
      'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
    default: undefined,
  },
)

export const LacsStatusIndicatorSchema = t.UnionEnum(['', 'L'], {
  title: 'LACS Status Indicator',
  description:
    'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
  default: undefined,
})

export const UspsLanguageSchema = t.Literal('en', {
  title: 'Language',
  description: 'Language represented by 2 letter ISO Code (639-1)\n',
})

export const LastLineSchema = t.String({
  example: 'Greenwich CT 06830-1234',
  title: 'Last Line',
  description: 'Last line of the address comprising of city, state, zip code and zip+4',
})

export const Line1Schema = t.String({
  example: '12 Armstrong Ct Apt 12',
  title: 'First Address Line',
  description: 'The primary delivery line (usually the street address) of the address.',
})

export const Line2Schema = t.String({
  example: '9450 Pinecroft Dr',
  title: 'Second Address Line',
  description:
    'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
})

export const MunicipalityCityStateKeySchema = t.String({
  title: 'Municipality City State Key',
  description: 'Municipality City State Key. Currently blank.',
})

export const Plus4CodeSchema = t.String({
  example: '1234',
  title: 'Plus 4 Code',
  description: '4 digit ZIP add-on code.',
})

export const PreferredCitySchema = t.String({
  example: 'AGUADA',
  title: 'Preferred Last Line City State Name',
  description:
    'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
})

export const PreferredLastLineCityStateKeySchema = t.String({
  example: 'V13916',
  title: 'Preferred Last Line City State Key',
  description:
    'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
})

export const PrimaryNumberSchema = t.String({
  example: 'A298',
  title: 'Primary Number',
  description:
    'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
})

export const RecordTypeCodeSchema = t.UnionEnum(['G', 'H', 'F', 'S', 'P', 'R', 'M', ''], {
  title: 'Record Type Code',
  description:
    'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
  default: undefined,
})

export const SecondaryNumberSchema = t.String({
  example: '123A',
  title: 'Secondary Number',
  description: 'Number of the sub unit, apartment, suite etc',
})

export const StateSchema = t.String({
  example: 'New York',
  title: 'State',
  description: 'Full name of a state, U.S. territory, or armed forces ZIP Code designation.',
})

export const StateAbbreviationSchema = t.String({
  example: 'NY',
  title: 'State Abbreviation',
  description:
    'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
})

export const StreetNameSchema = t.String({
  example: 'GOSHEN',
  title: 'Street Name',
  description:
    'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
})

export const StreetPostDirectionalAbbreviationSchema = t.String({
  title: 'Street Post Directional Abbreviation',
  description: 'A geographic direction that follows the street name.',
})

export const StreetPreDirectionalAbbreviationSchema = t.String({
  title: 'Street Pre-Directional Abbreviation',
  description: 'A geographic direction that precedes the street name.',
})

export const StreetSuffixAbbreviationSchema = t.String({
  example: 'ST',
  title: 'Street Suffix Abbreviation',
  description:
    'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
})

export const UpdateKeyNumberSchema = t.String({
  example: '00000001',
  title: 'Update Key Number',
  description:
    'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
})

export const UrbanizationCityStateKeySchema = t.String({
  example: 'V18475',
  title: 'Urbanization City State Key',
  description:
    'An index to the City State file that provides the urbanization name for this delivery range.',
})

export const ZipClassificationCodeSchema = t.UnionEnum(['', 'M', 'P', 'U'], {
  title: 'ZIP Classification Code',
  description:
    'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
  default: undefined,
})

export const ZipCodeSchema = t.String({
  example: '1234',
  title: 'ZIP Code',
  description:
    'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
})

export const ZipPlus4CodeSchema = t.String({
  example: '12345-6789',
  title: 'ZIP + 4 Code',
  description:
    'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
})

export const UspsAddressSchema = t.Object(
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
  { title: 'United States Postal Service Address', description: 'Standard USA Address' },
)

export const GbrGlobalAddressSchema = t.Object(
  {
    administrative_county: t.Literal('', { description: 'Not available for non-UK addresses' }),
    building_name: t.Literal('', { description: 'Not available for non-UK addresses' }),
    building_number: t.Literal('', { description: 'Not available for non-UK addresses' }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: t.String({ example: 'Georgia', description: 'State or county name' }),
    county_code: t.String({
      example: 'GA',
      description: 'Code abbreviation for state or county used in some countries.',
    }),
    dataset: DatasetSchema,
    delivery_point_suffix: t.Literal('', { description: 'Not available for non-UK addresses' }),
    department_name: t.Literal('', { description: 'Not available for non-UK addresses' }),
    dependant_locality: t.Literal('', { description: 'Not available for non-UK addresses' }),
    dependant_thoroughfare: t.Literal('', { description: 'Not available for non-UK addresses' }),
    district: t.Literal('', { description: 'Not available for non-UK addresses' }),
    double_dependant_locality: t.Literal('', { description: 'Not available for non-UK addresses' }),
    eastings: t.Literal('', { description: 'Not available for non-UK addresses' }),
    id: IDSchema,
    language: LanguageSchema,
    latitude: LatitudeSchema,
    line_1: t.String({
      example: '10 Georgia Ave',
      title: 'Address First Line',
      description: 'First line of the address. Typically the building number and street name',
    }),
    line_2: t.String({
      example: '',
      title: 'Address Second Line',
      description: 'Second line of the address. Can be blank',
    }),
    line_3: t.String({
      example: '',
      title: 'Address Third Line',
      description: 'Third line of the address. Can also be blank',
    }),
    longitude: LongitudeSchema,
    native: t.Union([EcadAddressSchema, EcafAddressSchema, UspsAddressSchema], {
      description: 'The native representation of a non-UK address',
    }),
    northings: t.Literal('', { description: 'Not available for non-UK addresses' }),
    organisation_name: t.Literal('', { description: 'Not available for non-UK addresses' }),
    po_box: t.Literal('', { description: 'Not available for non-UK addresses' }),
    post_town: t.String({
      example: 'Commerce',
      description: 'The city, town or other primary locality\n',
    }),
    postal_county: t.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode: t.String({
      example: '30529-2320',
      title: 'Postal Code',
      description: 'Represents the postal or zip code',
    }),
    postcode_inward: t.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode_outward: t.Literal('', { description: 'Not available for non-UK addresses' }),
    postcode_type: t.Literal('', { description: 'Not available for non-UK addresses' }),
    premise: t.Literal('', { description: 'Not available for non-UK addresses' }),
    su_organisation_indicator: t.Literal('', { description: 'Not available for non-UK addresses' }),
    sub_building_name: t.Literal('', { description: 'Not available for non-UK addresses' }),
    thoroughfare: t.Literal('', { description: 'Not available for non-UK addresses' }),
    traditional_county: t.Literal('', { description: 'Not available for non-UK addresses' }),
    udprn: t.String({
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    umprn: t.Literal('', {
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    uprn: t.Literal('', {
      description: 'Not available for non-UK addresses. See `id` for address identifier',
    }),
    ward: t.Literal('', { description: 'Not available for non-UK addresses' }),
  },
  { title: 'Global Address', description: 'Global (non-UK) address in the UK address format' },
)

export const GbrResolveAddressResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([
      PafAddressSchema,
      MrAddressSchema,
      WelshPafAddressSchema,
      PafAliasAddressSchema,
      NybAddressSchema,
      GbrGlobalAddressSchema,
    ]),
  },
  { title: 'Address Resolution Response (GBR)' },
)

export const GeonamesPlaceSchema = t.Object({
  admin1_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 20,
      example: 'ENG',
      description: 'Fipscode (subject to change to iso code)',
    }),
  ),
  admin1_geonameid: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5353,
        description: 'GeoName ID for first administrative area',
      }),
      t.Null(),
    ]),
  ),
  admin1_name: t.Optional(
    t.String({ example: 'England', description: 'Name of first administrative area' }),
  ),
  admin2_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 20,
      example: '06',
      description: 'Code for the second administrative division',
    }),
  ),
  admin2_geonameid: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 5353,
        description: 'GeoName ID for second administrative area',
      }),
      t.Null(),
    ]),
  ),
  admin2_name: t.Optional(
    t.String({ example: 'England', description: 'Name of second administrative area' }),
  ),
  admin3_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 20,
      example: '08',
      description: 'Code for third level administrative division',
    }),
  ),
  admin4_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 20,
      example: '07',
      description: 'Code for fourth level administrative division',
    }),
  ),
  alternatenames: t.Optional(
    t.Array(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: 'London',
        description: 'Alternate name for place',
      }),
      { description: 'List of alternate ASCII names' },
    ),
  ),
  asciiname: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 200,
      example: 'London',
      description: 'Place Name (ASCII)',
    }),
  ),
  cc2: t.Optional(
    t.Array(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'IE',
        description: 'Alternate name for place',
      }),
      { description: 'List of other countries codes mapping to this place' },
    ),
  ),
  country_code: t.Optional(
    t.String({
      minLength: 2,
      maxLength: 2,
      example: 'GB',
      description: '2 Letter ISO country code',
    }),
  ),
  dataset: t.Optional(t.Literal('geonames')),
  dem: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 32,
        description: 'Digital elevation model',
      }),
      t.Null(),
    ]),
  ),
  elevation: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Elevation in meters',
      }),
      t.Null(),
    ]),
  ),
  feature_class: t.Optional(
    t.UnionEnum(['A', 'H', 'L', 'P', 'R', 'S', 'T', 'U', 'V'], {
      description: 'GeoNames single letter feature code',
      default: undefined,
    }),
  ),
  feature_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 7,
      example: 'ADM1',
      description: 'Full GeoNames feature code (http://www.geonames.org/export/codes.html)',
    }),
  ),
  geonameid: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 5353,
      description: 'Unique identifier for GeoNames place',
    }),
  ),
  id: t.Optional(t.String({ example: 'geonames_5353', description: 'Unique place ID' })),
  latitude: t.Optional(LatitudeSchema),
  longitude: t.Optional(LongitudeSchema),
  modification_date: t.Optional(
    t.String({
      minLength: 10,
      maxLength: 10,
      example: '2015-03-09',
      description: 'Datetime format',
    }),
  ),
  name: t.Optional(
    t.String({ minLength: 0, maxLength: 200, example: 'London', description: 'Place name (UTF8)' }),
  ),
  population: t.Optional(
    t.String({
      example: '7392832',
      description:
        'Population at place. Represented as string as it could be a larger than a 32bit integer',
    }),
  ),
  timezone: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 40,
      example: 'Europe/London',
      description: 'The IANA timezone ID',
    }),
  ),
})

export const InvalidPhoneNumberSchema = t.Object(
  {
    country: t.Union([t.Null({ description: 'Full country name' }), t.Null()]),
    current_carrier: t.Optional(
      t.Union([
        t.Null({
          description:
            'Representation of current phone carrier information like network code, name, country, network type',
        }),
        t.Null(),
      ]),
    ),
    international_format: t.Union([
      t.Null({ description: 'Phone number formatted to international standard' }),
      t.Null(),
    ]),
    iso_country: t.Union([
      t.Null({ description: 'Country code in 3 letter ISO format' }),
      t.Null(),
    ]),
    iso_country_2: t.Union([
      t.Null({ description: 'Country code in 2 letter ISO format' }),
      t.Null(),
    ]),
    national_format: t.Union([
      t.Null({ description: 'Phone number formatted to local standard' }),
      t.Null(),
    ]),
    original_carrier: t.Optional(
      t.Union([
        t.Null({
          description:
            'Representation of original phone carrier information like network code, name, country, network type',
        }),
        t.Null(),
      ]),
    ),
    valid: t.Literal(false),
  },
  { title: 'Invalid Phone Number Object' },
)

export const LicenseeEditableSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '12 High Street, Manchester',
        description:
          "Licensee's first, second and third line address as well as post town concatenated by commas",
      }),
    ),
    daily: t.Optional(
      t.Object({
        limit: t.Optional(
          t.Number({
            format: 'int32',
            minimum: 0,
            example: 10000,
            description:
              'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
          }),
        ),
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Qwerty Widgets Limited',
        description: 'Licensee individual or organisation name',
      }),
    ),
    postcode: t.Optional(t.String({ example: 'ID1 1QD', description: "Licensee's postcode" })),
    whitelist: t.Optional(
      t.Array(t.String({ example: 'https://www.example.com' }), {
        description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
      }),
    ),
  },
  { title: 'Licensee', description: 'Licensee object which can be defined by user' },
)

export const LicenseeSchema = t.Intersect(
  [
    LicenseeEditableSchema,
    t.Object({
      createdAt: t.String({
        example: '2016-01-21T17:14:49.971Z',
        description: 'Timestamp for when the licensee was created',
      }),
      daily: t.Object({
        count: t.Number({
          format: 'int32',
          minimum: 0,
          example: 232,
          description:
            'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
        }),
        updatedAt: t.String({
          example: '2016-08-05T16:43:28.865Z',
          description: 'The timestamp when the limit was last used.',
        }),
      }),
      id: t.String({
        example: '56a11209ebe230380bf104c3',
        description:
          'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
      }),
      key: t.String({
        example: 'sl_ijoiqsxeQgXW2gkiE0X94',
        description:
          'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
      }),
    }),
  ],
  { title: 'Licensee' },
)

export const LicenseeParamSchema = t.String({
  example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
  title: 'Licensee Key',
  description: 'Uniquely identifies a licensee\n',
})

export const LicenseeResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: LicenseeSchema },
  { title: 'Licensee Response' },
)

export const LicenseesResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Object(
      {
        hasMore: t.Optional(
          t.Boolean({
            description:
              'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
          }),
        ),
        licensees: t.Optional(t.Array(LicenseeSchema)),
      },
      { description: 'List of licensees' },
    ),
  },
  { title: 'Licensee List Response' },
)

export const LimitParamSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  example: 5,
  title: 'Limit',
  description:
    'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
  default: 10,
})

export const NotFoundResponseSchema = t.Intersect(
  [
    ErrorResponseSchema,
    t.Object({
      code: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '`404X` type error response code',
      }),
      message: t.String({ description: 'Resource not found error description' }),
    }),
  ],
  { title: 'Not Found Response' },
)

export const PageParamSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 0,
  title: 'Page',
  description:
    '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
  default: 0,
})

export const PhoneNumberSchema = t.Object(
  {
    country: t.String({ example: 'United Kingdom', description: 'Full country name' }),
    current_carrier: CarrierSchema,
    international_format: t.String({
      example: '442071128019',
      description: 'Phone number formatted to international standard',
    }),
    iso_country: t.String({ example: 'GBR', description: 'Country code in 3 letter ISO format' }),
    iso_country_2: t.String({ example: 'GB', description: 'Country code in 2 letter ISO format' }),
    national_format: t.String({
      example: '020 7112 8019',
      description: 'Phone number formatted to local standard',
    }),
    original_carrier: CarrierSchema,
    valid: t.Literal(true),
  },
  { title: 'Phone Number Object' },
)

export const PhoneNumberResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([PhoneNumberSchema, InvalidPhoneNumberSchema]),
  },
  { title: 'Phone Number Verification Response' },
)

export const PlaceCountryIsoSchema = t.String({
  example: 'GBR',
  title: 'Country',
  description: '  3 letter country code (ISO 3166-1)\n',
})

export const PlaceDescriptiveNameSchema = t.String({
  example: 'London, United Kingdom',
  title: 'Descriptive Place Name',
  description: 'Longer form description of the place.\n',
})

export const PlaceNameSchema = t.String({
  example: 'London',
  title: 'Place Name',
  description: 'Place name\n',
})

export const PlaceSchema = t.Object(
  {
    country_iso: PlaceCountryIsoSchema,
    dataset: t.Literal('geonames', {
      title: 'Dataset',
      description: 'Indicates the provenance of a place.\n\n  - `geonames` GeoNames place',
    }),
    descriptive_name: PlaceDescriptiveNameSchema,
    id: t.String({
      example: 'geonames_5353',
      title: 'ID',
      description: 'Global unique internally generated identifier for a place',
    }),
    language: LanguageSchema,
    latitude: LatitudeSchema,
    longitude: LongitudeSchema,
    name: PlaceNameSchema,
    native: t.Optional(GeonamesPlaceSchema),
  },
  { title: 'Place', description: 'Represents a geographical place' },
)

export const PlaceIdSchema = t.String({
  example: 'geonames_5324',
  title: 'ID',
  description: 'Unique identifier for place\n',
})

export const PlaceSuggestionSchema = t.Object(
  {
    country_iso: PlaceCountryIsoSchema,
    descriptive_name: PlaceDescriptiveNameSchema,
    id: PlaceIdSchema,
    name: PlaceNameSchema,
  },
  {
    title: 'Place Description',
    description: 'Represents a possible place given an autocomplete query.\n',
  },
)

export const PlaceResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Object({
      hits: t.Array(PlaceSuggestionSchema, { description: 'List of up to 10 matching places\n' }),
    }),
  },
  { title: 'Place Search Response' },
)

export const PostTownParamSchema = t.String({
  example: 'London',
  title: 'Post Town',
  description: 'Filter by town. ',
})

export const PostcodeAreaParamSchema = t.String({
  example: 'SW',
  title: 'Postcode Area',
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
})

export const PostcodeNotFoundResponseSchema = t.Object(
  {
    code: t.Literal(4040),
    message: t.Literal('Postcode not found'),
    suggestions: t.Array(t.String({ example: 'SN13 0SF' }), {
      description: 'A list of alternate nearest matching postcodes you can try',
    }),
  },
  { title: 'Postcode Not Found' },
)

export const PostcodeOutwardParamSchema = t.String({
  example: '1AA',
  title: 'Postcode Outward',
  description: 'Filter by outward code.',
})

export const PostcodeParamSchema = t.String({
  example: 'SW1A 2AA',
  title: 'Postcode',
  description:
    'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
})

export const PostcodeResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Array(
      t.Union([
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
  { title: 'Postcode Response' },
)

export const PostcodeSectorParamSchema = t.String({
  example: 'SW1A 2',
  title: 'Postcode Sector',
  description:
    'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
})

export const PostcodeTypeParamSchema = t.String({
  example: 'L',
  title: 'Country',
  description:
    'Filter by Postcode Type. Useful for separating organisational and residential addresses',
})

export const RateLimitedResponseSchema = t.Intersect(
  [
    ErrorResponseSchema,
    t.Object({
      code: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '`429X` type error response code',
      }),
      message: t.String({ description: 'Request is being rate limited' }),
    }),
  ],
  { title: 'Unauthorized Request Error Response' },
)

export const ResolvePlaceResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: PlaceSchema },
  { title: 'Place Resolution Response' },
)

export const SmallUserParamSchema = t.String({
  example: 'Y',
  title: 'SU Organisation Indicator',
  description:
    'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
})

export const StartParamSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 1418556452651,
  title: 'Start Time',
  description:
    'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
})

export const TagsParamSchema = t.String({
  example: 'foo,bar',
  title: 'Tags',
  description:
    'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
})

export const UDPRNResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([PafAddressSchema, NybAddressSchema]),
  },
  { title: 'UDPRN Response' },
)

export const UMPRNResponseSchema = t.Object(
  { code: t.Literal(2000), message: t.Literal('Success'), result: MrAddressSchema },
  { title: 'UDPRN Response' },
)

export const UPRNParamSchema = t.Integer({
  maximum: 9007199254740991,
  example: '100023336956',
  title: 'UPRN',
  description:
    'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
})

export const UnauthorizedResponseSchema = t.Intersect(
  [
    ErrorResponseSchema,
    t.Object({
      code: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '`401X` type error response code',
      }),
      message: t.String({ description: 'Unauthorized request error description' }),
    }),
  ],
  { title: 'Unauthorized Request Error Response' },
)

export const UsaGlobalAddressSchema = t.Object(
  {
    address_secondary_abbreviation: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    base_alternate_code: t.Literal('', { description: 'Not available for non-US addresses' }),
    building_or_firm_name: t.Literal('', { description: 'Not available for non-US addresses' }),
    carrier_route_id: t.Literal('', { description: 'Not available for non-US addresses' }),
    carrier_route_rate_sortation: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    city: t.String({ description: 'City name' }),
    city_abbreviation: t.String({ description: 'City name abbreviation (if available)' }),
    city_state_mailing_name_indicator: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    city_state_name_facility_code: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    congressional_district_number: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: t.String({ description: 'County name' }),
    county_number: t.Literal('', { description: 'Not available for non-US addresses' }),
    dataset: DatasetSchema,
    finance_number: t.Literal('', { description: 'Not available for non-US addresses' }),
    government_building_indicator: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    id: IDSchema,
    lacs_status_indicator: t.Literal('', { description: 'Not available for non-US addresses' }),
    language: LanguageSchema,
    last_line: t.Literal('', { description: 'Not available for non-US addresses' }),
    line_1: t.String({ description: 'First line of address' }),
    line_2: t.String({ description: 'Second line of address' }),
    municipality_city_state_key: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    native: t.Union(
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
    plus_4_code: t.Literal('', { description: 'Not available for non-US addresses' }),
    preferred_city: t.Literal('', { description: 'Not available for non-US addresses' }),
    preferred_last_line_city_state_key: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    primary_number: t.Literal('', { description: 'Not available for non-US addresses' }),
    record_type_code: t.Literal('', { description: 'Not available for non-US addresses' }),
    secondary_number: t.Literal('', { description: 'Not available for non-US addresses' }),
    state: t.String({ description: 'State or province' }),
    state_abbreviation: t.String({ description: 'Code of state or province (if available)' }),
    street_name: t.Literal('', { description: 'Not available for non-US addresses' }),
    street_post_directional_abbreviation: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    street_pre_directional_abbreviation: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    street_suffix_abbreviation: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    update_key_number: t.Literal('', { description: 'Not available for non-US addresses' }),
    urbanization_city_state_key: t.Literal('', {
      description: 'Not available for non-US addresses',
    }),
    zip_classification_code: t.Literal('', { description: 'Not available for non-US addresses' }),
    zip_code: t.String({ description: 'Partial postcode of address' }),
    zip_plus_4_code: t.String({ description: 'Full postal code of address' }),
  },
  { title: 'Global Address', description: 'Global (non-US) Address in the US address format' },
)

export const UsaResolveAddressResponseSchema = t.Object(
  {
    code: t.Literal(2000),
    message: t.Literal('Success'),
    result: t.Union([UspsAddressSchema, UsaGlobalAddressSchema]),
  },
  { title: 'Address Resolution Response (USA)' },
)

export const UserTokenParamSchema = t.String({
  example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
  title: 'User Token',
  description:
    'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
})

export const EcadSchema = EcadAddressSchema

export const EcafSchema = EcafAddressSchema

export const GeonamesSchema = GeonamesPlaceSchema
