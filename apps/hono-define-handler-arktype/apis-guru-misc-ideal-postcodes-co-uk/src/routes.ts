import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressLatitudeParamSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-90)
  .atMost(90)
  .describe(
    'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
  )

export type AddressLatitudeParam = typeof AddressLatitudeParamSchema.infer

export const AddressLongitudeParamSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-90)
  .atMost(90)
  .describe(
    'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
  )

export type AddressLongitudeParam = typeof AddressLongitudeParamSchema.infer

export const PafAdministrativeCountySchema = type('string').describe(
  'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
)

export type PafAdministrativeCounty = typeof PafAdministrativeCountySchema.infer

export const PafBuildingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
  )

export type PafBuildingName = typeof PafBuildingNameSchema.infer

export const PafBuildingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .describe('Number to identify premise on a thoroughfare or dependant thoroughfare.')

export type PafBuildingNumber = typeof PafBuildingNumberSchema.infer

export const PafCountrySchema = type('string').describe('  Full country names (ISO 3166)\n')

export type PafCountry = typeof PafCountrySchema.infer

export const PafCountryIsoSchema = type('string').describe('  3 letter country code (ISO 3166-1)\n')

export type PafCountryIso = typeof PafCountryIsoSchema.infer

export const PafCountryIso2Schema = type('string').describe(' 2 letter country code (ISO 3166-1)\n')

export type PafCountryIso2 = typeof PafCountryIso2Schema.infer

export const PafCountySchema = type('string').describe(
  'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
)

export type PafCounty = typeof PafCountySchema.infer

export const PafDatasetSchema = type('string').describe('Indicates the provenance of an address')

export type PafDataset = typeof PafDatasetSchema.infer

export const PafDeliveryPointSuffixSchema = type('string').describe(
  "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
)

export type PafDeliveryPointSuffix = typeof PafDeliveryPointSuffixSchema.infer

export const PafDepartmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
  .describe('Used to supplment Organisation Name to identify a deparment within the organisation.')

export type PafDepartmentName = typeof PafDepartmentNameSchema.infer

export const PafDependantLocalitySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
  )

export type PafDependantLocality = typeof PafDependantLocalitySchema.infer

export const PafDependantThoroughfareSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
  .describe(
    'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
  )

export type PafDependantThoroughfare = typeof PafDependantThoroughfareSchema.infer

export const PafDistrictSchema = type('string').describe(
  'The current district/unitary authority to which the postcode has been assigned.',
)

export type PafDistrict = typeof PafDistrictSchema.infer

export const PafDoubleDependantLocalitySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
  )

export type PafDoubleDependantLocality = typeof PafDoubleDependantLocalitySchema.infer

export const EastingsSchema = type(type('string').describe('Empty string `""` if not available'))
  .or(type('number >= 0 & number <= 999999').describe('Metres offset east from origin'))
  .describe(
    'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
  )

export type Eastings = typeof EastingsSchema.infer

export const IDSchema = type('string').describe(
  'Global unique internally generated identifier for an address',
)

export type ID = typeof IDSchema.infer

export const PafLanguageSchema = type('string').describe(
  'Language represented by 2 letter ISO Code (639-1)\n',
)

export type PafLanguage = typeof PafLanguageSchema.infer

export const LatitudeSchema = type(type('string').describe('Empty string `""` if not available'))
  .or(type('number >= -90 & number <= 90').describe('Represents latitude'))
  .describe(
    'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
  )

export type Latitude = typeof LatitudeSchema.infer

export const PafLine1Schema = type('string').describe(
  'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
)

export type PafLine1 = typeof PafLine1Schema.infer

export const PafLine2Schema = type('string').describe(
  'Second Address Line. Often contains thoroughfare and locality information. May be empty',
)

export type PafLine2 = typeof PafLine2Schema.infer

export const PafLine3Schema = type('string').describe('Third address line. May be empty.')

export type PafLine3 = typeof PafLine3Schema.infer

export const LongitudeSchema = type(type('string').describe('Empty string `""` if not available'))
  .or(type('number >= -180 & number <= 180').describe('Represents longitude'))
  .describe(
    'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
  )

export type Longitude = typeof LongitudeSchema.infer

export const NorthingsSchema = type(type('string').describe('Empty string `""` if not available'))
  .or(type('number >= 0 & number <= 999999').describe('Metres offset north from origin'))
  .describe(
    'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
  )

export type Northings = typeof NorthingsSchema.infer

export const PafOrganisationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
  .describe('Used to supplment Organisation Name to identify a deparment within the organisation')

export type PafOrganisationName = typeof PafOrganisationNameSchema.infer

export const PafPoboxSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
  .describe(
    'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
  )

export type PafPobox = typeof PafPoboxSchema.infer

export const PafPostTownSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .describe(
    'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
  )

export type PafPostTown = typeof PafPostTownSchema.infer

export const PafPostalCountySchema = type('string').describe(
  'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
)

export type PafPostalCounty = typeof PafPostalCountySchema.infer

export const PafPostcodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
  .describe('Correctly formatted postcode. Capitalised and spaced.')

export type PafPostcode = typeof PafPostcodeSchema.infer

export const PafPostcodeInwardSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
  )

export type PafPostcodeInward = typeof PafPostcodeInwardSchema.infer

export const PafPostcodeOutwardSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .describe(
    'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
  )

export type PafPostcodeOutward = typeof PafPostcodeOutwardSchema.infer

export const PafPostcodeTypeSchema = type("'S' | 'L'").describe(
  "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
)

export type PafPostcodeType = typeof PafPostcodeTypeSchema.infer

export const PafPremiseSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 84 || ctx.mustBe('at most 84 characters'))
  .describe(
    "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
  )

export type PafPremise = typeof PafPremiseSchema.infer

export const PafSuOrganisationIndicatorSchema = type('string').describe(
  "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
)

export type PafSuOrganisationIndicator = typeof PafSuOrganisationIndicatorSchema.infer

export const PafSubBuildingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
  .describe(
    'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
  )

export type PafSubBuildingName = typeof PafSubBuildingNameSchema.infer

export const PafThoroughfareSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
  .describe(
    'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
  )

export type PafThoroughfare = typeof PafThoroughfareSchema.infer

export const PafTraditionalCountySchema = type('string').describe(
  'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
)

export type PafTraditionalCounty = typeof PafTraditionalCountySchema.infer

export const PafUdprnSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
)

export type PafUdprn = typeof PafUdprnSchema.infer

export const PafUmprnSchema = type(
  type('string').describe('If premise is not multiple occupancy, this will be an empty string'),
)
  .or(
    type('number >= 0 & number <= 99999999').describe(
      'If premise is multiple occupancy, this will be an integer',
    ),
  )
  .describe(
    'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
  )

export type PafUmprn = typeof PafUmprnSchema.infer

export const PafUprnSchema = type('string').describe(
  'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
)

export type PafUprn = typeof PafUprnSchema.infer

export const PafWardSchema = type('string').describe(
  'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
)

export type PafWard = typeof PafWardSchema.infer

export const PafBaseSchema = type({
  administrative_county: PafAdministrativeCountySchema,
  building_name: PafBuildingNameSchema,
  building_number: PafBuildingNumberSchema,
  country: PafCountrySchema,
  country_iso: PafCountryIsoSchema,
  country_iso_2: PafCountryIso2Schema,
  county: PafCountySchema,
  county_code: type('string').describe(
    'Short code representing the county or province. May be empty (`""`)',
  ),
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

export type PafBase = typeof PafBaseSchema.infer

export const PafAddressSchema = type(PafBaseSchema)
  .and(
    type({
      'country?':
        "'England' | 'Scotland' | 'Wales' | 'Northern Ireland' | 'Jersey' | 'Guernsey' | 'Isle of Man'",
      'country_iso?': "'GBR' | 'IMN' | 'JEY' | 'GGY'",
      'country_iso_2?': "'GB' | 'IM' | 'JE' | 'GG'",
      'dataset?': "'paf'",
      'language?': "'en'",
    }),
  )
  .describe(
    'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
  )

export type PafAddress = typeof PafAddressSchema.infer

export const MrAddressSchema = type(PafBaseSchema)
  .and(
    type({
      'country?':
        "'England' | 'Scotland' | 'Wales' | 'Northern Ireland' | 'Jersey' | 'Guernsey' | 'Isle of Man'",
      'country_iso?': "'GBR' | 'IMN' | 'JEY' | 'GGY'",
      'country_iso_2?': "'GB' | 'IM' | 'JE' | 'GG'",
      'dataset?': "'mr'",
      'language?': "'en'",
    }),
  )
  .describe(
    'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
  )

export type MrAddress = typeof MrAddressSchema.infer

export const NybAddressSchema = type(PafBaseSchema)
  .and(
    type({
      'country?':
        "'England' | 'Scotland' | 'Wales' | 'Northern Ireland' | 'Jersey' | 'Guernsey' | 'Isle of Man'",
      'country_iso?': "'GBR' | 'IMN' | 'JEY' | 'GGY'",
      'country_iso_2?': "'GB' | 'IM' | 'JE' | 'GG'",
      'dataset?': "'nyb'",
      'language?': "'en'",
    }),
  )
  .describe(
    'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
  )

export type NybAddress = typeof NybAddressSchema.infer

export const WelshPafAddressSchema = type(PafBaseSchema)
  .and(
    type({
      'country?': "'Wales'",
      'country_iso?': "'GBR'",
      'country_iso_2?': "'GB'",
      'dataset?': "'pafw'",
      'language?': "'cy'",
    }),
  )
  .describe('Welsh language alternative for a PAF Address')

export type WelshPafAddress = typeof WelshPafAddressSchema.infer

export const PafAliasAddressSchema = type(PafBaseSchema)
  .and(
    type({
      'country?':
        "'England' | 'Scotland' | 'Wales' | 'Northern Ireland' | 'Jersey' | 'Guernsey' | 'Isle of Man'",
      'country_iso?': "'GBR' | 'IMN' | 'JEY' | 'GGY'",
      'country_iso_2?': "'GB' | 'IM' | 'JE' | 'GG'",
      'dataset?': "'pafa'",
      'language?': "'en'",
    }),
  )
  .describe(
    'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
  )

export type PafAliasAddress = typeof PafAliasAddressSchema.infer

export const AddressResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type({
    hits: type(
      type(
        type(type(type(PafAddressSchema).or(MrAddressSchema)).or(NybAddressSchema)).or(
          WelshPafAddressSchema,
        ),
      ).or(PafAliasAddressSchema),
    )
      .array()
      .describe('List of matching addresses\n'),
    limit:
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
    page: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 10',
    total:
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 10000',
  }),
})

export type AddressResponse = typeof AddressResponseSchema.infer

export const AddressSuggestionSchema = type({
  id: IDSchema,
  suggestion: type('string').describe('Address Suggestion to be displayed to the user'),
  urls: type({}),
}).describe('Represents an address suggestion for any address in the world')

export type AddressSuggestion = typeof AddressSuggestionSchema.infer

export const ContextSchema = type('string').describe(
  'Limits search results within a geographical boundary or country.',
)

export type Context = typeof ContextSchema.infer

export const NoContextSchema = type("''").describe(
  'Empty string if no context is provided or key check has failed',
)

export type NoContext = typeof NoContextSchema.infer

export const AvailableContextsSchema = type(
  type({
    description: type('string').describe('Country descriptor to show in Address Finder\n'),
    emoji: type('string').describe('Emoji text icon'),
    iso_2: type('string').describe('2 letter ISO code'),
    iso_3: type('string').describe('3 letter ISO code'),
    rgeo: type('boolean').describe('Indicates availability of reverse geolocation search\n'),
  }),
)
  .array()
  .describe('A list of available contexts for a key')

export type AvailableContexts = typeof AvailableContextsSchema.infer

export const ApiKeySchema = type({
  available: type('boolean').describe(
    'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
  ),
  context: type(ContextSchema)
    .or(NoContextSchema)
    .describe('Returns current context if it is in the list of available contexts for this key.\n'),
  contexts: AvailableContextsSchema,
})

export type ApiKey = typeof ApiKeySchema.infer

export const ApiKeyAutomatedTopupSchema = type({
  enabled: type('boolean').describe('Indicates whether automated top-ups are enabled'),
}).describe('Automated topup status')

export type ApiKeyAutomatedTopup = typeof ApiKeyAutomatedTopupSchema.infer

export const ApiKeyCurrentPurchaseSchema = type({
  consumed: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of consumed lookups off this purchase.'),
  expires: type('string').describe(
    '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
  ),
  purchased: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of procured lookups from this purchase.'),
})

export type ApiKeyCurrentPurchase = typeof ApiKeyCurrentPurchaseSchema.infer

export const ApiKeyDailyLimitSchema = type({
  consumed: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Number of lookups performed today which count towards your daily limit.'),
  limit: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
  ),
})

export type ApiKeyDailyLimit = typeof ApiKeyDailyLimitSchema.infer

export const ApiKeyDatasetsSchema = type({
  ecad: type('boolean').describe('IE Address File. Eircode Address Database'),
  ecaf: type('boolean').describe('IE Base Address File. Eircode Address File'),
  'herewe?': type('boolean').describe('Western Europe Address File'),
  mr: type('boolean').describe('UK Multiple Residence Dataset'),
  nyb: type('boolean').describe('UK Not Yet Built Dataset'),
  paf: type('boolean').describe('UK Main Address File (Postcode Address File)'),
  pafa: type('boolean').describe('UK Property Alias dataset'),
  pafw: type('boolean').describe('UK Welsh Language Dataset'),
  usps: type('boolean').describe('US Address Dataset'),
}).describe('Indicates which datasets are available and added by default to the address responses')

export type ApiKeyDatasets = typeof ApiKeyDatasetsSchema.infer

export const ApiKeyIndividualLimitSchema = type({
  limit: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
  ),
})

export type ApiKeyIndividualLimit = typeof ApiKeyIndividualLimitSchema.infer

export const ApiKeyNotificationsSchema = type({
  emails: type('string[]').describe(
    'A list of email addresses designated by you to receive notifications about this key.',
  ),
  enabled: type('boolean').describe('Indicates whether email notifications are enabled.'),
})

export type ApiKeyNotifications = typeof ApiKeyNotificationsSchema.infer

export const ApiKeyDetailsSchema = type({
  allowed_urls: type('string[]').describe(
    'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
  ),
  automated_topups: ApiKeyAutomatedTopupSchema,
  current_purchases: type(ApiKeyCurrentPurchaseSchema)
    .array()
    .describe('Current balance purchases attached to key.'),
  daily_limit: ApiKeyDailyLimitSchema,
  'datasets?': ApiKeyDatasetsSchema,
  individual_limit: ApiKeyIndividualLimitSchema,
  lookups_remaining:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'notifications?': ApiKeyNotificationsSchema,
  notificatinos: 'unknown',
})

export type ApiKeyDetails = typeof ApiKeyDetailsSchema.infer

export const ApiKeyDetailsResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: ApiKeyDetailsSchema,
})

export type ApiKeyDetailsResponse = typeof ApiKeyDetailsResponseSchema.infer

export const ApiKeyParamSchema = type('string').describe(
  'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
)

export type ApiKeyParam = typeof ApiKeyParamSchema.infer

export const ApiKeyResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: ApiKeySchema,
})

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

export const KeyUsageResultSchema = type({
  dailyCount: type(
    type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647', date: 'string' }),
  )
    .array()
    .describe(
      'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
    ),
  end: type('string').describe('End date in ISO 8601 format.'),
  start: type('string').describe('Start date in ISO 8601 format.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total of paid lookups performed in specified period.',
  ),
})

export type KeyUsageResult = typeof KeyUsageResultSchema.infer

export const ApiKeyUsageResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: KeyUsageResultSchema,
})

export type ApiKeyUsageResponse = typeof ApiKeyUsageResponseSchema.infer

export const UkAddressSuggestionSchema = type({
  id: IDSchema,
  suggestion: type('string').describe('Address suggestion for a given query.'),
  udprn: PafUdprnSchema,
  'umprn?': type('number').describe(
    'Optionally returned field, representing the UMPRN of a Multiple Residence household',
  ),
  urls: type({
    udprn: type('string').describe(
      'URL to retrieve the entire details for a given address suggestion by the UDPRN',
    ),
    'umprn?': type('string').describe(
      'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
    ),
  }),
}).describe(
  "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
)

export type UkAddressSuggestion = typeof UkAddressSuggestionSchema.infer

export const AutocompleteResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type({ hits: type(type(AddressSuggestionSchema).or(UkAddressSuggestionSchema)).array() }),
})

export type AutocompleteResponse = typeof AutocompleteResponseSchema.infer

export const ErrorResponseSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
  ),
  message: type('string').describe(
    'Human readable error message supplied with every error response.',
  ),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const BadRequestResponseSchema = type(ErrorResponseSchema).and(
  type({
    code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '`400X` type error response code',
    ),
    'errors?': type(
      type({
        'errorCode?': 'string',
        message: type('string').describe(
          'Indicates location of error in request query or URL parameter',
        ),
        path: type('string').describe(
          'Indicates location of error in request query or URL parameter',
        ),
      }),
    ).array(),
    message: type('string').describe('Bad request error description'),
  }),
)

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const BiasCountryIsoParamSchema = type('string').describe(
  'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
)

export type BiasCountryIsoParam = typeof BiasCountryIsoParamSchema.infer

export const BiasCountryParamSchema = type('string').describe(
  'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
)

export type BiasCountryParam = typeof BiasCountryParamSchema.infer

export const BiasIpParamSchema = type("'true'").describe(
  'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
)

export type BiasIpParam = typeof BiasIpParamSchema.infer

export const BiasLonLatParamSchema = type('string').describe(
  'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
)

export type BiasLonLatParam = typeof BiasLonLatParamSchema.infer

export const BiasPostcodeAreaParamSchema = type('string').describe(
  'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
)

export type BiasPostcodeAreaParam = typeof BiasPostcodeAreaParamSchema.infer

export const BiasPostcodeOutwardParamSchema = type('string').describe('Bias by outward code')

export type BiasPostcodeOutwardParam = typeof BiasPostcodeOutwardParamSchema.infer

export const BiasPostcodeParamSchema = type('string').describe(
  'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
)

export type BiasPostcodeParam = typeof BiasPostcodeParamSchema.infer

export const BiasPostcodeSectorParamSchema = type('string').describe(
  'Bias by postcode sector, the outward code plus first numeric of the inward code.',
)

export type BiasPostcodeSectorParam = typeof BiasPostcodeSectorParamSchema.infer

export const BiasPosttownParamSchema = type('string').describe('Bias by town.')

export type BiasPosttownParam = typeof BiasPosttownParamSchema.infer

export const BiasThoroughfareParamSchema = type('string').describe('Bias by street name.')

export type BiasThoroughfareParam = typeof BiasThoroughfareParamSchema.infer

export const BoxParamSchema = type('string').describe(
  'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
)

export type BoxParam = typeof BoxParamSchema.infer

export const CarrierSchema = type(
  type({
    country: type('string | null').describe(
      'Country that number is associated with. In ISO 3166-1 alpha-2 format.',
    ),
    name: type('string | null').describe(
      'The full name of the carrier that number is associated with.',
    ),
    network_code: type('string | null').describe(
      'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
    ),
    network_type: type(
      "'mobile' | 'landline' | 'landline_premium' | 'landline_tollfree' | 'virtual' | 'unknown' | 'pager' | null",
    ).describe('Type of network that number is associated with.'),
  }),
).or('null')

export type Carrier = typeof CarrierSchema.infer

export const GbrCleanseMatchSchema = type({
  confidence: type('number >= 0 & number <= 1').describe(
    'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
  ),
  count: type('number >= 0 & number <= 10').describe(
    'The number of addresses we matched to the input. We return the closest match by default.\n',
  ),
  fit: type('number >= 0 & number <= 1').describe(
    'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
  ),
  locality_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the locality',
  ),
  match: type(
    type(type(type(PafAddressSchema).or(MrAddressSchema)).or(NybAddressSchema)).or(
      PafAliasAddressSchema,
    ),
  )
    .or(WelshPafAddressSchema)
    .describe('Nearest matching address'),
  organisation_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the organisation',
  ),
  post_town_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the post_town',
  ),
  postcode_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the postcode',
  ),
  premise_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the premise',
  ),
  query: type('string').describe('Originally submitted query'),
  thoroughfare_match: type("'FULL' | 'PARTIAL' | 'INCORRECT' | 'MISSING' | 'NA'").describe(
    'Match indicator for the street',
  ),
})

export type GbrCleanseMatch = typeof GbrCleanseMatchSchema.infer

export const GbrCleanseNoMatchSchema = type({
  confidence: type('0').describe(''),
  count: type('0').describe(''),
  fit: type('0').describe(''),
  locality_match: type("'NO_MATCH'").describe(''),
  match: type('null | null').describe('Nearest matching address'),
  organisation_match: type("'NO_MATCH'").describe(''),
  post_town_match: type("'NO_MATCH'").describe(''),
  postcode_match: type("'NO_MATCH'").describe(''),
  premise_match: type("'NO_MATCH'").describe(''),
  query: type('string').describe('Originally submitted query'),
  thoroughfare_match: type("'NO_MATCH'").describe(''),
})

export type GbrCleanseNoMatch = typeof GbrCleanseNoMatchSchema.infer

export const CleanseResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(GbrCleanseMatchSchema).or(GbrCleanseNoMatchSchema),
})

export type CleanseResponse = typeof CleanseResponseSchema.infer

export const ConfigSchema = type({
  createdAt: type('string').describe('Timestamp for when the config was updated'),
  name: type('string').describe('A unique name to identify the configuration payload'),
  payload: type('string').describe('A serialised payload of up to `4096` characters'),
  updatedAt: type('string').describe('Timestamp for when the config was created'),
})

export type Config = typeof ConfigSchema.infer

export const ConfigNewParamSchema = type({
  name: type('string').describe('A unique name to identify the configuration payload'),
  payload: type('string').describe('A serialised payload of up to `4096` characters'),
}).describe('Required configuration object parameters')

export type ConfigNewParam = typeof ConfigNewParamSchema.infer

export const ConfigParamSchema = type('string').describe('User provided configuration object name')

export type ConfigParam = typeof ConfigParamSchema.infer

export const ConfigResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: ConfigSchema,
})

export type ConfigResponse = typeof ConfigResponseSchema.infer

export const ConfigUpdateParamSchema = type({
  'payload?': type('string').describe('A serialised payload of up to `4096` characters'),
}).describe('Config object update parameters')

export type ConfigUpdateParam = typeof ConfigUpdateParamSchema.infer

export const ConfigsResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type({ configs: type(ConfigSchema).array() }).describe('List of configurations'),
})

export type ConfigsResponse = typeof ConfigsResponseSchema.infer

export const CountrySchema = type(
  "'United States' | 'Guam' | 'Puerto Rico' | 'England' | 'Scotland' | 'Wales' | 'Northern Ireland' | 'Jersey' | 'Guernsey' | 'Isle of Man' | 'Ireland'",
).describe('  Full country names (ISO 3166)\n')

export type Country = typeof CountrySchema.infer

export const CountryISOSchema = type(
  "'GBR' | 'IMN' | 'JEY' | 'GGY' | 'USA' | 'PRI' | 'GUM' | 'IRL'",
).describe('  3 letter country code (ISO 3166-1)\n')

export type CountryISO = typeof CountryISOSchema.infer

export const CountryISO2Schema = type(
  "'GB' | 'IM' | 'JE' | 'GG' | 'US' | 'PR' | 'GU' | 'IE'",
).describe(' 2 letter country code (ISO 3166-1)\n')

export type CountryISO2 = typeof CountryISO2Schema.infer

export const CountryIsoParamSchema = type('string').describe(
  'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
)

export type CountryIsoParam = typeof CountryIsoParamSchema.infer

export const CountryParamSchema = type('string').describe(
  'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
)

export type CountryParam = typeof CountryParamSchema.infer

export const DatasetSchema = type(
  "'paf' | 'pafw' | 'pafa' | 'mr' | 'nyb' | 'usps' | 'ecaf' | 'ecad'",
).describe(
  'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
)

export type Dataset = typeof DatasetSchema.infer

export const EircBaseSchema = type({
  address_reference: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
    ),
  building_group: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
    ),
  building_name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
    ),
  building_number: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
    ),
  country: type("'Ireland'").describe('  Full country names (ISO 3166)\n'),
  country_iso: type("'IRL'").describe('  3 letter country code (ISO 3166-1)\n'),
  country_iso_2: type("'IE'").describe(' 2 letter country code (ISO 3166-1)\n'),
  dataset: type('string').describe('Source of address'),
  department: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
    ),
  eircode: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
    ),
  id: IDSchema,
  language: type("'en' | 'ga'").describe('Language represented by 2 letter ISO Code (639-1)\n'),
  latitude: LatitudeSchema,
  line_1: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 1'),
  line_2: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 2'),
  line_3: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 3'),
  line_4: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 4'),
  line_5: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 5'),
  line_6: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 6'),
  line_7: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 7'),
  line_8: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 8'),
  line_9: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Address Line 9'),
  longitude: LongitudeSchema,
  organisation: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Organisation name'),
  post_county: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
    ),
  primary_locality: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
    ),
  primary_thoroughfare: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
    ),
  secondary_locality: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
    ),
  secondary_thoroughfare: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
    ),
  sub_building_name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The sub-building refers to an apartment, flat or unit within a building.'),
  tertiary_locality: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
    ),
})

export type EircBase = typeof EircBaseSchema.infer

export const EcadAddressSchema = type(EircBaseSchema)
  .and(
    type({
      'address_point_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Address Point ID'),
      'address_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
        ),
      'building_address_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
        ),
      'building_group_address_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
        ),
      'building_group_id?': type('string').describe('Building Group ID'),
      'building_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Building ID'),
      'building_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('Describes the type of building, e.g. detached, semi-detached, bungalow.'),
      'building_use?': type("'R' | 'C' | 'B' | 'U'").describe(
        'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
      ),
      'dataset?': "'ecad'",
      'ded_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        ),
      'ecad_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Unique 10 digit ECAD ID'),
      'gaeltacht?': type('boolean').describe(
        'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
      ),
      'gaeltacht_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        ),
      'holiday_home?': type("'N' | 'Y' | ''").describe(
        'A Yes/No field, indicating whether or not the building is a holiday home.',
      ),
      'local_authority?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('Name of local authority'),
      'nace_category?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('Name of the NACE Category'),
      'nace_code?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('The NACE Code for the Category.'),
      'nua?': type('boolean').describe(
        'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
      ),
      'org_vacant?': type("'Y' | 'N' | ''").describe(
        'A Yes/No field, indicating whether the organisation is vacant.',
      ),
      'organisation_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Organisation ID'),
      'post_county_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Post County ID'),
      'post_town?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
        ),
      'post_town_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Post Town ID'),
      'postaim_presort_152?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('An Post sorting information.'),
      'postaim_presort_61?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('An Post sorting information.'),
      'primary_locality_address_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        ),
      'primary_locality_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Primary Locality ID'),
      'primary_thoroughfare_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Primary Thoroughfare ID'),
      'publicity_post_zone?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe('An Post publicity post zone information.'),
      'secondary_locality_address_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        ),
      'secondary_locality_id?': type('string').describe('Secondary Locality ID'),
      'secondary_thoroughfare_id?': type('string').describe('Secondary Thoroughfare ID'),
      'small_area_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        ),
      'townland_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        ),
      'under_construction?': type("'N' | 'Y' | ''").describe(
        'A Yes/No field, indicating whether or not the building is under construction.',
      ),
      'vacant?': type("'Y' | 'N' | ''").describe(
        'A Yes/No field, indicating whether the building is vacant.',
      ),
    }),
  )
  .describe('The ECAD contains additional data for each ECAF address.')

export type EcadAddress = typeof EcadAddressSchema.infer

export const EcafAddressSchema = type(EircBaseSchema)
  .and(
    type({
      'dataset?': "'ecaf'",
      'ecaf_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe(
          'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
        ),
    }),
  )
  .describe(
    'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
  )

export type EcafAddress = typeof EcafAddressSchema.infer

export const EmailSchema = type({
  catchall: type('boolean').describe(
    'Returns `true` if this domain accepts all emails regardless of username',
  ),
  deliverable: type('boolean').describe('Returns `true` if the email can be delivered'),
  disposable: type('boolean').describe(
    'Returns `true` if email comes from a disposable email service like temp-mail',
  ),
  free: type('boolean').describe(
    'Returns `true` if the email originates from a free service like Outlook or Gmail.',
  ),
  result: "'deliverable' | 'not_deliverable'",
  role: type('boolean').describe(
    'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
  ),
})

export type Email = typeof EmailSchema.infer

export const UnknownEmailSchema = type({
  catchall: type('null | null').describe('Catch-all status is not known'),
  deliverable: type('null | null').describe('Deliverability is not known'),
  disposable: type('null | null').describe('Disposability is not known'),
  free: type('null | null').describe('Free email provider is not known'),
  result: "'unknown'",
  role: type('null | null').describe('Role is not known'),
})

export type UnknownEmail = typeof UnknownEmailSchema.infer

export const EmailResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(EmailSchema).or(UnknownEmailSchema),
})

export type EmailResponse = typeof EmailResponseSchema.infer

export const EndParamSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
)

export type EndParam = typeof EndParamSchema.infer

export const FilterParamSchema = type('string').describe(
  'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
)

export type FilterParam = typeof FilterParamSchema.infer

export const LanguageSchema = type("'en' | 'cy' | 'ga'").describe(
  'Language represented by 2 letter ISO Code (639-1)\n',
)

export type Language = typeof LanguageSchema.infer

export const AddressSecondaryAbbreviationSchema = type('string').describe(
  'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
)

export type AddressSecondaryAbbreviation = typeof AddressSecondaryAbbreviationSchema.infer

export const BaseAlternateCodeSchema = type("'A' | 'B' | ''").describe(
  'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
)

export type BaseAlternateCode = typeof BaseAlternateCodeSchema.infer

export const BuildingOrFirmNameSchema = type('string').describe(
  'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
)

export type BuildingOrFirmName = typeof BuildingOrFirmNameSchema.infer

export const CarrierRouteIdSchema = type('string').describe(
  'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
)

export type CarrierRouteId = typeof CarrierRouteIdSchema.infer

export const CarrierRouteRateSortationSchema = type('string').describe(
  'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
)

export type CarrierRouteRateSortation = typeof CarrierRouteRateSortationSchema.infer

export const CitySchema = type('string').describe(
  'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
)

export type City = typeof CitySchema.infer

export const CityAbbreviationSchema = type('string').describe(
  'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
)

export type CityAbbreviation = typeof CityAbbreviationSchema.infer

export const CityStateMailingNameIndicatorSchema = type('string').describe(
  'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
)

export type CityStateMailingNameIndicator = typeof CityStateMailingNameIndicatorSchema.infer

export const CityStateNameFacilityCodeSchema = type(
  "'B' | 'C' | 'N' | 'P' | 'S' | 'U' | 'Y' | ''",
).describe(
  'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
)

export type CityStateNameFacilityCode = typeof CityStateNameFacilityCodeSchema.infer

export const CongressionalDistrictNumberSchema = type(
  type('string').describe('Empty string `""` if not available'),
)
  .or(type('number').describe('Congressional district number'))
  .describe(
    'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
  )

export type CongressionalDistrictNumber = typeof CongressionalDistrictNumberSchema.infer

export const UspsCountrySchema = type("'United States' | 'Guam' | 'Puerto Rico'").describe(
  '  Full country names (ISO 3166)\n',
)

export type UspsCountry = typeof UspsCountrySchema.infer

export const UspsCountryIsoSchema = type("'USA' | 'PRI' | 'GUM'").describe(
  '  3 letter country code (ISO 3166-1)\n',
)

export type UspsCountryIso = typeof UspsCountryIsoSchema.infer

export const UspsCountryIso2Schema = type("'US' | 'PR' | 'GU'").describe(
  ' 2 letter country code (ISO 3166-1)\n',
)

export type UspsCountryIso2 = typeof UspsCountryIso2Schema.infer

export const CountySchema = type('string').describe(
  'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
)

export type County = typeof CountySchema.infer

export const CountyNumberSchema = type(
  type('string').describe('Empty string `""` if not available'),
)
  .or(type('number').describe('FIPS code'))
  .describe(
    'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
  )

export type CountyNumber = typeof CountyNumberSchema.infer

export const UspsDatasetSchema = type("'usps'").describe(
  'Identifies the address as sourced from USPS',
)

export type UspsDataset = typeof UspsDatasetSchema.infer

export const FinanceNumberSchema = type(
  type('string').describe('Empty string `""` if not available'),
)
  .or(type('number').describe('Finance Number'))
  .describe(
    'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
  )

export type FinanceNumber = typeof FinanceNumberSchema.infer

export const GovernmentBuildingIndicatorSchema = type(
  "'' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'",
).describe(
  'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
)

export type GovernmentBuildingIndicator = typeof GovernmentBuildingIndicatorSchema.infer

export const LacsStatusIndicatorSchema = type("'' | 'L'").describe(
  'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
)

export type LacsStatusIndicator = typeof LacsStatusIndicatorSchema.infer

export const UspsLanguageSchema = type("'en'").describe(
  'Language represented by 2 letter ISO Code (639-1)\n',
)

export type UspsLanguage = typeof UspsLanguageSchema.infer

export const LastLineSchema = type('string').describe(
  'Last line of the address comprising of city, state, zip code and zip+4',
)

export type LastLine = typeof LastLineSchema.infer

export const Line1Schema = type('string').describe(
  'The primary delivery line (usually the street address) of the address.',
)

export type Line1 = typeof Line1Schema.infer

export const Line2Schema = type('string').describe(
  'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
)

export type Line2 = typeof Line2Schema.infer

export const MunicipalityCityStateKeySchema = type('string').describe(
  'Municipality City State Key. Currently blank.',
)

export type MunicipalityCityStateKey = typeof MunicipalityCityStateKeySchema.infer

export const Plus4CodeSchema = type('string').describe('4 digit ZIP add-on code.')

export type Plus4Code = typeof Plus4CodeSchema.infer

export const PreferredCitySchema = type('string').describe(
  'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
)

export type PreferredCity = typeof PreferredCitySchema.infer

export const PreferredLastLineCityStateKeySchema = type('string').describe(
  'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
)

export type PreferredLastLineCityStateKey = typeof PreferredLastLineCityStateKeySchema.infer

export const PrimaryNumberSchema = type('string').describe(
  'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
)

export type PrimaryNumber = typeof PrimaryNumberSchema.infer

export const RecordTypeCodeSchema = type("'G' | 'H' | 'F' | 'S' | 'P' | 'R' | 'M' | ''").describe(
  'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
)

export type RecordTypeCode = typeof RecordTypeCodeSchema.infer

export const SecondaryNumberSchema = type('string').describe(
  'Number of the sub unit, apartment, suite etc',
)

export type SecondaryNumber = typeof SecondaryNumberSchema.infer

export const StateSchema = type('string').describe(
  'Full name of a state, U.S. territory, or armed forces ZIP Code designation.',
)

export type State = typeof StateSchema.infer

export const StateAbbreviationSchema = type('string').describe(
  'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
)

export type StateAbbreviation = typeof StateAbbreviationSchema.infer

export const StreetNameSchema = type('string').describe(
  'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
)

export type StreetName = typeof StreetNameSchema.infer

export const StreetPostDirectionalAbbreviationSchema = type('string').describe(
  'A geographic direction that follows the street name.',
)

export type StreetPostDirectionalAbbreviation = typeof StreetPostDirectionalAbbreviationSchema.infer

export const StreetPreDirectionalAbbreviationSchema = type('string').describe(
  'A geographic direction that precedes the street name.',
)

export type StreetPreDirectionalAbbreviation = typeof StreetPreDirectionalAbbreviationSchema.infer

export const StreetSuffixAbbreviationSchema = type('string').describe(
  'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
)

export type StreetSuffixAbbreviation = typeof StreetSuffixAbbreviationSchema.infer

export const UpdateKeyNumberSchema = type('string').describe(
  'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
)

export type UpdateKeyNumber = typeof UpdateKeyNumberSchema.infer

export const UrbanizationCityStateKeySchema = type('string').describe(
  'An index to the City State file that provides the urbanization name for this delivery range.',
)

export type UrbanizationCityStateKey = typeof UrbanizationCityStateKeySchema.infer

export const ZipClassificationCodeSchema = type("'' | 'M' | 'P' | 'U'").describe(
  'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
)

export type ZipClassificationCode = typeof ZipClassificationCodeSchema.infer

export const ZipCodeSchema = type('string').describe(
  'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
)

export type ZipCode = typeof ZipCodeSchema.infer

export const ZipPlus4CodeSchema = type('string').describe(
  'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
)

export type ZipPlus4Code = typeof ZipPlus4CodeSchema.infer

export const UspsAddressSchema = type({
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
}).describe('Standard USA Address')

export type UspsAddress = typeof UspsAddressSchema.infer

export const GbrGlobalAddressSchema = type({
  administrative_county: type("''").describe('Not available for non-UK addresses'),
  building_name: type("''").describe('Not available for non-UK addresses'),
  building_number: type("''").describe('Not available for non-UK addresses'),
  country: CountrySchema,
  country_iso: CountryISOSchema,
  country_iso_2: CountryISO2Schema,
  county: type('string').describe('State or county name'),
  county_code: type('string').describe(
    'Code abbreviation for state or county used in some countries.',
  ),
  dataset: DatasetSchema,
  delivery_point_suffix: type("''").describe('Not available for non-UK addresses'),
  department_name: type("''").describe('Not available for non-UK addresses'),
  dependant_locality: type("''").describe('Not available for non-UK addresses'),
  dependant_thoroughfare: type("''").describe('Not available for non-UK addresses'),
  district: type("''").describe('Not available for non-UK addresses'),
  double_dependant_locality: type("''").describe('Not available for non-UK addresses'),
  eastings: type("''").describe('Not available for non-UK addresses'),
  id: IDSchema,
  language: LanguageSchema,
  latitude: LatitudeSchema,
  line_1: type('string').describe(
    'First line of the address. Typically the building number and street name',
  ),
  line_2: type('string').describe('Second line of the address. Can be blank'),
  line_3: type('string').describe('Third line of the address. Can also be blank'),
  longitude: LongitudeSchema,
  native: type(type(EcadAddressSchema).or(EcafAddressSchema))
    .or(UspsAddressSchema)
    .describe('The native representation of a non-UK address'),
  northings: type("''").describe('Not available for non-UK addresses'),
  organisation_name: type("''").describe('Not available for non-UK addresses'),
  po_box: type("''").describe('Not available for non-UK addresses'),
  post_town: type('string').describe('The city, town or other primary locality\n'),
  postal_county: type("''").describe('Not available for non-UK addresses'),
  postcode: type('string').describe('Represents the postal or zip code'),
  postcode_inward: type("''").describe('Not available for non-UK addresses'),
  postcode_outward: type("''").describe('Not available for non-UK addresses'),
  postcode_type: type("''").describe('Not available for non-UK addresses'),
  premise: type("''").describe('Not available for non-UK addresses'),
  su_organisation_indicator: type("''").describe('Not available for non-UK addresses'),
  sub_building_name: type("''").describe('Not available for non-UK addresses'),
  thoroughfare: type("''").describe('Not available for non-UK addresses'),
  traditional_county: type("''").describe('Not available for non-UK addresses'),
  udprn: type('string').describe(
    'Not available for non-UK addresses. See `id` for address identifier',
  ),
  umprn: type("''").describe('Not available for non-UK addresses. See `id` for address identifier'),
  uprn: type("''").describe('Not available for non-UK addresses. See `id` for address identifier'),
  ward: type("''").describe('Not available for non-UK addresses'),
}).describe('Global (non-UK) address in the UK address format')

export type GbrGlobalAddress = typeof GbrGlobalAddressSchema.infer

export const GbrResolveAddressResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(
    type(
      type(type(type(PafAddressSchema).or(MrAddressSchema)).or(WelshPafAddressSchema)).or(
        PafAliasAddressSchema,
      ),
    ).or(NybAddressSchema),
  ).or(GbrGlobalAddressSchema),
})

export type GbrResolveAddressResponse = typeof GbrResolveAddressResponseSchema.infer

export const GeonamesPlaceSchema = type({
  'admin1_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Fipscode (subject to change to iso code)'),
  'admin1_geonameid?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('GeoName ID for first administrative area'),
  'admin1_name?': type('string').describe('Name of first administrative area'),
  'admin2_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Code for the second administrative division'),
  'admin2_geonameid?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('GeoName ID for second administrative area'),
  'admin2_name?': type('string').describe('Name of second administrative area'),
  'admin3_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Code for third level administrative division'),
  'admin4_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Code for fourth level administrative division'),
  'alternatenames?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe('Alternate name for place'),
  )
    .array()
    .describe('List of alternate ASCII names'),
  'asciiname?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Place Name (ASCII)'),
  'cc2?': type(
    type('string')
      .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
      .describe('Alternate name for place'),
  )
    .array()
    .describe('List of other countries codes mapping to this place'),
  'country_code?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe('2 Letter ISO country code'),
  'dataset?': "'geonames'",
  'dem?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Digital elevation model',
  ),
  'elevation?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Elevation in meters'),
  'feature_class?': type("'A' | 'H' | 'L' | 'P' | 'R' | 'S' | 'T' | 'U' | 'V'").describe(
    'GeoNames single letter feature code',
  ),
  'feature_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Full GeoNames feature code (http://www.geonames.org/export/codes.html)'),
  'geonameid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique identifier for GeoNames place',
  ),
  'id?': type('string').describe('Unique place ID'),
  'latitude?': LatitudeSchema,
  'longitude?': LongitudeSchema,
  'modification_date?': type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Datetime format'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Place name (UTF8)'),
  'population?': type('string').describe(
    'Population at place. Represented as string as it could be a larger than a 32bit integer',
  ),
  'timezone?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('The IANA timezone ID'),
}).describe('Full GeoNames place specification')

export type GeonamesPlace = typeof GeonamesPlaceSchema.infer

export const InvalidPhoneNumberSchema = type({
  country: type('null | null').describe('Full country name'),
  'current_carrier?': type('null | null').describe(
    'Representation of current phone carrier information like network code, name, country, network type',
  ),
  international_format: type('null | null').describe(
    'Phone number formatted to international standard',
  ),
  iso_country: type('null | null').describe('Country code in 3 letter ISO format'),
  iso_country_2: type('null | null').describe('Country code in 2 letter ISO format'),
  national_format: type('null | null').describe('Phone number formatted to local standard'),
  'original_carrier?': type('null | null').describe(
    'Representation of original phone carrier information like network code, name, country, network type',
  ),
  valid: 'false',
})

export type InvalidPhoneNumber = typeof InvalidPhoneNumberSchema.infer

export const LicenseeEditableSchema = type({
  'address?': type('string').describe(
    "Licensee's first, second and third line address as well as post town concatenated by commas",
  ),
  'daily?': type({
    'limit?': type('number >= 0').describe(
      'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
    ),
  }),
  'name?': type('string').describe('Licensee individual or organisation name'),
  'postcode?': type('string').describe("Licensee's postcode"),
  'whitelist?': type('string[]').describe(
    'A list of allowed URLs. An empty list means that whitelisting is disabled',
  ),
}).describe('Licensee object which can be defined by user')

export type LicenseeEditable = typeof LicenseeEditableSchema.infer

export const LicenseeSchema = type(LicenseeEditableSchema).and(
  type({
    createdAt: type('string').describe('Timestamp for when the licensee was created'),
    daily: type({
      count: type('number >= 0').describe(
        'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
      ),
      updatedAt: type('string').describe('The timestamp when the limit was last used.'),
    }),
    id: type('string').describe(
      'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
    ),
    key: type('string').describe(
      'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
    ),
    name: 'unknown',
    address: 'unknown',
    postcode: 'unknown',
    whitelist: 'unknown',
  }),
)

export type Licensee = typeof LicenseeSchema.infer

export const LicenseeParamSchema = type('string').describe('Uniquely identifies a licensee\n')

export type LicenseeParam = typeof LicenseeParamSchema.infer

export const LicenseeResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: LicenseeSchema,
})

export type LicenseeResponse = typeof LicenseeResponseSchema.infer

export const LicenseesResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type({
    'hasMore?': type('boolean').describe(
      'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
    ),
    'licensees?': type(LicenseeSchema).array(),
  }).describe('List of licensees'),
})

export type LicenseesResponse = typeof LicenseesResponseSchema.infer

export const LimitParamSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
).describe(
  'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
)

export type LimitParam = typeof LimitParamSchema.infer

export const NotFoundResponseSchema = type(ErrorResponseSchema).and(
  type({
    code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '`404X` type error response code',
    ),
    message: type('string').describe('Resource not found error description'),
  }),
)

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const PageParamSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
).describe(
  '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
)

export type PageParam = typeof PageParamSchema.infer

export const PhoneNumberSchema = type({
  country: type('string').describe('Full country name'),
  current_carrier: CarrierSchema.describe(
    'Representation of current phone carrier information like network code, name, country, network type',
  ),
  international_format: type('string').describe('Phone number formatted to international standard'),
  iso_country: type('string').describe('Country code in 3 letter ISO format'),
  iso_country_2: type('string').describe('Country code in 2 letter ISO format'),
  national_format: type('string').describe('Phone number formatted to local standard'),
  original_carrier: CarrierSchema.describe(
    'Representation of original phone carrier information like network code, name, country, network type',
  ),
  valid: 'true',
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const PhoneNumberResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(PhoneNumberSchema).or(InvalidPhoneNumberSchema),
})

export type PhoneNumberResponse = typeof PhoneNumberResponseSchema.infer

export const PlaceCountryIsoSchema = type('string').describe(
  '  3 letter country code (ISO 3166-1)\n',
)

export type PlaceCountryIso = typeof PlaceCountryIsoSchema.infer

export const PlaceDescriptiveNameSchema = type('string').describe(
  'Longer form description of the place.\n',
)

export type PlaceDescriptiveName = typeof PlaceDescriptiveNameSchema.infer

export const PlaceNameSchema = type('string').describe('Place name\n')

export type PlaceName = typeof PlaceNameSchema.infer

export const PlaceSchema = type({
  country_iso: PlaceCountryIsoSchema,
  dataset: type("'geonames'").describe(
    'Indicates the provenance of a place.\n\n  - `geonames` GeoNames place',
  ),
  descriptive_name: PlaceDescriptiveNameSchema,
  id: type('string').describe('Global unique internally generated identifier for a place'),
  language: LanguageSchema,
  latitude: LatitudeSchema,
  longitude: LongitudeSchema,
  name: PlaceNameSchema,
  'native?': GeonamesPlaceSchema.describe('Native representation of a place'),
}).describe('Represents a geographical place')

export type Place = typeof PlaceSchema.infer

export const PlaceIdSchema = type('string').describe('Unique identifier for place\n')

export type PlaceId = typeof PlaceIdSchema.infer

export const PlaceSuggestionSchema = type({
  country_iso: PlaceCountryIsoSchema,
  descriptive_name: PlaceDescriptiveNameSchema,
  id: PlaceIdSchema,
  name: PlaceNameSchema,
}).describe('Represents a possible place given an autocomplete query.\n')

export type PlaceSuggestion = typeof PlaceSuggestionSchema.infer

export const PlaceResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type({
    hits: type(PlaceSuggestionSchema).array().describe('List of up to 10 matching places\n'),
  }),
})

export type PlaceResponse = typeof PlaceResponseSchema.infer

export const PostTownParamSchema = type('string').describe('Filter by town. ')

export type PostTownParam = typeof PostTownParamSchema.infer

export const PostcodeAreaParamSchema = type('string').describe(
  'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
)

export type PostcodeAreaParam = typeof PostcodeAreaParamSchema.infer

export const PostcodeNotFoundResponseSchema = type({
  code: '4040',
  message: "'Postcode not found'",
  suggestions: type('string[]').describe(
    'A list of alternate nearest matching postcodes you can try',
  ),
})

export type PostcodeNotFoundResponse = typeof PostcodeNotFoundResponseSchema.infer

export const PostcodeOutwardParamSchema = type('string').describe('Filter by outward code.')

export type PostcodeOutwardParam = typeof PostcodeOutwardParamSchema.infer

export const PostcodeParamSchema = type('string').describe(
  'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
)

export type PostcodeParam = typeof PostcodeParamSchema.infer

export const PostcodeResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(
    type(
      type(
        type(type(type(PafAddressSchema).or(MrAddressSchema)).or(NybAddressSchema)).or(
          PafAliasAddressSchema,
        ),
      ).or(WelshPafAddressSchema),
    ).or(GbrGlobalAddressSchema),
  )
    .array()
    .describe(
      'All addresses listed at the postcode.\n\nIf Eircode is enabled, addreses for the Republic of Ireland will be returned in the English format.\n',
    ),
})

export type PostcodeResponse = typeof PostcodeResponseSchema.infer

export const PostcodeSectorParamSchema = type('string').describe(
  'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
)

export type PostcodeSectorParam = typeof PostcodeSectorParamSchema.infer

export const PostcodeTypeParamSchema = type('string').describe(
  'Filter by Postcode Type. Useful for separating organisational and residential addresses',
)

export type PostcodeTypeParam = typeof PostcodeTypeParamSchema.infer

export const RateLimitedResponseSchema = type(ErrorResponseSchema).and(
  type({
    code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '`429X` type error response code',
    ),
    message: type('string').describe('Request is being rate limited'),
  }),
)

export type RateLimitedResponse = typeof RateLimitedResponseSchema.infer

export const ResolvePlaceResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: PlaceSchema,
})

export type ResolvePlaceResponse = typeof ResolvePlaceResponseSchema.infer

export const SmallUserParamSchema = type('string').describe(
  'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
)

export type SmallUserParam = typeof SmallUserParamSchema.infer

export const StartParamSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe(
  'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
)

export type StartParam = typeof StartParamSchema.infer

export const TagsParamSchema = type('string').describe(
  'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
)

export type TagsParam = typeof TagsParamSchema.infer

export const UDPRNResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(PafAddressSchema).or(NybAddressSchema),
})

export type UDPRNResponse = typeof UDPRNResponseSchema.infer

export const UMPRNResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: MrAddressSchema,
})

export type UMPRNResponse = typeof UMPRNResponseSchema.infer

export const UPRNParamSchema = type('number.integer').describe(
  'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
)

export type UPRNParam = typeof UPRNParamSchema.infer

export const UnauthorizedResponseSchema = type(ErrorResponseSchema).and(
  type({
    code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      '`401X` type error response code',
    ),
    message: type('string').describe('Unauthorized request error description'),
  }),
)

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UsaGlobalAddressSchema = type({
  address_secondary_abbreviation: type("''").describe('Not available for non-US addresses'),
  base_alternate_code: type("''").describe('Not available for non-US addresses'),
  building_or_firm_name: type("''").describe('Not available for non-US addresses'),
  carrier_route_id: type("''").describe('Not available for non-US addresses'),
  carrier_route_rate_sortation: type("''").describe('Not available for non-US addresses'),
  city: type('string').describe('City name'),
  city_abbreviation: type('string').describe('City name abbreviation (if available)'),
  city_state_mailing_name_indicator: type("''").describe('Not available for non-US addresses'),
  city_state_name_facility_code: type("''").describe('Not available for non-US addresses'),
  congressional_district_number: type("''").describe('Not available for non-US addresses'),
  country: CountrySchema,
  country_iso: CountryISOSchema,
  country_iso_2: CountryISO2Schema,
  county: type('string').describe('County name'),
  county_number: type("''").describe('Not available for non-US addresses'),
  dataset: DatasetSchema,
  finance_number: type("''").describe('Not available for non-US addresses'),
  government_building_indicator: type("''").describe('Not available for non-US addresses'),
  id: IDSchema,
  lacs_status_indicator: type("''").describe('Not available for non-US addresses'),
  language: LanguageSchema,
  last_line: type("''").describe('Not available for non-US addresses'),
  line_1: type('string').describe('First line of address'),
  line_2: type('string').describe('Second line of address'),
  municipality_city_state_key: type("''").describe('Not available for non-US addresses'),
  native: type(
    type(
      type(
        type(type(type(EcadAddressSchema).or(EcafAddressSchema)).or(PafAddressSchema)).or(
          MrAddressSchema,
        ),
      ).or(NybAddressSchema),
    ).or(PafAliasAddressSchema),
  )
    .or(WelshPafAddressSchema)
    .describe('The native representation of a non-US address'),
  plus_4_code: type("''").describe('Not available for non-US addresses'),
  preferred_city: type("''").describe('Not available for non-US addresses'),
  preferred_last_line_city_state_key: type("''").describe('Not available for non-US addresses'),
  primary_number: type("''").describe('Not available for non-US addresses'),
  record_type_code: type("''").describe('Not available for non-US addresses'),
  secondary_number: type("''").describe('Not available for non-US addresses'),
  state: type('string').describe('State or province'),
  state_abbreviation: type('string').describe('Code of state or province (if available)'),
  street_name: type("''").describe('Not available for non-US addresses'),
  street_post_directional_abbreviation: type("''").describe('Not available for non-US addresses'),
  street_pre_directional_abbreviation: type("''").describe('Not available for non-US addresses'),
  street_suffix_abbreviation: type("''").describe('Not available for non-US addresses'),
  update_key_number: type("''").describe('Not available for non-US addresses'),
  urbanization_city_state_key: type("''").describe('Not available for non-US addresses'),
  zip_classification_code: type("''").describe('Not available for non-US addresses'),
  zip_code: type('string').describe('Partial postcode of address'),
  zip_plus_4_code: type('string').describe('Full postal code of address'),
}).describe('Global (non-US) Address in the US address format')

export type UsaGlobalAddress = typeof UsaGlobalAddressSchema.infer

export const UsaResolveAddressResponseSchema = type({
  code: '2000',
  message: "'Success'",
  result: type(UspsAddressSchema).or(UsaGlobalAddressSchema),
})

export type UsaResolveAddressResponse = typeof UsaResolveAddressResponseSchema.infer

export const UserTokenParamSchema = type('string').describe(
  'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
)

export type UserTokenParam = typeof UserTokenParamSchema.infer

export const EcadSchema = EcadAddressSchema

export type Ecad = typeof EcadSchema.infer

export const EcafSchema = EcafAddressSchema

export type Ecaf = typeof EcafSchema.infer

export const GeonamesSchema = GeonamesPlaceSchema

export type Geonames = typeof GeonamesSchema.infer

export const getAddressesHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: ApiKeyParamSchema,
      'query?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe(
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
        .describe(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
      'filter?': FilterParamSchema,
      'lon?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
        .describe(
          'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
        ),
      'lat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
        .describe(
          'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
        ),
      'postcode_outward?': PostcodeOutwardParamSchema,
      'postcode?': PostcodeParamSchema,
      'postcode_area?': PostcodeAreaParamSchema,
      'postcode_sector?': PostcodeSectorParamSchema,
      'post_town?': PostTownParamSchema,
      'uprn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
        ),
      'country?': CountryParamSchema,
      'postcode_type?': PostcodeTypeParamSchema,
      'su_organisation_indicator?': SmallUserParamSchema,
      'box?': BoxParamSchema,
      'bias_postcode_outward?': BiasPostcodeOutwardParamSchema,
      'bias_postcode?': BiasPostcodeParamSchema,
      'bias_postcode_area?': BiasPostcodeAreaParamSchema,
      'bias_postcode_sector?': BiasPostcodeSectorParamSchema,
      'bias_post_town?': BiasPosttownParamSchema,
      'bias_thoroughfare?': BiasThoroughfareParamSchema,
      'bias_country?': BiasCountryParamSchema,
      'bias_lonlat?': BiasLonLatParamSchema,
    })['~standard'],
  },
  response: { '~standard': AddressResponseSchema['~standard'] },
})

export const getAutocompleteAddressesHandler = defineHandler({
  query: {
    '~standard': type({
      'api_key?': ApiKeyParamSchema,
      'query?': 'string',
      'context?': ContextSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe(
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        ),
      'postcode_outward?': PostcodeOutwardParamSchema,
      'postcode?': PostcodeParamSchema,
      'postcode_area?': PostcodeAreaParamSchema,
      'postcode_sector?': PostcodeSectorParamSchema,
      'post_town?': PostTownParamSchema,
      'uprn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
        ),
      'country?': CountryParamSchema,
      'postcode_type?': PostcodeTypeParamSchema,
      'su_organisation_indicator?': SmallUserParamSchema,
      'box?': BoxParamSchema,
      'bias_postcode_outward?': BiasPostcodeOutwardParamSchema,
      'bias_postcode?': BiasPostcodeParamSchema,
      'bias_postcode_area?': BiasPostcodeAreaParamSchema,
      'bias_postcode_sector?': BiasPostcodeSectorParamSchema,
      'bias_post_town?': BiasPosttownParamSchema,
      'bias_thoroughfare?': BiasThoroughfareParamSchema,
      'bias_country?': BiasCountryParamSchema,
      'bias_lonlat?': BiasLonLatParamSchema,
      'bias_ip?': BiasIpParamSchema,
    })['~standard'],
  },
  response: { '~standard': AutocompleteResponseSchema['~standard'] },
})

export const getAutocompleteAddressesAddressGbrHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': ApiKeyParamSchema })['~standard'] },
  response: { '~standard': GbrResolveAddressResponseSchema['~standard'] },
})

export const getAutocompleteAddressesAddressUsaHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': ApiKeyParamSchema })['~standard'] },
  response: { '~standard': UsaResolveAddressResponseSchema['~standard'] },
})

export const postCleanseAddressesHandler = defineHandler({
  query: { '~standard': type({ 'api_key?': ApiKeyParamSchema })['~standard'] },
  json: {
    '~standard': type({ query: type('string').describe('Freeform address input to cleanse\n') })[
      '~standard'
    ],
  },
  response: { '~standard': CleanseResponseSchema['~standard'] },
})

export const getEmailsHandler = defineHandler({
  query: { '~standard': type({ api_key: ApiKeyParamSchema, query: 'string' })['~standard'] },
  response: { '~standard': EmailResponseSchema['~standard'] },
})

export const getKeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  response: { '~standard': ApiKeyResponseSchema['~standard'] },
})

export const getKeysKeyConfigsHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  response: { '~standard': ConfigsResponseSchema['~standard'] },
})

export const postKeysKeyConfigsHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  json: { '~standard': ConfigNewParamSchema['~standard'] },
  response: { '~standard': ConfigResponseSchema['~standard'] },
})

export const getKeysKeyConfigsConfigHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema, config: ConfigParamSchema })['~standard'] },
  response: { '~standard': ConfigResponseSchema['~standard'] },
})

export const postKeysKeyConfigsConfigHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema, config: ConfigParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  json: { '~standard': ConfigUpdateParamSchema['~standard'] },
  response: { '~standard': ConfigResponseSchema['~standard'] },
})

export const deleteKeysKeyConfigsConfigHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema, config: ConfigParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  response: {
    '~standard': type({
      code: '2000',
      message: "'Success'",
      result: type({ deleted: 'number >= 0' }),
    })['~standard'],
  },
})

export const getKeysKeyDetailsHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  response: { '~standard': ApiKeyDetailsResponseSchema['~standard'] },
})

export const getKeysKeyLicenseesHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: {
    '~standard': type({
      'starting_after?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'user_token?': UserTokenParamSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe(
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        ),
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': LicenseesResponseSchema['~standard'] },
})

export const postKeysKeyLicenseesHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  json: { '~standard': LicenseeEditableSchema['~standard'] },
  response: { '~standard': LicenseeResponseSchema['~standard'] },
})

export const getKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: {
    '~standard': type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })['~standard'],
  },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  response: { '~standard': LicenseeResponseSchema['~standard'] },
})

export const putKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: {
    '~standard': type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })['~standard'],
  },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  json: { '~standard': LicenseeEditableSchema['~standard'] },
  response: { '~standard': LicenseeResponseSchema['~standard'] },
})

export const deleteKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: {
    '~standard': type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })['~standard'],
  },
  query: { '~standard': type({ 'user_token?': UserTokenParamSchema })['~standard'] },
  response: {
    '~standard': type({
      code: '2000',
      message: "'Success'",
      result: type({ deleted: 'number >= 0' }),
    })['~standard'],
  },
})

export const getKeysKeyLookupsHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
        ),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
        ),
      'licensee?': LicenseeParamSchema,
    })['~standard'],
  },
})

export const getKeysKeyUsageHandler = defineHandler({
  param: { '~standard': type({ key: ApiKeyParamSchema })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
        ),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
        ),
      'tags?': TagsParamSchema,
      'licensee?': LicenseeParamSchema,
    })['~standard'],
  },
  response: { '~standard': ApiKeyUsageResponseSchema['~standard'] },
})

export const getPhoneNumbersHandler = defineHandler({
  query: { '~standard': type({ api_key: ApiKeyParamSchema, query: 'string' })['~standard'] },
  response: { '~standard': PhoneNumberResponseSchema['~standard'] },
})

export const getPlacesHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: ApiKeyParamSchema,
      'query?': 'string',
      'country_iso?': CountryIsoParamSchema,
      'bias_country_iso?': BiasCountryIsoParamSchema,
      'bias_lonlat?': BiasLonLatParamSchema,
      'bias_ip?': BiasIpParamSchema,
    })['~standard'],
  },
  response: { '~standard': PlaceResponseSchema['~standard'] },
})

export const getPlacesPlaceHandler = defineHandler({
  param: { '~standard': type({ place: 'string' })['~standard'] },
  query: { '~standard': type({ 'api_key?': ApiKeyParamSchema })['~standard'] },
  response: { '~standard': ResolvePlaceResponseSchema['~standard'] },
})

export const getPostcodesPostcodeHandler = defineHandler({
  param: { '~standard': type({ postcode: PafPostcodeSchema })['~standard'] },
  query: {
    '~standard': type({
      'api_key?': ApiKeyParamSchema,
      'filter?': FilterParamSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
        .describe(
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PostcodeResponseSchema['~standard'] },
})

export const getUdprnUdprnHandler = defineHandler({
  param: { '~standard': type({ udprn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema })['~standard'],
  },
  response: { '~standard': UDPRNResponseSchema['~standard'] },
})

export const getUmprnUmprnHandler = defineHandler({
  param: { '~standard': type({ umprn: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema })['~standard'],
  },
  response: { '~standard': UMPRNResponseSchema['~standard'] },
})
