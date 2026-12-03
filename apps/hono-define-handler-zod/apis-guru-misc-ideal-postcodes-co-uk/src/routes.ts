import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressLatitudeParamSchema = z
  .float32()
  .min(-90)
  .max(90)
  .meta({
    description:
      'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
    examples: [51.503541],
  })

export type AddressLatitudeParam = z.infer<typeof AddressLatitudeParamSchema>

export const AddressLongitudeParamSchema = z
  .float32()
  .min(-90)
  .max(90)
  .meta({
    description:
      'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
    examples: [-0.12767],
  })

export type AddressLongitudeParam = z.infer<typeof AddressLongitudeParamSchema>

export const PafAdministrativeCountySchema = z
  .string()
  .meta({
    description:
      'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
    examples: [''],
  })

export type PafAdministrativeCounty = z.infer<typeof PafAdministrativeCountySchema>

export const PafBuildingNameSchema = z
  .string()
  .max(50)
  .meta({
    description:
      'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
    examples: [''],
  })

export type PafBuildingName = z.infer<typeof PafBuildingNameSchema>

export const PafBuildingNumberSchema = z
  .string()
  .max(4)
  .meta({
    description: 'Number to identify premise on a thoroughfare or dependant thoroughfare.',
    examples: ['10'],
  })

export type PafBuildingNumber = z.infer<typeof PafBuildingNumberSchema>

export const PafCountrySchema = z
  .string()
  .meta({ description: '  Full country names (ISO 3166)\n', examples: ['England'] })

export type PafCountry = z.infer<typeof PafCountrySchema>

export const PafCountryIsoSchema = z
  .string()
  .meta({ description: '  3 letter country code (ISO 3166-1)\n' })

export type PafCountryIso = z.infer<typeof PafCountryIsoSchema>

export const PafCountryIso2Schema = z
  .string()
  .meta({ description: ' 2 letter country code (ISO 3166-1)\n' })

export type PafCountryIso2 = z.infer<typeof PafCountryIso2Schema>

export const PafCountySchema = z
  .string()
  .meta({
    description:
      'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
    examples: ['London'],
  })

export type PafCounty = z.infer<typeof PafCountySchema>

export const PafDatasetSchema = z
  .string()
  .meta({ description: 'Indicates the provenance of an address' })

export type PafDataset = z.infer<typeof PafDatasetSchema>

export const PafDeliveryPointSuffixSchema = z
  .string()
  .meta({
    description:
      "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
    examples: ['1A'],
  })

export type PafDeliveryPointSuffix = z.infer<typeof PafDeliveryPointSuffixSchema>

export const PafDepartmentNameSchema = z
  .string()
  .max(60)
  .meta({
    description:
      'Used to supplment Organisation Name to identify a deparment within the organisation.',
    examples: [''],
  })

export type PafDepartmentName = z.infer<typeof PafDepartmentNameSchema>

export const PafDependantLocalitySchema = z
  .string()
  .max(35)
  .meta({
    description:
      'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
    examples: [''],
  })

export type PafDependantLocality = z.infer<typeof PafDependantLocalitySchema>

export const PafDependantThoroughfareSchema = z
  .string()
  .max(80)
  .meta({
    description:
      'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
    examples: [''],
  })

export type PafDependantThoroughfare = z.infer<typeof PafDependantThoroughfareSchema>

export const PafDistrictSchema = z
  .string()
  .meta({
    description: 'The current district/unitary authority to which the postcode has been assigned.',
    examples: ['Westminster'],
  })

export type PafDistrict = z.infer<typeof PafDistrictSchema>

export const PafDoubleDependantLocalitySchema = z
  .string()
  .max(35)
  .meta({
    description:
      'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
    examples: [''],
  })

export type PafDoubleDependantLocality = z.infer<typeof PafDoubleDependantLocalitySchema>

export const EastingsSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z
      .number()
      .min(0)
      .max(999999)
      .meta({ description: 'Metres offset east from origin', examples: [9382] }),
  ])
  .meta({
    description:
      'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
  })

export type Eastings = z.infer<typeof EastingsSchema>

export const IDSchema = z
  .string()
  .meta({
    description: 'Global unique internally generated identifier for an address',
    examples: ['paf_8387729'],
  })

export type ID = z.infer<typeof IDSchema>

export const PafLanguageSchema = z
  .string()
  .meta({ description: 'Language represented by 2 letter ISO Code (639-1)\n' })

export type PafLanguage = z.infer<typeof PafLanguageSchema>

export const LatitudeSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z
      .number()
      .min(-90)
      .max(90)
      .meta({ description: 'Represents latitude', examples: [52.938278] }),
  ])
  .meta({
    description:
      'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
  })

export type Latitude = z.infer<typeof LatitudeSchema>

export const PafLine1Schema = z
  .string()
  .meta({
    description:
      'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
    examples: ['Prime Minister &amp; First Lord of Treasury'],
  })

export type PafLine1 = z.infer<typeof PafLine1Schema>

export const PafLine2Schema = z
  .string()
  .meta({
    description:
      'Second Address Line. Often contains thoroughfare and locality information. May be empty',
    examples: ['10 Downing Street'],
  })

export type PafLine2 = z.infer<typeof PafLine2Schema>

export const PafLine3Schema = z
  .string()
  .meta({ description: 'Third address line. May be empty.', examples: [''] })

export type PafLine3 = z.infer<typeof PafLine3Schema>

export const LongitudeSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z
      .number()
      .min(-180)
      .max(180)
      .meta({ description: 'Represents longitude', examples: [0.002823] }),
  ])
  .meta({
    description:
      'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
  })

export type Longitude = z.infer<typeof LongitudeSchema>

export const NorthingsSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z
      .number()
      .min(0)
      .max(999999)
      .meta({ description: 'Metres offset north from origin', examples: [123932] }),
  ])
  .meta({
    description:
      'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
  })

export type Northings = z.infer<typeof NorthingsSchema>

export const PafOrganisationNameSchema = z
  .string()
  .max(60)
  .meta({
    description:
      'Used to supplment Organisation Name to identify a deparment within the organisation',
    examples: ['Prime Minister &amp; First Lord Of The Treasury'],
  })

export type PafOrganisationName = z.infer<typeof PafOrganisationNameSchema>

export const PafPoboxSchema = z
  .string()
  .max(6)
  .meta({
    description:
      'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
    examples: ['100'],
  })

export type PafPobox = z.infer<typeof PafPoboxSchema>

export const PafPostTownSchema = z
  .string()
  .max(30)
  .meta({
    description:
      'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
    examples: ['London'],
  })

export type PafPostTown = z.infer<typeof PafPostTownSchema>

export const PafPostalCountySchema = z
  .string()
  .meta({
    description:
      'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
    examples: ['London'],
  })

export type PafPostalCounty = z.infer<typeof PafPostalCountySchema>

export const PafPostcodeSchema = z
  .string()
  .min(6)
  .max(8)
  .meta({
    description: 'Correctly formatted postcode. Capitalised and spaced.',
    examples: ['SW1A 2AA'],
  })

export type PafPostcode = z.infer<typeof PafPostcodeSchema>

export const PafPostcodeInwardSchema = z
  .string()
  .length(3)
  .meta({
    description:
      'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
    examples: ['2AA'],
  })

export type PafPostcodeInward = z.infer<typeof PafPostcodeInwardSchema>

export const PafPostcodeOutwardSchema = z
  .string()
  .min(2)
  .max(4)
  .meta({
    description:
      'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
    examples: ['SW1A'],
  })

export type PafPostcodeOutward = z.infer<typeof PafPostcodeOutwardSchema>

export const PafPostcodeTypeSchema = z
  .enum(['S', 'L'])
  .meta({
    description:
      "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
  })

export type PafPostcodeType = z.infer<typeof PafPostcodeTypeSchema>

export const PafPremiseSchema = z
  .string()
  .max(84)
  .meta({
    description:
      "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
    examples: ['10'],
  })

export type PafPremise = z.infer<typeof PafPremiseSchema>

export const PafSuOrganisationIndicatorSchema = z
  .string()
  .meta({
    description:
      "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
    examples: ['Y'],
  })

export type PafSuOrganisationIndicator = z.infer<typeof PafSuOrganisationIndicatorSchema>

export const PafSubBuildingNameSchema = z
  .string()
  .max(30)
  .meta({
    description:
      'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
    examples: ['Flat 1'],
  })

export type PafSubBuildingName = z.infer<typeof PafSubBuildingNameSchema>

export const PafThoroughfareSchema = z
  .string()
  .max(80)
  .meta({
    description:
      'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
    examples: ['Downing Street'],
  })

export type PafThoroughfare = z.infer<typeof PafThoroughfareSchema>

export const PafTraditionalCountySchema = z
  .string()
  .meta({
    description:
      'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
    examples: ['Greater London'],
  })

export type PafTraditionalCounty = z.infer<typeof PafTraditionalCountySchema>

export const PafUdprnSchema = z
  .int32()
  .meta({
    description:
      'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
    examples: [23747771],
  })

export type PafUdprn = z.infer<typeof PafUdprnSchema>

export const PafUmprnSchema = z
  .xor([
    z
      .string()
      .meta({ description: 'If premise is not multiple occupancy, this will be an empty string' }),
    z
      .number()
      .min(0)
      .max(99999999)
      .meta({
        description: 'If premise is multiple occupancy, this will be an integer',
        examples: [983729],
      }),
  ])
  .meta({
    description:
      'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
  })

export type PafUmprn = z.infer<typeof PafUmprnSchema>

export const PafUprnSchema = z
  .string()
  .meta({
    description:
      'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
  })

export type PafUprn = z.infer<typeof PafUprnSchema>

export const PafWardSchema = z
  .string()
  .meta({
    description:
      'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
    examples: ["St. James'"],
  })

export type PafWard = z.infer<typeof PafWardSchema>

export const PafBaseSchema = z.object({
  administrative_county: PafAdministrativeCountySchema,
  building_name: PafBuildingNameSchema,
  building_number: PafBuildingNumberSchema,
  country: PafCountrySchema,
  country_iso: PafCountryIsoSchema,
  country_iso_2: PafCountryIso2Schema,
  county: PafCountySchema,
  county_code: z
    .string()
    .meta({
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
})

export type PafBase = z.infer<typeof PafBaseSchema>

export const PafAddressSchema = z
  .intersection(
    PafBaseSchema,
    z.object({
      country: z
        .enum([
          'England',
          'Scotland',
          'Wales',
          'Northern Ireland',
          'Jersey',
          'Guernsey',
          'Isle of Man',
        ])
        .exactOptional(),
      country_iso: z.enum(['GBR', 'IMN', 'JEY', 'GGY']).exactOptional(),
      country_iso_2: z.enum(['GB', 'IM', 'JE', 'GG']).exactOptional(),
      dataset: z.literal('paf').exactOptional(),
      language: z.literal('en').exactOptional(),
    }),
  )
  .meta({
    description:
      'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
  })

export type PafAddress = z.infer<typeof PafAddressSchema>

export const MrAddressSchema = z
  .intersection(
    PafBaseSchema,
    z.object({
      country: z
        .enum([
          'England',
          'Scotland',
          'Wales',
          'Northern Ireland',
          'Jersey',
          'Guernsey',
          'Isle of Man',
        ])
        .exactOptional(),
      country_iso: z.enum(['GBR', 'IMN', 'JEY', 'GGY']).exactOptional(),
      country_iso_2: z.enum(['GB', 'IM', 'JE', 'GG']).exactOptional(),
      dataset: z.literal('mr').exactOptional(),
      language: z.literal('en').exactOptional(),
    }),
  )
  .meta({
    description:
      'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
  })

export type MrAddress = z.infer<typeof MrAddressSchema>

export const NybAddressSchema = z
  .intersection(
    PafBaseSchema,
    z.object({
      country: z
        .enum([
          'England',
          'Scotland',
          'Wales',
          'Northern Ireland',
          'Jersey',
          'Guernsey',
          'Isle of Man',
        ])
        .exactOptional(),
      country_iso: z.enum(['GBR', 'IMN', 'JEY', 'GGY']).exactOptional(),
      country_iso_2: z.enum(['GB', 'IM', 'JE', 'GG']).exactOptional(),
      dataset: z.literal('nyb').exactOptional(),
      language: z.literal('en').exactOptional(),
    }),
  )
  .meta({
    description:
      'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
  })

export type NybAddress = z.infer<typeof NybAddressSchema>

export const WelshPafAddressSchema = z
  .intersection(
    PafBaseSchema,
    z.object({
      country: z.literal('Wales').exactOptional(),
      country_iso: z.literal('GBR').exactOptional(),
      country_iso_2: z.literal('GB').exactOptional(),
      dataset: z.literal('pafw').exactOptional(),
      language: z.literal('cy').exactOptional(),
    }),
  )
  .meta({ description: 'Welsh language alternative for a PAF Address' })

export type WelshPafAddress = z.infer<typeof WelshPafAddressSchema>

export const PafAliasAddressSchema = z
  .intersection(
    PafBaseSchema,
    z.object({
      country: z
        .enum([
          'England',
          'Scotland',
          'Wales',
          'Northern Ireland',
          'Jersey',
          'Guernsey',
          'Isle of Man',
        ])
        .exactOptional(),
      country_iso: z.enum(['GBR', 'IMN', 'JEY', 'GGY']).exactOptional(),
      country_iso_2: z.enum(['GB', 'IM', 'JE', 'GG']).exactOptional(),
      dataset: z.literal('pafa').exactOptional(),
      language: z.literal('en').exactOptional(),
    }),
  )
  .meta({
    description:
      'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
  })

export type PafAliasAddress = z.infer<typeof PafAliasAddressSchema>

export const AddressResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.object({
    hits: z
      .array(
        z.xor([
          PafAddressSchema,
          MrAddressSchema,
          NybAddressSchema,
          WelshPafAddressSchema,
          PafAliasAddressSchema,
        ]),
      )
      .meta({ description: 'List of matching addresses\n' }),
    limit: z
      .int32()
      .min(0)
      .max(100)
      .default(10)
      .meta({ examples: [10] }),
    page: z
      .int32()
      .min(0)
      .max(10)
      .default(0)
      .meta({ examples: [0] }),
    total: z.int32().min(0).max(10000),
  }),
})

export type AddressResponse = z.infer<typeof AddressResponseSchema>

export const AddressSuggestionSchema = z
  .object({
    id: IDSchema,
    suggestion: z
      .string()
      .meta({
        description: 'Address Suggestion to be displayed to the user',
        examples: ['Flat 6, 12 Roskear, Camborne, TR14'],
      }),
    urls: z.object({}),
  })
  .meta({ description: 'Represents an address suggestion for any address in the world' })

export type AddressSuggestion = z.infer<typeof AddressSuggestionSchema>

export const ContextSchema = z
  .string()
  .meta({ description: 'Limits search results within a geographical boundary or country.' })

export type Context = z.infer<typeof ContextSchema>

export const NoContextSchema = z
  .literal('')
  .meta({ description: 'Empty string if no context is provided or key check has failed' })

export type NoContext = z.infer<typeof NoContextSchema>

export const AvailableContextsSchema = z
  .array(
    z.object({
      description: z
        .string()
        .meta({
          description: 'Country descriptor to show in Address Finder\n',
          examples: ['United States'],
        }),
      emoji: z.string().meta({ description: 'Emoji text icon', examples: ['🇺🇸'] }),
      iso_2: z.string().meta({ description: '2 letter ISO code', examples: ['US'] }),
      iso_3: z.string().meta({ description: '3 letter ISO code', examples: ['USA'] }),
      rgeo: z
        .boolean()
        .meta({
          description: 'Indicates availability of reverse geolocation search\n',
          examples: [true],
        }),
    }),
  )
  .meta({ description: 'A list of available contexts for a key' })

export type AvailableContexts = z.infer<typeof AvailableContextsSchema>

export const ApiKeySchema = z.object({
  available: z
    .boolean()
    .meta({
      description:
        'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
      examples: [true],
    }),
  context: z
    .xor([ContextSchema, NoContextSchema])
    .meta({
      description:
        'Returns current context if it is in the list of available contexts for this key.\n',
    }),
  contexts: AvailableContextsSchema,
})

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiKeyAutomatedTopupSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates whether automated top-ups are enabled', examples: [true] }),
  })
  .meta({ description: 'Automated topup status' })

export type ApiKeyAutomatedTopup = z.infer<typeof ApiKeyAutomatedTopupSchema>

export const ApiKeyCurrentPurchaseSchema = z.object({
  consumed: z
    .int32()
    .min(0)
    .meta({ description: 'Number of consumed lookups off this purchase.', examples: [121] }),
  expires: z
    .string()
    .meta({
      description:
        '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
      examples: ['2022-01-06T11:41:27.092Z'],
    }),
  purchased: z
    .int32()
    .min(0)
    .meta({ description: 'Number of procured lookups from this purchase.', examples: [20000] }),
})

export type ApiKeyCurrentPurchase = z.infer<typeof ApiKeyCurrentPurchaseSchema>

export const ApiKeyDailyLimitSchema = z.object({
  consumed: z
    .int32()
    .min(0)
    .meta({
      description: 'Number of lookups performed today which count towards your daily limit.',
      examples: [288],
    }),
  limit: z
    .int32()
    .min(0)
    .meta({
      description:
        '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
      examples: [1000],
    }),
})

export type ApiKeyDailyLimit = z.infer<typeof ApiKeyDailyLimitSchema>

export const ApiKeyDatasetsSchema = z
  .object({
    ecad: z
      .boolean()
      .meta({ description: 'IE Address File. Eircode Address Database', examples: [false] }),
    ecaf: z
      .boolean()
      .meta({ description: 'IE Base Address File. Eircode Address File', examples: [false] }),
    herewe: z
      .boolean()
      .meta({ description: 'Western Europe Address File', examples: [true] })
      .exactOptional(),
    mr: z.boolean().meta({ description: 'UK Multiple Residence Dataset', examples: [true] }),
    nyb: z.boolean().meta({ description: 'UK Not Yet Built Dataset', examples: [false] }),
    paf: z
      .boolean()
      .meta({ description: 'UK Main Address File (Postcode Address File)', examples: [true] }),
    pafa: z.boolean().meta({ description: 'UK Property Alias dataset', examples: [false] }),
    pafw: z.boolean().meta({ description: 'UK Welsh Language Dataset', examples: [false] }),
    usps: z.boolean().meta({ description: 'US Address Dataset', examples: [true] }),
  })
  .meta({
    description:
      'Indicates which datasets are available and added by default to the address responses',
  })

export type ApiKeyDatasets = z.infer<typeof ApiKeyDatasetsSchema>

export const ApiKeyIndividualLimitSchema = z.object({
  limit: z
    .int32()
    .min(0)
    .meta({
      description:
        '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
      examples: [30],
    }),
})

export type ApiKeyIndividualLimit = z.infer<typeof ApiKeyIndividualLimitSchema>

export const ApiKeyNotificationsSchema = z.object({
  emails: z
    .array(z.string().meta({ examples: ['person@example.com'] }))
    .meta({
      description:
        'A list of email addresses designated by you to receive notifications about this key.',
    }),
  enabled: z.boolean().meta({ description: 'Indicates whether email notifications are enabled.' }),
})

export type ApiKeyNotifications = z.infer<typeof ApiKeyNotificationsSchema>

export const ApiKeyDetailsSchema = z
  .looseObject({
    allowed_urls: z
      .array(z.string())
      .meta({
        description: 'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
      }),
    automated_topups: ApiKeyAutomatedTopupSchema,
    current_purchases: z
      .array(ApiKeyCurrentPurchaseSchema)
      .meta({ description: 'Current balance purchases attached to key.' }),
    daily_limit: ApiKeyDailyLimitSchema,
    datasets: ApiKeyDatasetsSchema.exactOptional(),
    individual_limit: ApiKeyIndividualLimitSchema,
    lookups_remaining: z
      .int32()
      .min(0)
      .meta({ examples: [19889] }),
    notifications: ApiKeyNotificationsSchema.exactOptional(),
  })
  .refine((val) => ['notificatinos'].every((key) => key in val))

export type ApiKeyDetails = z.infer<typeof ApiKeyDetailsSchema>

export const ApiKeyDetailsResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: ApiKeyDetailsSchema,
})

export type ApiKeyDetailsResponse = z.infer<typeof ApiKeyDetailsResponseSchema>

export const ApiKeyParamSchema = z
  .string()
  .meta({
    description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    examples: ['ak_test'],
  })

export type ApiKeyParam = z.infer<typeof ApiKeyParamSchema>

export const ApiKeyResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: ApiKeySchema,
})

export type ApiKeyResponse = z.infer<typeof ApiKeyResponseSchema>

export const KeyUsageResultSchema = z.object({
  dailyCount: z
    .array(
      z.object({
        count: z.int32().meta({ examples: [132] }),
        date: z.string().meta({ examples: ['2015-01-22T00:00:00.000Z'] }),
      }),
    )
    .meta({
      description:
        'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
    }),
  end: z
    .string()
    .meta({ description: 'End date in ISO 8601 format.', examples: ['2015-01-23T15:08:06.609Z'] }),
  start: z
    .string()
    .meta({
      description: 'Start date in ISO 8601 format.',
      examples: ['2015-01-22T15:08:06.609Z'],
    }),
  total: z
    .int32()
    .meta({ description: 'Total of paid lookups performed in specified period.', examples: [132] }),
})

export type KeyUsageResult = z.infer<typeof KeyUsageResultSchema>

export const ApiKeyUsageResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: KeyUsageResultSchema,
})

export type ApiKeyUsageResponse = z.infer<typeof ApiKeyUsageResponseSchema>

export const UkAddressSuggestionSchema = z
  .object({
    id: IDSchema,
    suggestion: z
      .string()
      .meta({
        description: 'Address suggestion for a given query.',
        examples: ['Flat 6, 12 Roskear, Camborne, TR14'],
      }),
    udprn: PafUdprnSchema,
    umprn: z
      .number()
      .meta({
        description:
          'Optionally returned field, representing the UMPRN of a Multiple Residence household',
        examples: [51103417],
      })
      .exactOptional(),
    urls: z.object({
      udprn: z
        .string()
        .meta({
          description:
            'URL to retrieve the entire details for a given address suggestion by the UDPRN',
          examples: ['/v1/udprn/50985827'],
        }),
      umprn: z
        .string()
        .meta({
          description:
            'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
          examples: ['/v1/umprn/51103417'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
  })

export type UkAddressSuggestion = z.infer<typeof UkAddressSuggestionSchema>

export const AutocompleteResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.object({ hits: z.array(z.xor([AddressSuggestionSchema, UkAddressSuggestionSchema])) }),
})

export type AutocompleteResponse = z.infer<typeof AutocompleteResponseSchema>

export const ErrorResponseSchema = z.object({
  code: z
    .int32()
    .meta({
      description:
        'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
    }),
  message: z
    .string()
    .meta({ description: 'Human readable error message supplied with every error response.' }),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const BadRequestResponseSchema = z.intersection(
  ErrorResponseSchema,
  z.object({
    code: z.int32().meta({ description: '`400X` type error response code' }),
    errors: z
      .array(
        z.object({
          errorCode: z
            .string()
            .meta({ examples: ['required.openapi.validation'] })
            .exactOptional(),
          message: z
            .string()
            .meta({
              description: 'Indicates location of error in request query or URL parameter',
              examples: ["should have required property 'type'"],
            }),
          path: z
            .string()
            .meta({
              description: 'Indicates location of error in request query or URL parameter',
              examples: ['.query.type'],
            }),
        }),
      )
      .exactOptional(),
    message: z.string().meta({ description: 'Bad request error description' }),
  }),
)

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const BiasCountryIsoParamSchema = z
  .string()
  .meta({
    description:
      'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
    examples: ['GBR'],
  })

export type BiasCountryIsoParam = z.infer<typeof BiasCountryIsoParamSchema>

export const BiasCountryParamSchema = z
  .string()
  .meta({
    description:
      'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
  })

export type BiasCountryParam = z.infer<typeof BiasCountryParamSchema>

export const BiasIpParamSchema = z
  .literal('true')
  .meta({
    description:
      'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
    examples: ['true'],
  })

export type BiasIpParam = z.infer<typeof BiasIpParamSchema>

export const BiasLonLatParamSchema = z
  .string()
  .meta({
    description:
      'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
    examples: ['-2.095,57.15,100'],
  })

export type BiasLonLatParam = z.infer<typeof BiasLonLatParamSchema>

export const BiasPostcodeAreaParamSchema = z
  .string()
  .meta({
    description:
      'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
    examples: ['The postcode area of SW1A 2AA and N1 6RT are SW and N respectively'],
  })

export type BiasPostcodeAreaParam = z.infer<typeof BiasPostcodeAreaParamSchema>

export const BiasPostcodeOutwardParamSchema = z
  .string()
  .meta({ description: 'Bias by outward code' })

export type BiasPostcodeOutwardParam = z.infer<typeof BiasPostcodeOutwardParamSchema>

export const BiasPostcodeParamSchema = z
  .string()
  .meta({
    description:
      'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
    examples: ['/addresses?postcode=SW1A2AA&q=10'],
  })

export type BiasPostcodeParam = z.infer<typeof BiasPostcodeParamSchema>

export const BiasPostcodeSectorParamSchema = z
  .string()
  .meta({
    description: 'Bias by postcode sector, the outward code plus first numeric of the inward code.',
    examples: ['SW1A 2AA is SW1A 2'],
  })

export type BiasPostcodeSectorParam = z.infer<typeof BiasPostcodeSectorParamSchema>

export const BiasPosttownParamSchema = z.string().meta({ description: 'Bias by town.' })

export type BiasPosttownParam = z.infer<typeof BiasPosttownParamSchema>

export const BiasThoroughfareParamSchema = z.string().meta({ description: 'Bias by street name.' })

export type BiasThoroughfareParam = z.infer<typeof BiasThoroughfareParamSchema>

export const BoxParamSchema = z
  .string()
  .meta({
    description:
      'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
    examples: ['2.095,57.15,-2.096,57.14'],
  })

export type BoxParam = z.infer<typeof BoxParamSchema>

export const CarrierSchema = z
  .object({
    country: z
      .string()
      .nullable()
      .meta({
        description: 'Country that number is associated with. In ISO 3166-1 alpha-2 format.',
        examples: ['GB'],
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The full name of the carrier that number is associated with.',
        examples: ['BT Group'],
      }),
    network_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
        examples: ['234'],
      }),
    network_type: z
      .enum([
        'mobile',
        'landline',
        'landline_premium',
        'landline_tollfree',
        'virtual',
        'unknown',
        'pager',
      ])
      .nullable()
      .meta({ description: 'Type of network that number is associated with.' }),
  })
  .nullable()

export type Carrier = z.infer<typeof CarrierSchema>

export const GbrCleanseMatchSchema = z.object({
  confidence: z
    .number()
    .min(0)
    .max(1)
    .meta({
      description:
        'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
    }),
  count: z
    .number()
    .min(0)
    .max(10)
    .meta({
      description:
        'The number of addresses we matched to the input. We return the closest match by default.\n',
    }),
  fit: z
    .number()
    .min(0)
    .max(1)
    .meta({
      description:
        'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
    }),
  locality_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the locality' }),
  match: z
    .xor([
      PafAddressSchema,
      MrAddressSchema,
      NybAddressSchema,
      PafAliasAddressSchema,
      WelshPafAddressSchema,
    ])
    .meta({ description: 'Nearest matching address' }),
  organisation_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the organisation' }),
  post_town_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the post_town' }),
  postcode_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the postcode' }),
  premise_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the premise' }),
  query: z.string().meta({ description: 'Originally submitted query' }),
  thoroughfare_match: z
    .enum(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA'])
    .meta({ description: 'Match indicator for the street' }),
})

export type GbrCleanseMatch = z.infer<typeof GbrCleanseMatchSchema>

export const GbrCleanseNoMatchSchema = z.object({
  confidence: z.literal(0).meta({ description: '' }),
  count: z.literal(0).meta({ description: '' }),
  fit: z.literal(0).meta({ description: '' }),
  locality_match: z.literal('NO_MATCH').meta({ description: '' }),
  match: z.literal(null).nullable().meta({ description: 'Nearest matching address' }),
  organisation_match: z.literal('NO_MATCH').meta({ description: '' }),
  post_town_match: z.literal('NO_MATCH').meta({ description: '' }),
  postcode_match: z.literal('NO_MATCH').meta({ description: '' }),
  premise_match: z.literal('NO_MATCH').meta({ description: '' }),
  query: z.string().meta({ description: 'Originally submitted query' }),
  thoroughfare_match: z.literal('NO_MATCH').meta({ description: '' }),
})

export type GbrCleanseNoMatch = z.infer<typeof GbrCleanseNoMatchSchema>

export const CleanseResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([GbrCleanseMatchSchema, GbrCleanseNoMatchSchema]),
})

export type CleanseResponse = z.infer<typeof CleanseResponseSchema>

export const ConfigSchema = z.object({
  createdAt: z
    .string()
    .meta({
      description: 'Timestamp for when the config was updated',
      examples: ['2016-01-21T17:14:49.971Z'],
    }),
  name: z
    .string()
    .meta({
      description: 'A unique name to identify the configuration payload',
      examples: ['woocommerce'],
    }),
  payload: z
    .string()
    .meta({
      description: 'A serialised payload of up to `4096` characters',
      examples: ['{\n  "removeOrganisation": false\n}\n'],
    }),
  updatedAt: z
    .string()
    .meta({
      description: 'Timestamp for when the config was created',
      examples: ['2016-01-21T17:14:49.971Z'],
    }),
})

export type Config = z.infer<typeof ConfigSchema>

export const ConfigNewParamSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'A unique name to identify the configuration payload',
        examples: ['woocommerce'],
      }),
    payload: z
      .string()
      .meta({
        description: 'A serialised payload of up to `4096` characters',
        examples: ['{\n  "removeOrganisation": false\n}\n'],
      }),
  })
  .meta({ description: 'Required configuration object parameters' })

export type ConfigNewParam = z.infer<typeof ConfigNewParamSchema>

export const ConfigParamSchema = z
  .string()
  .meta({ description: 'User provided configuration object name', examples: ['idpc-be'] })

export type ConfigParam = z.infer<typeof ConfigParamSchema>

export const ConfigResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: ConfigSchema,
})

export type ConfigResponse = z.infer<typeof ConfigResponseSchema>

export const ConfigUpdateParamSchema = z
  .object({
    payload: z
      .string()
      .meta({
        description: 'A serialised payload of up to `4096` characters',
        examples: ['{\n  "removeOrganisation": false\n}\n'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Config object update parameters' })

export type ConfigUpdateParam = z.infer<typeof ConfigUpdateParamSchema>

export const ConfigsResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z
    .object({ configs: z.array(ConfigSchema) })
    .meta({ description: 'List of configurations' }),
})

export type ConfigsResponse = z.infer<typeof ConfigsResponseSchema>

export const CountrySchema = z
  .enum([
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
  ])
  .meta({ description: '  Full country names (ISO 3166)\n', examples: ['England'] })

export type Country = z.infer<typeof CountrySchema>

export const CountryISOSchema = z
  .enum(['GBR', 'IMN', 'JEY', 'GGY', 'USA', 'PRI', 'GUM', 'IRL'])
  .meta({ description: '  3 letter country code (ISO 3166-1)\n' })

export type CountryISO = z.infer<typeof CountryISOSchema>

export const CountryISO2Schema = z
  .enum(['GB', 'IM', 'JE', 'GG', 'US', 'PR', 'GU', 'IE'])
  .meta({ description: ' 2 letter country code (ISO 3166-1)\n' })

export type CountryISO2 = z.infer<typeof CountryISO2Schema>

export const CountryIsoParamSchema = z
  .string()
  .meta({
    description:
      'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
    examples: ['GBR'],
  })

export type CountryIsoParam = z.infer<typeof CountryIsoParamSchema>

export const CountryParamSchema = z
  .string()
  .meta({
    description:
      'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
    examples: ['England'],
  })

export type CountryParam = z.infer<typeof CountryParamSchema>

export const DatasetSchema = z
  .enum(['paf', 'pafw', 'pafa', 'mr', 'nyb', 'usps', 'ecaf', 'ecad'])
  .meta({
    description:
      'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
  })

export type Dataset = z.infer<typeof DatasetSchema>

export const EircBaseSchema = z.object({
  address_reference: z
    .string()
    .min(0)
    .max(16)
    .meta({
      description:
        'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
    }),
  building_group: z
    .string()
    .min(0)
    .max(60)
    .meta({
      description:
        'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
      examples: ['Marrian Terrace'],
    }),
  building_name: z
    .string()
    .min(0)
    .max(60)
    .meta({
      description:
        'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
      examples: ['Rose Cottage'],
    }),
  building_number: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
      examples: [22],
    }),
  country: z.literal('Ireland').meta({ description: '  Full country names (ISO 3166)\n' }),
  country_iso: z.literal('IRL').meta({ description: '  3 letter country code (ISO 3166-1)\n' }),
  country_iso_2: z.literal('IE').meta({ description: ' 2 letter country code (ISO 3166-1)\n' }),
  dataset: z.string().meta({ description: 'Source of address' }),
  department: z
    .string()
    .min(0)
    .max(60)
    .meta({
      description:
        'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
      examples: ['Accounts Department'],
    }),
  eircode: z
    .string()
    .min(0)
    .max(60)
    .meta({
      description:
        'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
      examples: ['A65 R2AF'],
    }),
  id: IDSchema,
  language: z
    .enum(['en', 'ga'])
    .meta({ description: 'Language represented by 2 letter ISO Code (639-1)\n' }),
  latitude: LatitudeSchema,
  line_1: z.string().min(0).max(200).meta({ description: 'Address Line 1' }),
  line_2: z.string().min(0).max(200).meta({ description: 'Address Line 2' }),
  line_3: z.string().min(0).max(200).meta({ description: 'Address Line 3' }),
  line_4: z.string().min(0).max(200).meta({ description: 'Address Line 4' }),
  line_5: z.string().min(0).max(200).meta({ description: 'Address Line 5' }),
  line_6: z.string().min(0).max(200).meta({ description: 'Address Line 6' }),
  line_7: z.string().min(0).max(200).meta({ description: 'Address Line 7' }),
  line_8: z.string().min(0).max(200).meta({ description: 'Address Line 8' }),
  line_9: z.string().min(0).max(200).meta({ description: 'Address Line 9' }),
  longitude: LongitudeSchema,
  organisation: z
    .string()
    .min(0)
    .max(60)
    .meta({ description: 'Organisation name', examples: ['Oak Tree Limited'] }),
  post_county: z
    .string()
    .min(0)
    .max(30)
    .meta({
      description:
        'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
      examples: ['Cork'],
    }),
  primary_locality: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
      examples: ['Cookstown Industrial Estate'],
    }),
  primary_thoroughfare: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
      examples: ['Griffith Road'],
    }),
  secondary_locality: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
      examples: ['Manorhamilton'],
    }),
  secondary_thoroughfare: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
      examples: ['Navan Road'],
    }),
  sub_building_name: z
    .string()
    .min(0)
    .max(60)
    .meta({
      description: 'The sub-building refers to an apartment, flat or unit within a building.',
      examples: ['Flat 1'],
    }),
  tertiary_locality: z
    .string()
    .min(0)
    .max(40)
    .meta({
      description:
        'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
      examples: ['Dublin 14'],
    }),
})

export type EircBase = z.infer<typeof EircBaseSchema>

export const EcadAddressSchema = z
  .intersection(
    EircBaseSchema,
    z.object({
      address_point_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Address Point ID', examples: ['10098783'] })
        .exactOptional(),
      address_type: z
        .string()
        .min(0)
        .meta({
          description:
            'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
        })
        .exactOptional(),
      building_address_type: z
        .string()
        .min(0)
        .meta({
          description:
            'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
        })
        .exactOptional(),
      building_group_address_type: z
        .string()
        .min(0)
        .meta({
          description:
            'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
        })
        .exactOptional(),
      building_group_id: z
        .string()
        .meta({ description: 'Building Group ID', examples: ['10098783'] })
        .exactOptional(),
      building_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Building ID', examples: ['10098783'] })
        .exactOptional(),
      building_type: z
        .string()
        .min(0)
        .meta({
          description: 'Describes the type of building, e.g. detached, semi-detached, bungalow.',
        })
        .exactOptional(),
      building_use: z
        .enum(['R', 'C', 'B', 'U'])
        .meta({
          description:
            'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
        })
        .exactOptional(),
      dataset: z.literal('ecad').exactOptional(),
      ded_id: z
        .string()
        .min(0)
        .meta({
          description:
            'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        })
        .exactOptional(),
      ecad_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Unique 10 digit ECAD ID', examples: ['17000000'] })
        .exactOptional(),
      gaeltacht: z
        .boolean()
        .meta({
          description:
            'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
        })
        .exactOptional(),
      gaeltacht_id: z
        .string()
        .min(0)
        .meta({
          description:
            'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        })
        .exactOptional(),
      holiday_home: z
        .enum(['N', 'Y', ''])
        .meta({
          description: 'A Yes/No field, indicating whether or not the building is a holiday home.',
        })
        .exactOptional(),
      local_authority: z
        .string()
        .min(0)
        .meta({ description: 'Name of local authority' })
        .exactOptional(),
      nace_category: z
        .string()
        .min(0)
        .meta({ description: 'Name of the NACE Category' })
        .exactOptional(),
      nace_code: z
        .string()
        .min(0)
        .meta({ description: 'The NACE Code for the Category.' })
        .exactOptional(),
      nua: z
        .boolean()
        .meta({
          description:
            'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
        })
        .exactOptional(),
      org_vacant: z
        .enum(['Y', 'N', ''])
        .meta({ description: 'A Yes/No field, indicating whether the organisation is vacant.' })
        .exactOptional(),
      organisation_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Organisation ID', examples: ['10098783'] })
        .exactOptional(),
      post_county_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Post County ID', examples: ['10098783'] })
        .exactOptional(),
      post_town: z
        .string()
        .min(0)
        .meta({
          description:
            'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
        })
        .exactOptional(),
      post_town_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Post Town ID', examples: ['10098783'] })
        .exactOptional(),
      postaim_presort_152: z
        .string()
        .min(0)
        .meta({ description: 'An Post sorting information.' })
        .exactOptional(),
      postaim_presort_61: z
        .string()
        .min(0)
        .meta({ description: 'An Post sorting information.' })
        .exactOptional(),
      primary_locality_address_type: z
        .string()
        .min(0)
        .meta({
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        })
        .exactOptional(),
      primary_locality_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Primary Locality ID', examples: ['10098783'] })
        .exactOptional(),
      primary_thoroughfare_id: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'Primary Thoroughfare ID', examples: ['10098783'] })
        .exactOptional(),
      publicity_post_zone: z
        .string()
        .min(0)
        .meta({ description: 'An Post publicity post zone information.' })
        .exactOptional(),
      secondary_locality_address_type: z
        .string()
        .min(0)
        .meta({
          description:
            'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
        })
        .exactOptional(),
      secondary_locality_id: z
        .string()
        .meta({ description: 'Secondary Locality ID', examples: ['10098783'] })
        .exactOptional(),
      secondary_thoroughfare_id: z
        .string()
        .meta({ description: 'Secondary Thoroughfare ID', examples: ['10098783'] })
        .exactOptional(),
      small_area_id: z
        .string()
        .min(0)
        .meta({
          description:
            'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        })
        .exactOptional(),
      townland_id: z
        .string()
        .min(0)
        .meta({
          description:
            'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
        })
        .exactOptional(),
      under_construction: z
        .enum(['N', 'Y', ''])
        .meta({
          description:
            'A Yes/No field, indicating whether or not the building is under construction.',
        })
        .exactOptional(),
      vacant: z
        .enum(['Y', 'N', ''])
        .meta({ description: 'A Yes/No field, indicating whether the building is vacant.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The ECAD contains additional data for each ECAF address.' })

export type EcadAddress = z.infer<typeof EcadAddressSchema>

export const EcafAddressSchema = z
  .intersection(
    EircBaseSchema,
    z.object({
      dataset: z.literal('ecaf').exactOptional(),
      ecaf_id: z
        .string()
        .min(0)
        .max(10)
        .meta({
          description:
            'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
  })

export type EcafAddress = z.infer<typeof EcafAddressSchema>

export const EmailSchema = z.object({
  catchall: z
    .boolean()
    .meta({
      description: 'Returns `true` if this domain accepts all emails regardless of username',
    }),
  deliverable: z.boolean().meta({ description: 'Returns `true` if the email can be delivered' }),
  disposable: z
    .boolean()
    .meta({
      description: 'Returns `true` if email comes from a disposable email service like temp-mail',
    }),
  free: z
    .boolean()
    .meta({
      description:
        'Returns `true` if the email originates from a free service like Outlook or Gmail.',
    }),
  result: z.enum(['deliverable', 'not_deliverable']),
  role: z
    .boolean()
    .meta({
      description:
        'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
    }),
})

export type Email = z.infer<typeof EmailSchema>

export const UnknownEmailSchema = z.object({
  catchall: z.literal(null).nullable().meta({ description: 'Catch-all status is not known' }),
  deliverable: z.literal(null).nullable().meta({ description: 'Deliverability is not known' }),
  disposable: z.literal(null).nullable().meta({ description: 'Disposability is not known' }),
  free: z.literal(null).nullable().meta({ description: 'Free email provider is not known' }),
  result: z.literal('unknown'),
  role: z.literal(null).nullable().meta({ description: 'Role is not known' }),
})

export type UnknownEmail = z.infer<typeof UnknownEmailSchema>

export const EmailResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([EmailSchema, UnknownEmailSchema]),
})

export type EmailResponse = z.infer<typeof EmailResponseSchema>

export const EndParamSchema = z
  .int32()
  .meta({
    description:
      'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
    examples: [1418556477882],
  })

export type EndParam = z.infer<typeof EndParamSchema>

export const FilterParamSchema = z
  .string()
  .meta({
    description:
      'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
    examples: ['line_1,line_2,line_3'],
  })

export type FilterParam = z.infer<typeof FilterParamSchema>

export const LanguageSchema = z
  .enum(['en', 'cy', 'ga'])
  .meta({ description: 'Language represented by 2 letter ISO Code (639-1)\n' })

export type Language = z.infer<typeof LanguageSchema>

export const AddressSecondaryAbbreviationSchema = z
  .string()
  .meta({
    description:
      'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
  })

export type AddressSecondaryAbbreviation = z.infer<typeof AddressSecondaryAbbreviationSchema>

export const BaseAlternateCodeSchema = z
  .enum(['A', 'B', ''])
  .meta({
    description:
      'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
  })

export type BaseAlternateCode = z.infer<typeof BaseAlternateCodeSchema>

export const BuildingOrFirmNameSchema = z
  .string()
  .meta({
    description:
      'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
    examples: ['POSTMASTER'],
  })

export type BuildingOrFirmName = z.infer<typeof BuildingOrFirmNameSchema>

export const CarrierRouteIdSchema = z
  .string()
  .meta({
    description:
      'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
    examples: ['R012'],
  })

export type CarrierRouteId = z.infer<typeof CarrierRouteIdSchema>

export const CarrierRouteRateSortationSchema = z
  .string()
  .meta({
    description:
      'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
  })

export type CarrierRouteRateSortation = z.infer<typeof CarrierRouteRateSortationSchema>

export const CitySchema = z
  .string()
  .meta({
    description:
      'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
    examples: ['HOLTSVILLE'],
  })

export type City = z.infer<typeof CitySchema>

export const CityAbbreviationSchema = z
  .string()
  .meta({
    description:
      'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
    examples: ['W TOWNSHEND'],
  })

export type CityAbbreviation = z.infer<typeof CityAbbreviationSchema>

export const CityStateMailingNameIndicatorSchema = z
  .string()
  .meta({
    description:
      'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
  })

export type CityStateMailingNameIndicator = z.infer<typeof CityStateMailingNameIndicatorSchema>

export const CityStateNameFacilityCodeSchema = z
  .enum(['B', 'C', 'N', 'P', 'S', 'U', 'Y', ''])
  .meta({
    description:
      'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
  })

export type CityStateNameFacilityCode = z.infer<typeof CityStateNameFacilityCodeSchema>

export const CongressionalDistrictNumberSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z.number().meta({ description: 'Congressional district number', examples: [6] }),
  ])
  .meta({
    description:
      'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
  })

export type CongressionalDistrictNumber = z.infer<typeof CongressionalDistrictNumberSchema>

export const UspsCountrySchema = z
  .enum(['United States', 'Guam', 'Puerto Rico'])
  .meta({ description: '  Full country names (ISO 3166)\n' })

export type UspsCountry = z.infer<typeof UspsCountrySchema>

export const UspsCountryIsoSchema = z
  .enum(['USA', 'PRI', 'GUM'])
  .meta({ description: '  3 letter country code (ISO 3166-1)\n' })

export type UspsCountryIso = z.infer<typeof UspsCountryIsoSchema>

export const UspsCountryIso2Schema = z
  .enum(['US', 'PR', 'GU'])
  .meta({ description: ' 2 letter country code (ISO 3166-1)\n' })

export type UspsCountryIso2 = z.infer<typeof UspsCountryIso2Schema>

export const CountySchema = z
  .string()
  .meta({
    description:
      'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
    examples: ['Suffolk'],
  })

export type County = z.infer<typeof CountySchema>

export const CountyNumberSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z.number().meta({ description: 'FIPS code', examples: [53] }),
  ])
  .meta({
    description:
      'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
  })

export type CountyNumber = z.infer<typeof CountyNumberSchema>

export const UspsDatasetSchema = z
  .literal('usps')
  .meta({ description: 'Identifies the address as sourced from USPS' })

export type UspsDataset = z.infer<typeof UspsDatasetSchema>

export const FinanceNumberSchema = z
  .xor([
    z.string().meta({ description: 'Empty string `""` if not available' }),
    z.number().meta({ description: 'Finance Number', examples: [351560] }),
  ])
  .meta({
    description:
      'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
  })

export type FinanceNumber = z.infer<typeof FinanceNumberSchema>

export const GovernmentBuildingIndicatorSchema = z
  .enum(['', 'A', 'B', 'C', 'D', 'E', 'F', 'G'])
  .meta({
    description:
      'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
  })

export type GovernmentBuildingIndicator = z.infer<typeof GovernmentBuildingIndicatorSchema>

export const LacsStatusIndicatorSchema = z
  .enum(['', 'L'])
  .meta({
    description:
      'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
  })

export type LacsStatusIndicator = z.infer<typeof LacsStatusIndicatorSchema>

export const UspsLanguageSchema = z
  .literal('en')
  .meta({ description: 'Language represented by 2 letter ISO Code (639-1)\n' })

export type UspsLanguage = z.infer<typeof UspsLanguageSchema>

export const LastLineSchema = z
  .string()
  .meta({
    description: 'Last line of the address comprising of city, state, zip code and zip+4',
    examples: ['Greenwich CT 06830-1234'],
  })

export type LastLine = z.infer<typeof LastLineSchema>

export const Line1Schema = z
  .string()
  .meta({
    description: 'The primary delivery line (usually the street address) of the address.',
    examples: ['12 Armstrong Ct Apt 12'],
  })

export type Line1 = z.infer<typeof Line1Schema>

export const Line2Schema = z
  .string()
  .meta({
    description:
      'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
    examples: ['9450 Pinecroft Dr'],
  })

export type Line2 = z.infer<typeof Line2Schema>

export const MunicipalityCityStateKeySchema = z
  .string()
  .meta({ description: 'Municipality City State Key. Currently blank.' })

export type MunicipalityCityStateKey = z.infer<typeof MunicipalityCityStateKeySchema>

export const Plus4CodeSchema = z
  .string()
  .meta({ description: '4 digit ZIP add-on code.', examples: ['1234'] })

export type Plus4Code = z.infer<typeof Plus4CodeSchema>

export const PreferredCitySchema = z
  .string()
  .meta({
    description:
      'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
    examples: ['AGUADA'],
  })

export type PreferredCity = z.infer<typeof PreferredCitySchema>

export const PreferredLastLineCityStateKeySchema = z
  .string()
  .meta({
    description:
      'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
    examples: ['V13916'],
  })

export type PreferredLastLineCityStateKey = z.infer<typeof PreferredLastLineCityStateKeySchema>

export const PrimaryNumberSchema = z
  .string()
  .meta({
    description:
      'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
    examples: ['A298'],
  })

export type PrimaryNumber = z.infer<typeof PrimaryNumberSchema>

export const RecordTypeCodeSchema = z
  .enum(['G', 'H', 'F', 'S', 'P', 'R', 'M', ''])
  .meta({
    description:
      'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
  })

export type RecordTypeCode = z.infer<typeof RecordTypeCodeSchema>

export const SecondaryNumberSchema = z
  .string()
  .meta({ description: 'Number of the sub unit, apartment, suite etc', examples: ['123A'] })

export type SecondaryNumber = z.infer<typeof SecondaryNumberSchema>

export const StateSchema = z
  .string()
  .meta({
    description: 'Full name of a state, U.S. territory, or armed forces ZIP Code designation.',
    examples: ['New York'],
  })

export type State = z.infer<typeof StateSchema>

export const StateAbbreviationSchema = z
  .string()
  .meta({
    description:
      'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
    examples: ['NY'],
  })

export type StateAbbreviation = z.infer<typeof StateAbbreviationSchema>

export const StreetNameSchema = z
  .string()
  .meta({
    description:
      'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
    examples: ['GOSHEN'],
  })

export type StreetName = z.infer<typeof StreetNameSchema>

export const StreetPostDirectionalAbbreviationSchema = z
  .string()
  .meta({ description: 'A geographic direction that follows the street name.' })

export type StreetPostDirectionalAbbreviation = z.infer<
  typeof StreetPostDirectionalAbbreviationSchema
>

export const StreetPreDirectionalAbbreviationSchema = z
  .string()
  .meta({ description: 'A geographic direction that precedes the street name.' })

export type StreetPreDirectionalAbbreviation = z.infer<
  typeof StreetPreDirectionalAbbreviationSchema
>

export const StreetSuffixAbbreviationSchema = z
  .string()
  .meta({
    description:
      'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
    examples: ['ST'],
  })

export type StreetSuffixAbbreviation = z.infer<typeof StreetSuffixAbbreviationSchema>

export const UpdateKeyNumberSchema = z
  .string()
  .meta({
    description:
      'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
    examples: ['00000001'],
  })

export type UpdateKeyNumber = z.infer<typeof UpdateKeyNumberSchema>

export const UrbanizationCityStateKeySchema = z
  .string()
  .meta({
    description:
      'An index to the City State file that provides the urbanization name for this delivery range.',
    examples: ['V18475'],
  })

export type UrbanizationCityStateKey = z.infer<typeof UrbanizationCityStateKeySchema>

export const ZipClassificationCodeSchema = z
  .enum(['', 'M', 'P', 'U'])
  .meta({
    description:
      'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
  })

export type ZipClassificationCode = z.infer<typeof ZipClassificationCodeSchema>

export const ZipCodeSchema = z
  .string()
  .meta({
    description:
      'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
    examples: ['1234'],
  })

export type ZipCode = z.infer<typeof ZipCodeSchema>

export const ZipPlus4CodeSchema = z
  .string()
  .meta({
    description:
      'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
    examples: ['12345-6789'],
  })

export type ZipPlus4Code = z.infer<typeof ZipPlus4CodeSchema>

export const UspsAddressSchema = z
  .object({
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
  })
  .meta({ description: 'Standard USA Address' })

export type UspsAddress = z.infer<typeof UspsAddressSchema>

export const GbrGlobalAddressSchema = z
  .object({
    administrative_county: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses' }),
    building_name: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    building_number: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: z.string().meta({ description: 'State or county name', examples: ['Georgia'] }),
    county_code: z
      .string()
      .meta({
        description: 'Code abbreviation for state or county used in some countries.',
        examples: ['GA'],
      }),
    dataset: DatasetSchema,
    delivery_point_suffix: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses' }),
    department_name: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    dependant_locality: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    dependant_thoroughfare: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses' }),
    district: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    double_dependant_locality: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses' }),
    eastings: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    id: IDSchema,
    language: LanguageSchema,
    latitude: LatitudeSchema,
    line_1: z
      .string()
      .meta({
        description: 'First line of the address. Typically the building number and street name',
        examples: ['10 Georgia Ave'],
      }),
    line_2: z
      .string()
      .meta({ description: 'Second line of the address. Can be blank', examples: [''] }),
    line_3: z
      .string()
      .meta({ description: 'Third line of the address. Can also be blank', examples: [''] }),
    longitude: LongitudeSchema,
    native: z
      .xor([EcadAddressSchema, EcafAddressSchema, UspsAddressSchema])
      .meta({ description: 'The native representation of a non-UK address' }),
    northings: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    organisation_name: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    po_box: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    post_town: z
      .string()
      .meta({ description: 'The city, town or other primary locality\n', examples: ['Commerce'] }),
    postal_county: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    postcode: z
      .string()
      .meta({ description: 'Represents the postal or zip code', examples: ['30529-2320'] }),
    postcode_inward: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    postcode_outward: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    postcode_type: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    premise: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    su_organisation_indicator: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses' }),
    sub_building_name: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    thoroughfare: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    traditional_county: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
    udprn: z
      .string()
      .meta({ description: 'Not available for non-UK addresses. See `id` for address identifier' }),
    umprn: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses. See `id` for address identifier' }),
    uprn: z
      .literal('')
      .meta({ description: 'Not available for non-UK addresses. See `id` for address identifier' }),
    ward: z.literal('').meta({ description: 'Not available for non-UK addresses' }),
  })
  .meta({ description: 'Global (non-UK) address in the UK address format' })

export type GbrGlobalAddress = z.infer<typeof GbrGlobalAddressSchema>

export const GbrResolveAddressResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([
    PafAddressSchema,
    MrAddressSchema,
    WelshPafAddressSchema,
    PafAliasAddressSchema,
    NybAddressSchema,
    GbrGlobalAddressSchema,
  ]),
})

export type GbrResolveAddressResponse = z.infer<typeof GbrResolveAddressResponseSchema>

export const GeonamesPlaceSchema = z
  .object({
    admin1_code: z
      .string()
      .min(0)
      .max(20)
      .meta({ description: 'Fipscode (subject to change to iso code)', examples: ['ENG'] })
      .exactOptional(),
    admin1_geonameid: z
      .int32()
      .nullable()
      .meta({ description: 'GeoName ID for first administrative area', examples: [5353] })
      .exactOptional(),
    admin1_name: z
      .string()
      .meta({ description: 'Name of first administrative area', examples: ['England'] })
      .exactOptional(),
    admin2_code: z
      .string()
      .min(0)
      .max(20)
      .meta({ description: 'Code for the second administrative division', examples: ['06'] })
      .exactOptional(),
    admin2_geonameid: z
      .int32()
      .nullable()
      .meta({ description: 'GeoName ID for second administrative area', examples: [5353] })
      .exactOptional(),
    admin2_name: z
      .string()
      .meta({ description: 'Name of second administrative area', examples: ['England'] })
      .exactOptional(),
    admin3_code: z
      .string()
      .min(0)
      .max(20)
      .meta({ description: 'Code for third level administrative division', examples: ['08'] })
      .exactOptional(),
    admin4_code: z
      .string()
      .min(0)
      .max(20)
      .meta({ description: 'Code for fourth level administrative division', examples: ['07'] })
      .exactOptional(),
    alternatenames: z
      .array(
        z.xor([
          z
            .string()
            .min(0)
            .max(40)
            .meta({ description: 'Alternate name for place', examples: ['London'] }),
        ]),
      )
      .meta({ description: 'List of alternate ASCII names' })
      .exactOptional(),
    asciiname: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'Place Name (ASCII)', examples: ['London'] })
      .exactOptional(),
    cc2: z
      .array(
        z.xor([
          z
            .string()
            .length(2)
            .meta({ description: 'Alternate name for place', examples: ['IE'] }),
        ]),
      )
      .meta({ description: 'List of other countries codes mapping to this place' })
      .exactOptional(),
    country_code: z
      .string()
      .length(2)
      .meta({ description: '2 Letter ISO country code', examples: ['GB'] })
      .exactOptional(),
    dataset: z.literal('geonames').exactOptional(),
    dem: z
      .int32()
      .nullable()
      .meta({ description: 'Digital elevation model', examples: [32] })
      .exactOptional(),
    elevation: z.int32().nullable().meta({ description: 'Elevation in meters' }).exactOptional(),
    feature_class: z
      .enum(['A', 'H', 'L', 'P', 'R', 'S', 'T', 'U', 'V'])
      .meta({ description: 'GeoNames single letter feature code' })
      .exactOptional(),
    feature_code: z
      .string()
      .min(0)
      .max(7)
      .meta({
        description: 'Full GeoNames feature code (http://www.geonames.org/export/codes.html)',
        examples: ['ADM1'],
      })
      .exactOptional(),
    geonameid: z
      .int32()
      .meta({ description: 'Unique identifier for GeoNames place', examples: [5353] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique place ID', examples: ['geonames_5353'] })
      .exactOptional(),
    latitude: LatitudeSchema.exactOptional(),
    longitude: LongitudeSchema.exactOptional(),
    modification_date: z
      .string()
      .length(10)
      .meta({ description: 'Datetime format', examples: ['2015-03-09'] })
      .exactOptional(),
    name: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'Place name (UTF8)', examples: ['London'] })
      .exactOptional(),
    population: z
      .string()
      .meta({
        description:
          'Population at place. Represented as string as it could be a larger than a 32bit integer',
        examples: ['7392832'],
      })
      .exactOptional(),
    timezone: z
      .string()
      .min(0)
      .max(40)
      .meta({ description: 'The IANA timezone ID', examples: ['Europe/London'] })
      .exactOptional(),
  })
  .meta({ description: 'Full GeoNames place specification' })

export type GeonamesPlace = z.infer<typeof GeonamesPlaceSchema>

export const InvalidPhoneNumberSchema = z.object({
  country: z.literal(null).nullable().meta({ description: 'Full country name' }),
  current_carrier: z
    .literal(null)
    .nullable()
    .meta({
      description:
        'Representation of current phone carrier information like network code, name, country, network type',
    })
    .exactOptional(),
  international_format: z
    .literal(null)
    .nullable()
    .meta({ description: 'Phone number formatted to international standard' }),
  iso_country: z
    .literal(null)
    .nullable()
    .meta({ description: 'Country code in 3 letter ISO format' }),
  iso_country_2: z
    .literal(null)
    .nullable()
    .meta({ description: 'Country code in 2 letter ISO format' }),
  national_format: z
    .literal(null)
    .nullable()
    .meta({ description: 'Phone number formatted to local standard' }),
  original_carrier: z
    .literal(null)
    .nullable()
    .meta({
      description:
        'Representation of original phone carrier information like network code, name, country, network type',
    })
    .exactOptional(),
  valid: z.literal(false),
})

export type InvalidPhoneNumber = z.infer<typeof InvalidPhoneNumberSchema>

export const LicenseeEditableSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          "Licensee's first, second and third line address as well as post town concatenated by commas",
        examples: ['12 High Street, Manchester'],
      })
      .exactOptional(),
    daily: z
      .object({
        limit: z
          .number()
          .min(0)
          .meta({
            description:
              'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
            examples: [10000],
          })
          .exactOptional(),
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Licensee individual or organisation name',
        examples: ['Qwerty Widgets Limited'],
      })
      .exactOptional(),
    postcode: z
      .string()
      .meta({ description: "Licensee's postcode", examples: ['ID1 1QD'] })
      .exactOptional(),
    whitelist: z
      .array(z.string().meta({ examples: ['https://www.example.com'] }))
      .meta({
        description: 'A list of allowed URLs. An empty list means that whitelisting is disabled',
      })
      .exactOptional(),
  })
  .meta({ description: 'Licensee object which can be defined by user' })

export type LicenseeEditable = z.infer<typeof LicenseeEditableSchema>

export const LicenseeSchema = z.intersection(
  LicenseeEditableSchema,
  z
    .looseObject({
      createdAt: z
        .string()
        .meta({
          description: 'Timestamp for when the licensee was created',
          examples: ['2016-01-21T17:14:49.971Z'],
        }),
      daily: z.object({
        count: z
          .number()
          .min(0)
          .meta({
            description:
              'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
            examples: [232],
          }),
        updatedAt: z
          .string()
          .meta({
            description: 'The timestamp when the limit was last used.',
            examples: ['2016-08-05T16:43:28.865Z'],
          }),
      }),
      id: z
        .string()
        .meta({
          description:
            'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
          examples: ['56a11209ebe230380bf104c3'],
        }),
      key: z
        .string()
        .meta({
          description:
            'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
          examples: ['sl_ijoiqsxeQgXW2gkiE0X94'],
        }),
    })
    .refine((val) => ['name', 'address', 'postcode', 'whitelist'].every((key) => key in val)),
)

export type Licensee = z.infer<typeof LicenseeSchema>

export const LicenseeParamSchema = z
  .string()
  .meta({
    description: 'Uniquely identifies a licensee\n',
    examples: ['sk_hk71kco54zGSGvF9eXXrvvnMOLLNh'],
  })

export type LicenseeParam = z.infer<typeof LicenseeParamSchema>

export const LicenseeResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: LicenseeSchema,
})

export type LicenseeResponse = z.infer<typeof LicenseeResponseSchema>

export const LicenseesResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z
    .object({
      hasMore: z
        .boolean()
        .meta({
          description:
            'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
        })
        .exactOptional(),
      licensees: z.array(LicenseeSchema).exactOptional(),
    })
    .meta({ description: 'List of licensees' }),
})

export type LicenseesResponse = z.infer<typeof LicenseesResponseSchema>

export const LimitParamSchema = z
  .int32()
  .min(1)
  .max(100)
  .default(10)
  .meta({
    description:
      'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
    examples: [5],
  })

export type LimitParam = z.infer<typeof LimitParamSchema>

export const NotFoundResponseSchema = z.intersection(
  ErrorResponseSchema,
  z.object({
    code: z.int32().meta({ description: '`404X` type error response code' }),
    message: z.string().meta({ description: 'Resource not found error description' }),
  }),
)

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const PageParamSchema = z
  .int32()
  .min(0)
  .default(0)
  .meta({
    description:
      '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
    examples: [0],
  })

export type PageParam = z.infer<typeof PageParamSchema>

export const PhoneNumberSchema = z.object({
  country: z.string().meta({ description: 'Full country name', examples: ['United Kingdom'] }),
  current_carrier: CarrierSchema.meta({
    description:
      'Representation of current phone carrier information like network code, name, country, network type',
  }),
  international_format: z
    .string()
    .meta({
      description: 'Phone number formatted to international standard',
      examples: ['442071128019'],
    }),
  iso_country: z
    .string()
    .meta({ description: 'Country code in 3 letter ISO format', examples: ['GBR'] }),
  iso_country_2: z
    .string()
    .meta({ description: 'Country code in 2 letter ISO format', examples: ['GB'] }),
  national_format: z
    .string()
    .meta({ description: 'Phone number formatted to local standard', examples: ['020 7112 8019'] }),
  original_carrier: CarrierSchema.meta({
    description:
      'Representation of original phone carrier information like network code, name, country, network type',
  }),
  valid: z.literal(true),
})

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhoneNumberResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([PhoneNumberSchema, InvalidPhoneNumberSchema]),
})

export type PhoneNumberResponse = z.infer<typeof PhoneNumberResponseSchema>

export const PlaceCountryIsoSchema = z
  .string()
  .meta({ description: '  3 letter country code (ISO 3166-1)\n', examples: ['GBR'] })

export type PlaceCountryIso = z.infer<typeof PlaceCountryIsoSchema>

export const PlaceDescriptiveNameSchema = z
  .string()
  .meta({
    description: 'Longer form description of the place.\n',
    examples: ['London, United Kingdom'],
  })

export type PlaceDescriptiveName = z.infer<typeof PlaceDescriptiveNameSchema>

export const PlaceNameSchema = z
  .string()
  .meta({ description: 'Place name\n', examples: ['London'] })

export type PlaceName = z.infer<typeof PlaceNameSchema>

export const PlaceSchema = z
  .object({
    country_iso: PlaceCountryIsoSchema,
    dataset: z
      .literal('geonames')
      .meta({
        description: 'Indicates the provenance of a place.\n\n  - `geonames` GeoNames place',
      }),
    descriptive_name: PlaceDescriptiveNameSchema,
    id: z
      .string()
      .meta({
        description: 'Global unique internally generated identifier for a place',
        examples: ['geonames_5353'],
      }),
    language: LanguageSchema,
    latitude: LatitudeSchema,
    longitude: LongitudeSchema,
    name: PlaceNameSchema,
    native: z
      .xor([GeonamesPlaceSchema])
      .meta({ description: 'Native representation of a place' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a geographical place' })

export type Place = z.infer<typeof PlaceSchema>

export const PlaceIdSchema = z
  .string()
  .meta({ description: 'Unique identifier for place\n', examples: ['geonames_5324'] })

export type PlaceId = z.infer<typeof PlaceIdSchema>

export const PlaceSuggestionSchema = z
  .object({
    country_iso: PlaceCountryIsoSchema,
    descriptive_name: PlaceDescriptiveNameSchema,
    id: PlaceIdSchema,
    name: PlaceNameSchema,
  })
  .meta({ description: 'Represents a possible place given an autocomplete query.\n' })

export type PlaceSuggestion = z.infer<typeof PlaceSuggestionSchema>

export const PlaceResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.object({
    hits: z
      .array(z.xor([PlaceSuggestionSchema]))
      .meta({ description: 'List of up to 10 matching places\n' }),
  }),
})

export type PlaceResponse = z.infer<typeof PlaceResponseSchema>

export const PostTownParamSchema = z
  .string()
  .meta({ description: 'Filter by town. ', examples: ['London'] })

export type PostTownParam = z.infer<typeof PostTownParamSchema>

export const PostcodeAreaParamSchema = z
  .string()
  .meta({
    description:
      'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
    examples: ['SW'],
  })

export type PostcodeAreaParam = z.infer<typeof PostcodeAreaParamSchema>

export const PostcodeNotFoundResponseSchema = z.object({
  code: z.literal(4040),
  message: z.literal('Postcode not found'),
  suggestions: z
    .array(z.string().meta({ examples: ['SN13 0SF'] }))
    .meta({ description: 'A list of alternate nearest matching postcodes you can try' }),
})

export type PostcodeNotFoundResponse = z.infer<typeof PostcodeNotFoundResponseSchema>

export const PostcodeOutwardParamSchema = z
  .string()
  .meta({ description: 'Filter by outward code.', examples: ['1AA'] })

export type PostcodeOutwardParam = z.infer<typeof PostcodeOutwardParamSchema>

export const PostcodeParamSchema = z
  .string()
  .meta({
    description:
      'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
    examples: ['SW1A 2AA'],
  })

export type PostcodeParam = z.infer<typeof PostcodeParamSchema>

export const PostcodeResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z
    .array(
      z.xor([
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
        GbrGlobalAddressSchema,
      ]),
    )
    .meta({
      description:
        'All addresses listed at the postcode.\n\nIf Eircode is enabled, addreses for the Republic of Ireland will be returned in the English format.\n',
    }),
})

export type PostcodeResponse = z.infer<typeof PostcodeResponseSchema>

export const PostcodeSectorParamSchema = z
  .string()
  .meta({
    description:
      'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
    examples: ['SW1A 2'],
  })

export type PostcodeSectorParam = z.infer<typeof PostcodeSectorParamSchema>

export const PostcodeTypeParamSchema = z
  .string()
  .meta({
    description:
      'Filter by Postcode Type. Useful for separating organisational and residential addresses',
    examples: ['L'],
  })

export type PostcodeTypeParam = z.infer<typeof PostcodeTypeParamSchema>

export const RateLimitedResponseSchema = z.intersection(
  ErrorResponseSchema,
  z.object({
    code: z.int32().meta({ description: '`429X` type error response code' }),
    message: z.string().meta({ description: 'Request is being rate limited' }),
  }),
)

export type RateLimitedResponse = z.infer<typeof RateLimitedResponseSchema>

export const ResolvePlaceResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([PlaceSchema]),
})

export type ResolvePlaceResponse = z.infer<typeof ResolvePlaceResponseSchema>

export const SmallUserParamSchema = z
  .string()
  .meta({
    description:
      'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
    examples: ['Y'],
  })

export type SmallUserParam = z.infer<typeof SmallUserParamSchema>

export const StartParamSchema = z
  .int32()
  .meta({
    description:
      'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
    examples: [1418556452651],
  })

export type StartParam = z.infer<typeof StartParamSchema>

export const TagsParamSchema = z
  .string()
  .meta({
    description:
      'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
    examples: ['foo,bar'],
  })

export type TagsParam = z.infer<typeof TagsParamSchema>

export const UDPRNResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([PafAddressSchema, NybAddressSchema]),
})

export type UDPRNResponse = z.infer<typeof UDPRNResponseSchema>

export const UMPRNResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([MrAddressSchema]),
})

export type UMPRNResponse = z.infer<typeof UMPRNResponseSchema>

export const UPRNParamSchema = z
  .int()
  .meta({
    description:
      'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
    examples: ['100023336956'],
  })

export type UPRNParam = z.infer<typeof UPRNParamSchema>

export const UnauthorizedResponseSchema = z.intersection(
  ErrorResponseSchema,
  z.object({
    code: z.int32().meta({ description: '`401X` type error response code' }),
    message: z.string().meta({ description: 'Unauthorized request error description' }),
  }),
)

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UsaGlobalAddressSchema = z
  .object({
    address_secondary_abbreviation: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    base_alternate_code: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    building_or_firm_name: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    carrier_route_id: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    carrier_route_rate_sortation: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    city: z.string().meta({ description: 'City name' }),
    city_abbreviation: z.string().meta({ description: 'City name abbreviation (if available)' }),
    city_state_mailing_name_indicator: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    city_state_name_facility_code: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    congressional_district_number: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    country: CountrySchema,
    country_iso: CountryISOSchema,
    country_iso_2: CountryISO2Schema,
    county: z.string().meta({ description: 'County name' }),
    county_number: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    dataset: DatasetSchema,
    finance_number: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    government_building_indicator: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    id: IDSchema,
    lacs_status_indicator: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    language: LanguageSchema,
    last_line: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    line_1: z.string().meta({ description: 'First line of address' }),
    line_2: z.string().meta({ description: 'Second line of address' }),
    municipality_city_state_key: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    native: z
      .xor([
        EcadAddressSchema,
        EcafAddressSchema,
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
      ])
      .meta({ description: 'The native representation of a non-US address' }),
    plus_4_code: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    preferred_city: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    preferred_last_line_city_state_key: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    primary_number: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    record_type_code: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    secondary_number: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    state: z.string().meta({ description: 'State or province' }),
    state_abbreviation: z
      .string()
      .meta({ description: 'Code of state or province (if available)' }),
    street_name: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    street_post_directional_abbreviation: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    street_pre_directional_abbreviation: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    street_suffix_abbreviation: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    update_key_number: z.literal('').meta({ description: 'Not available for non-US addresses' }),
    urbanization_city_state_key: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    zip_classification_code: z
      .literal('')
      .meta({ description: 'Not available for non-US addresses' }),
    zip_code: z.string().meta({ description: 'Partial postcode of address' }),
    zip_plus_4_code: z.string().meta({ description: 'Full postal code of address' }),
  })
  .meta({ description: 'Global (non-US) Address in the US address format' })

export type UsaGlobalAddress = z.infer<typeof UsaGlobalAddressSchema>

export const UsaResolveAddressResponseSchema = z.object({
  code: z.literal(2000),
  message: z.literal('Success'),
  result: z.xor([UspsAddressSchema, UsaGlobalAddressSchema]),
})

export type UsaResolveAddressResponse = z.infer<typeof UsaResolveAddressResponseSchema>

export const UserTokenParamSchema = z
  .string()
  .meta({
    description:
      'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
    examples: ['uk_B59ScW1p1HHouf1VqclEPZUx'],
  })

export type UserTokenParam = z.infer<typeof UserTokenParamSchema>

export const EcadSchema = EcadAddressSchema

export type Ecad = z.infer<typeof EcadSchema>

export const EcafSchema = EcafAddressSchema

export type Ecaf = z.infer<typeof EcafSchema>

export const GeonamesSchema = GeonamesPlaceSchema

export type Geonames = z.infer<typeof GeonamesSchema>

export const getAddressesHandler = defineHandler({
  query: z.object({
    api_key: ApiKeyParamSchema,
    query: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .meta({
        description:
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        examples: [5],
      })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .meta({
        description:
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        examples: [0],
      })
      .exactOptional(),
    filter: FilterParamSchema.exactOptional(),
    lon: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-90).max(90),
      )
      .meta({
        description:
          'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
        examples: [-0.12767],
      })
      .exactOptional(),
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(-90).max(90),
      )
      .meta({
        description:
          'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
        examples: [51.503541],
      })
      .exactOptional(),
    postcode_outward: PostcodeOutwardParamSchema.exactOptional(),
    postcode: PostcodeParamSchema.exactOptional(),
    postcode_area: PostcodeAreaParamSchema.exactOptional(),
    postcode_sector: PostcodeSectorParamSchema.exactOptional(),
    post_town: PostTownParamSchema.exactOptional(),
    uprn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
        examples: ['100023336956'],
      })
      .exactOptional(),
    country: CountryParamSchema.exactOptional(),
    postcode_type: PostcodeTypeParamSchema.exactOptional(),
    su_organisation_indicator: SmallUserParamSchema.exactOptional(),
    box: BoxParamSchema.exactOptional(),
    bias_postcode_outward: BiasPostcodeOutwardParamSchema.exactOptional(),
    bias_postcode: BiasPostcodeParamSchema.exactOptional(),
    bias_postcode_area: BiasPostcodeAreaParamSchema.exactOptional(),
    bias_postcode_sector: BiasPostcodeSectorParamSchema.exactOptional(),
    bias_post_town: BiasPosttownParamSchema.exactOptional(),
    bias_thoroughfare: BiasThoroughfareParamSchema.exactOptional(),
    bias_country: BiasCountryParamSchema.exactOptional(),
    bias_lonlat: BiasLonLatParamSchema.exactOptional(),
  }),
  response: AddressResponseSchema,
})

export const getAutocompleteAddressesHandler = defineHandler({
  query: z.object({
    api_key: ApiKeyParamSchema.exactOptional(),
    query: z.string().exactOptional(),
    context: ContextSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .meta({
        description:
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        examples: [5],
      })
      .exactOptional(),
    postcode_outward: PostcodeOutwardParamSchema.exactOptional(),
    postcode: PostcodeParamSchema.exactOptional(),
    postcode_area: PostcodeAreaParamSchema.exactOptional(),
    postcode_sector: PostcodeSectorParamSchema.exactOptional(),
    post_town: PostTownParamSchema.exactOptional(),
    uprn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
        examples: ['100023336956'],
      })
      .exactOptional(),
    country: CountryParamSchema.exactOptional(),
    postcode_type: PostcodeTypeParamSchema.exactOptional(),
    su_organisation_indicator: SmallUserParamSchema.exactOptional(),
    box: BoxParamSchema.exactOptional(),
    bias_postcode_outward: BiasPostcodeOutwardParamSchema.exactOptional(),
    bias_postcode: BiasPostcodeParamSchema.exactOptional(),
    bias_postcode_area: BiasPostcodeAreaParamSchema.exactOptional(),
    bias_postcode_sector: BiasPostcodeSectorParamSchema.exactOptional(),
    bias_post_town: BiasPosttownParamSchema.exactOptional(),
    bias_thoroughfare: BiasThoroughfareParamSchema.exactOptional(),
    bias_country: BiasCountryParamSchema.exactOptional(),
    bias_lonlat: BiasLonLatParamSchema.exactOptional(),
    bias_ip: BiasIpParamSchema.exactOptional(),
  }),
  response: AutocompleteResponseSchema,
})

export const getAutocompleteAddressesAddressGbrHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({ api_key: ApiKeyParamSchema.exactOptional() }),
  response: GbrResolveAddressResponseSchema,
})

export const getAutocompleteAddressesAddressUsaHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({ api_key: ApiKeyParamSchema.exactOptional() }),
  response: UsaResolveAddressResponseSchema,
})

export const postCleanseAddressesHandler = defineHandler({
  query: z.object({ api_key: ApiKeyParamSchema.exactOptional() }),
  json: z.object({
    query: z
      .string()
      .meta({
        description: 'Freeform address input to cleanse\n',
        examples: ['10 Downing Street, London, SW2A 2BN'],
      }),
  }),
  response: CleanseResponseSchema,
})

export const getEmailsHandler = defineHandler({
  query: z.object({ api_key: ApiKeyParamSchema, query: z.string() }),
  response: EmailResponseSchema,
})

export const getKeysKeyHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  response: ApiKeyResponseSchema,
})

export const getKeysKeyConfigsHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  response: ConfigsResponseSchema,
})

export const postKeysKeyConfigsHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  json: ConfigNewParamSchema,
  response: ConfigResponseSchema,
})

export const getKeysKeyConfigsConfigHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  response: ConfigResponseSchema,
})

export const postKeysKeyConfigsConfigHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  json: ConfigUpdateParamSchema,
  response: ConfigResponseSchema,
})

export const deleteKeysKeyConfigsConfigHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  response: z.object({
    code: z.literal(2000),
    message: z.literal('Success'),
    result: z.object({
      deleted: z
        .number()
        .min(0)
        .meta({ examples: [1] }),
    }),
  }),
})

export const getKeysKeyDetailsHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  response: ApiKeyDetailsResponseSchema,
})

export const getKeysKeyLicenseesHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({
    starting_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    user_token: UserTokenParamSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .meta({
        description:
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        examples: [5],
      })
      .exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: LicenseesResponseSchema,
})

export const postKeysKeyLicenseesHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  json: LicenseeEditableSchema,
  response: LicenseeResponseSchema,
})

export const getKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  response: LicenseeResponseSchema,
})

export const putKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  json: LicenseeEditableSchema,
  response: LicenseeResponseSchema,
})

export const deleteKeysKeyLicenseesLicenseeHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
  query: z.object({ user_token: UserTokenParamSchema.exactOptional() }),
  response: z.object({
    code: z.literal(2000),
    message: z.literal('Success'),
    result: z.object({
      deleted: z
        .number()
        .min(0)
        .meta({ examples: [1] }),
    }),
  }),
})

export const getKeysKeyLookupsHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
        examples: [1418556452651],
      })
      .exactOptional(),
    end: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
        examples: [1418556477882],
      })
      .exactOptional(),
    licensee: LicenseeParamSchema.exactOptional(),
  }),
})

export const getKeysKeyUsageHandler = defineHandler({
  param: z.object({ key: ApiKeyParamSchema }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
        examples: [1418556452651],
      })
      .exactOptional(),
    end: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
        examples: [1418556477882],
      })
      .exactOptional(),
    tags: TagsParamSchema.exactOptional(),
    licensee: LicenseeParamSchema.exactOptional(),
  }),
  response: ApiKeyUsageResponseSchema,
})

export const getPhoneNumbersHandler = defineHandler({
  query: z.object({ api_key: ApiKeyParamSchema, query: z.string() }),
  response: PhoneNumberResponseSchema,
})

export const getPlacesHandler = defineHandler({
  query: z.object({
    api_key: ApiKeyParamSchema,
    query: z.string().exactOptional(),
    country_iso: CountryIsoParamSchema.exactOptional(),
    bias_country_iso: BiasCountryIsoParamSchema.exactOptional(),
    bias_lonlat: BiasLonLatParamSchema.exactOptional(),
    bias_ip: BiasIpParamSchema.exactOptional(),
  }),
  response: PlaceResponseSchema,
})

export const getPlacesPlaceHandler = defineHandler({
  param: z.object({ place: z.string() }),
  query: z.object({ api_key: ApiKeyParamSchema.exactOptional() }),
  response: ResolvePlaceResponseSchema,
})

export const getPostcodesPostcodeHandler = defineHandler({
  param: z.object({ postcode: PafPostcodeSchema }),
  query: z.object({
    api_key: ApiKeyParamSchema.exactOptional(),
    filter: FilterParamSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .meta({
        description:
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        examples: [0],
      })
      .exactOptional(),
  }),
  response: PostcodeResponseSchema,
})

export const getUdprnUdprnHandler = defineHandler({
  param: z.object({ udprn: z.string() }),
  query: z.object({
    api_key: ApiKeyParamSchema.exactOptional(),
    filter: FilterParamSchema.exactOptional(),
  }),
  response: UDPRNResponseSchema,
})

export const getUmprnUmprnHandler = defineHandler({
  param: z.object({ umprn: z.string() }),
  query: z.object({
    api_key: ApiKeyParamSchema.exactOptional(),
    filter: FilterParamSchema.exactOptional(),
  }),
  response: UMPRNResponseSchema,
})
