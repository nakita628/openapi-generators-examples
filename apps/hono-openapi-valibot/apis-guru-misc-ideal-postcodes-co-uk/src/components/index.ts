import * as v from 'valibot'

export const AddressLatitudeParamSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-90),
      v.maxValue(90),
    ),
    v.description(
      'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
    ),
    v.metadata({ examples: [51.503541] }),
  ),
  v.metadata({ ref: 'AddressLatitudeParam' }),
)

export type AddressLatitudeParam = v.InferOutput<typeof AddressLatitudeParamSchema>

export const AddressLongitudeParamSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-90),
      v.maxValue(90),
    ),
    v.description(
      'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
    ),
    v.metadata({ examples: [-0.12767] }),
  ),
  v.metadata({ ref: 'AddressLongitudeParam' }),
)

export type AddressLongitudeParam = v.InferOutput<typeof AddressLongitudeParamSchema>

export const PafAdministrativeCountySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The current administrative county to which the postcode has been assigned.\n\nA Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Data\n\nsource: ONS',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_administrative_county' }),
)

export type PafAdministrativeCounty = v.InferOutput<typeof PafAdministrativeCountySchema>

export const PafBuildingNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(50)),
    v.description(
      'Name of residential or commercial premise. \n\nExamples:\n  - The Manor\n  - 1-2\n  - A\n  - 12A\n  - K\n  - Victoria House',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_building_name' }),
)

export type PafBuildingName = v.InferOutput<typeof PafBuildingNameSchema>

export const PafBuildingNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4)),
    v.description('Number to identify premise on a thoroughfare or dependant thoroughfare.'),
    v.metadata({ examples: ['10'] }),
  ),
  v.metadata({ ref: 'paf_building_number' }),
)

export type PafBuildingNumber = v.InferOutput<typeof PafBuildingNumberSchema>

export const PafCountrySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('  Full country names (ISO 3166)\n'),
    v.metadata({ examples: ['England'] }),
  ),
  v.metadata({ ref: 'paf_country' }),
)

export type PafCountry = v.InferOutput<typeof PafCountrySchema>

export const PafCountryIsoSchema = v.pipe(
  v.pipe(v.string(), v.description('  3 letter country code (ISO 3166-1)\n')),
  v.metadata({ ref: 'paf_country_iso' }),
)

export type PafCountryIso = v.InferOutput<typeof PafCountryIsoSchema>

export const PafCountryIso2Schema = v.pipe(
  v.pipe(v.string(), v.description(' 2 letter country code (ISO 3166-1)\n')),
  v.metadata({ ref: 'paf_country_iso_2' }),
)

export type PafCountryIso2 = v.InferOutput<typeof PafCountryIso2Schema>

export const PafCountySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the administrative county is also not present, the county field will fall back to the traditional county. May be empty in cases where no administrative, postal or traditional county present.',
    ),
    v.metadata({ examples: ['London'] }),
  ),
  v.metadata({ ref: 'paf_county' }),
)

export type PafCounty = v.InferOutput<typeof PafCountySchema>

export const PafDatasetSchema = v.pipe(
  v.pipe(v.string(), v.description('Indicates the provenance of an address')),
  v.metadata({ ref: 'paf_dataset' }),
)

export type PafDataset = v.InferOutput<typeof PafDatasetSchema>

export const PafDeliveryPointSuffixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "A unique Royal Mail 2-character code (the first numeric & the second alphabetical), which, when added to the Postcode, enables each live Delivery Point to be uniquely identified. Once the Delivery Point is deleted from PAF the DPS may be reused (although they aren’t reused until all remaining Delivery Points in the range have been allocated). The DPS for a Large User is always '1A' as each Large User has its own Postcode.",
    ),
    v.metadata({ examples: ['1A'] }),
  ),
  v.metadata({ ref: 'paf_delivery_point_suffix' }),
)

export type PafDeliveryPointSuffix = v.InferOutput<typeof PafDeliveryPointSuffixSchema>

export const PafDepartmentNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(60)),
    v.description(
      'Used to supplment Organisation Name to identify a deparment within the organisation.',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_department_name' }),
)

export type PafDepartmentName = v.InferOutput<typeof PafDepartmentNameSchema>

export const PafDependantLocalitySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(35)),
    v.description(
      'When the same thoroughfare name reoccurs in a Post town, it may not be possible to make it dependant on a dependant thoroughfare. In this case the thoroughfare is dependant on a locality. For example if we want to find 1 Back Lane in Huddersfield we see that there are three.',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_dependant_locality' }),
)

export type PafDependantLocality = v.InferOutput<typeof PafDependantLocalitySchema>

export const PafDependantThoroughfareSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(80)),
    v.description(
      'Used to supplement thoroughfare. When a thoroughfare name is used twice in the same Post Town, the dependant thoroughfare is added to uniquely indentify a delivery point.',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_dependant_thoroughfare' }),
)

export type PafDependantThoroughfare = v.InferOutput<typeof PafDependantThoroughfareSchema>

export const PafDistrictSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The current district/unitary authority to which the postcode has been assigned.',
    ),
    v.metadata({ examples: ['Westminster'] }),
  ),
  v.metadata({ ref: 'paf_district' }),
)

export type PafDistrict = v.InferOutput<typeof PafDistrictSchema>

export const PafDoubleDependantLocalitySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(35)),
    v.description(
      'Used to supplement Dependant Locality. A Double Dependant Locality supplied along with a Dependant Locality if the Dependant Locality exists twice in the same locality.',
    ),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_double_dependant_locality' }),
)

export type PafDoubleDependantLocality = v.InferOutput<typeof PafDoubleDependantLocalitySchema>

export const EastingsSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(999999)),
        v.description('Metres offset east from origin'),
        v.metadata({ examples: [9382] }),
      ),
    ]),
    v.description(
      'Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid).\n\nNorthern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system).\n\nMetres from origin. E.g. `550458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned.',
    ),
  ),
  v.metadata({ ref: 'Eastings' }),
)

export type Eastings = v.InferOutput<typeof EastingsSchema>

export const IDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Global unique internally generated identifier for an address'),
    v.metadata({ examples: ['paf_8387729'] }),
  ),
  v.metadata({ ref: 'ID' }),
)

export type ID = v.InferOutput<typeof IDSchema>

export const PafLanguageSchema = v.pipe(
  v.pipe(v.string(), v.description('Language represented by 2 letter ISO Code (639-1)\n')),
  v.metadata({ ref: 'paf_language' }),
)

export type PafLanguage = v.InferOutput<typeof PafLanguageSchema>

export const LatitudeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(
        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
        v.description('Represents latitude'),
        v.metadata({ examples: [52.938278] }),
      ),
    ]),
    v.description(
      'The latitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. `51.5083983`.\n\nReturns an empty string if no location data is available. ',
    ),
  ),
  v.metadata({ ref: 'Latitude' }),
)

export type Latitude = v.InferOutput<typeof LatitudeSchema>

export const PafLine1Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty.',
    ),
    v.metadata({ examples: ['Prime Minister &amp; First Lord of Treasury'] }),
  ),
  v.metadata({ ref: 'paf_line1' }),
)

export type PafLine1 = v.InferOutput<typeof PafLine1Schema>

export const PafLine2Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Second Address Line. Often contains thoroughfare and locality information. May be empty',
    ),
    v.metadata({ examples: ['10 Downing Street'] }),
  ),
  v.metadata({ ref: 'paf_line2' }),
)

export type PafLine2 = v.InferOutput<typeof PafLine2Schema>

export const PafLine3Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Third address line. May be empty.'),
    v.metadata({ examples: [''] }),
  ),
  v.metadata({ ref: 'paf_line3' }),
)

export type PafLine3 = v.InferOutput<typeof PafLine3Schema>

export const LongitudeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(
        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
        v.description('Represents longitude'),
        v.metadata({ examples: [0.002823] }),
      ),
    ]),
    v.description(
      'The longitude of the postcode (WGS84/ETRS89).\n\nCan be a positive or negative decimal. E.g. -0.1283983\n\nReturns an empty string if no location data is available. ',
    ),
  ),
  v.metadata({ ref: 'Longitude' }),
)

export type Longitude = v.InferOutput<typeof LongitudeSchema>

export const NorthingsSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(999999)),
        v.description('Metres offset north from origin'),
        v.metadata({ examples: [123932] }),
      ),
    ]),
    v.description(
      'Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid)\n\nNorthern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system)\n\nMetres from origin. E.g. `180458`\n\nReturns an empty string if no location data is available. Otherwise a number is returned  ',
    ),
  ),
  v.metadata({ ref: 'Northings' }),
)

export type Northings = v.InferOutput<typeof NorthingsSchema>

export const PafOrganisationNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(60)),
    v.description(
      'Used to supplment Organisation Name to identify a deparment within the organisation',
    ),
    v.metadata({ examples: ['Prime Minister &amp; First Lord Of The Treasury'] }),
  ),
  v.metadata({ ref: 'paf_organisation_name' }),
)

export type PafOrganisationName = v.InferOutput<typeof PafOrganisationNameSchema>

export const PafPoboxSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6)),
    v.description(
      'When the PO Box Number field is populated it will contain PO BOX nnnnnn where n represents the PO Box number. Note that the PO Box details can occasionally consist of a combination of numbers and letters. PO Box Numbers are only allocated to Large Users.',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  v.metadata({ ref: 'paf_pobox' }),
)

export type PafPobox = v.InferOutput<typeof PafPoboxSchema>

export const PafPostTownSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description(
      'A Post Town is mandatory for delivery of mail to a Delivery Point. This is not necessarily the nearest town geographically, but a routing instruction to the Royal Mail delivery office sorting mail for that Delivery Point. A Post Town will always be present in every address, and for some Localities the Post Town will be the only locality element present.',
    ),
    v.metadata({ examples: ['London'] }),
  ),
  v.metadata({ ref: 'paf_post_town' }),
)

export type PafPostTown = v.InferOutput<typeof PafPostTownSchema>

export const PafPostalCountySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty.',
    ),
    v.metadata({ examples: ['London'] }),
  ),
  v.metadata({ ref: 'paf_postal_county' }),
)

export type PafPostalCounty = v.InferOutput<typeof PafPostalCountySchema>

export const PafPostcodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(8)),
    v.description('Correctly formatted postcode. Capitalised and spaced.'),
    v.metadata({ examples: ['SW1A 2AA'] }),
  ),
  v.metadata({ ref: 'paf_postcode' }),
)

export type PafPostcode = v.InferOutput<typeof PafPostcodeSchema>

export const PafPostcodeInwardSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The second part of a postcode is known as the inward code. e.g. The inward code of ID1 1QD is 1QD.\n\nThe number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector.',
    ),
    v.metadata({ examples: ['2AA'] }),
  ),
  v.metadata({ ref: 'paf_postcode_inward' }),
)

export type PafPostcodeInward = v.InferOutput<typeof PafPostcodeInwardSchema>

export const PafPostcodeOutwardSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(4)),
    v.description(
      'The first part of a postcode is known as the outward code. e.g. The outward code of ID1 1QD is ID1. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. ‘PO1’, ‘SW1A’ or ‘B23’.',
    ),
    v.metadata({ examples: ['SW1A'] }),
  ),
  v.metadata({ ref: 'paf_postcode_outward' }),
)

export type PafPostcodeOutward = v.InferOutput<typeof PafPostcodeOutwardSchema>

export const PafPostcodeTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['S', 'L']),
    v.description(
      "This indicates the type of user. It can only take the values 'S' or 'L' indicating small or large respectively. Large User Postcodes. These are assigned to one single address either due to the large volume of mail received at that address, or because a PO Box or Selectapost service has been set up. Small User Postcodes. These identify a group of Delivery Points.\n\nOn average there are 15 Delivery Points per Postcode. However this can vary between 1 and, in some cases, 100. There will never be more than 100 Delivery Points on a Postcode.",
    ),
  ),
  v.metadata({ ref: 'paf_postcode_type' }),
)

export type PafPostcodeType = v.InferOutput<typeof PafPostcodeTypeSchema>

export const PafPremiseSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(84)),
    v.description(
      "A pre-computed string which sensibly combines building_number, building_name and sub_building_name. building_number, building_name and sub_building_name represent raw data from Royal Mail's and can be difficult to parse if you are unaware of how the Postcode Address File premise fields work together. For this reason, we also provide a pre-computed premise field which intelligently gathers these points into a single, simple premise string. This field is ideal if you want to pull premise information and thoroughfare information separately instead of using our address lines data.",
    ),
    v.metadata({ examples: ['10'] }),
  ),
  v.metadata({ ref: 'paf_premise' }),
)

export type PafPremise = v.InferOutput<typeof PafPremiseSchema>

export const PafSuOrganisationIndicatorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "Small User Organisation Indicator can have the values 'Y' or space. A value of 'Y' indicates that a Small User Organisation is present at this address.",
    ),
    v.metadata({ examples: ['Y'] }),
  ),
  v.metadata({ ref: 'paf_su_organisation_indicator' }),
)

export type PafSuOrganisationIndicator = v.InferOutput<typeof PafSuOrganisationIndicatorSchema>

export const PafSubBuildingNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description(
      'When a premise is split into individual units such as flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B',
    ),
    v.metadata({ examples: ['Flat 1'] }),
  ),
  v.metadata({ ref: 'paf_sub_building_name' }),
)

export type PafSubBuildingName = v.InferOutput<typeof PafSubBuildingNameSchema>

export const PafThoroughfareSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(80)),
    v.description(
      'Also known as the street or road name. In general each Thoroughfare Name will have a separate Postcode. Longer Thoroughfares with high number ranges often have multiple Postcodes covering the entire length of the road, with breaks at suitable points e.g. junctions or natural breaks in the road.',
    ),
    v.metadata({ examples: ['Downing Street'] }),
  ),
  v.metadata({ ref: 'paf_thoroughfare' }),
)

export type PafThoroughfare = v.InferOutput<typeof PafThoroughfareSchema>

export const PafTraditionalCountySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty.',
    ),
    v.metadata({ examples: ['Greater London'] }),
  ),
  v.metadata({ ref: 'paf_traditional_county' }),
)

export type PafTraditionalCounty = v.InferOutput<typeof PafTraditionalCountySchema>

export const PafUdprnSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'UDPRN stands for ‘Unique Delivery Point Reference Number’. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires.\n\nUp to 8-digit numeric code.\n\nA new UDPRN is automatically assigned to each new Delivery Point added to PAF.',
    ),
    v.metadata({ examples: [23747771] }),
  ),
  v.metadata({ ref: 'paf_udprn' }),
)

export type PafUdprn = v.InferOutput<typeof PafUdprnSchema>

export const PafUmprnSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.description('If premise is not multiple occupancy, this will be an empty string'),
      ),
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(99999999)),
        v.description('If premise is multiple occupancy, this will be an integer'),
        v.metadata({ examples: [983729] }),
      ),
    ]),
    v.description(
      'A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.\n\nNote: this will be an empty string `""` when not used.',
    ),
  ),
  v.metadata({ ref: 'paf_umprn' }),
)

export type PafUmprn = v.InferOutput<typeof PafUmprnSchema>

export const PafUprnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property.\n\nUp to 12 digits in length.\n\nMultiple Residence premises currently share the same UPRN as the parent premise.\n\nMay not be available for a small number of Great Britain addresses due to longer update cycles for Ordnance Survey\'s AddressBase datasets. Returns empty string "" in these instances.\n\nAlthough UPRN takes an integer format, we encode and transmit this data as strings. As a 12 digit number, the UPRN can exceed the maximum safe integer `Number.MAX_SAFE_INTEGER` in most browsers causing this datapoint to be corrupted.\n\nTake special care when storing UPRN. As a 12 digit identifier, you will need 64 bits to encode every possible UPRN value. This means applications like Excel will corrupt cells containing UPRN values.',
    ),
  ),
  v.metadata({ ref: 'paf_uprn' }),
)

export type PafUprn = v.InferOutput<typeof PafUprnSchema>

export const PafWardSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses.',
    ),
    v.metadata({ examples: ["St. James'"] }),
  ),
  v.metadata({ ref: 'paf_ward' }),
)

export type PafWard = v.InferOutput<typeof PafWardSchema>

export const PafBaseSchema = v.pipe(
  v.object({
    administrative_county: PafAdministrativeCountySchema,
    building_name: PafBuildingNameSchema,
    building_number: PafBuildingNumberSchema,
    country: PafCountrySchema,
    country_iso: PafCountryIsoSchema,
    country_iso_2: PafCountryIso2Schema,
    county: PafCountySchema,
    county_code: v.pipe(
      v.string(),
      v.description('Short code representing the county or province. May be empty (`""`)'),
      v.metadata({ examples: [''] }),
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
  }),
  v.metadata({ ref: 'PafBase' }),
)

export type PafBase = v.InferOutput<typeof PafBaseSchema>

export const PafAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      PafBaseSchema,
      v.partial(
        v.object({
          country: v.picklist([
            'England',
            'Scotland',
            'Wales',
            'Northern Ireland',
            'Jersey',
            'Guernsey',
            'Isle of Man',
          ]),
          country_iso: v.picklist(['GBR', 'IMN', 'JEY', 'GGY']),
          country_iso_2: v.picklist(['GB', 'IM', 'JE', 'GG']),
          dataset: v.literal('paf'),
          language: v.literal('en'),
        }),
      ),
    ]),
    v.description(
      'Standard UK Address. Also known as a Postcode Address File (PAF) address is defined by Royal Mail and updated on a daily cadence.\n\nA PAF Address represents a deliverable endpoint.',
    ),
  ),
  v.metadata({ ref: 'PafAddress' }),
)

export type PafAddress = v.InferOutput<typeof PafAddressSchema>

export const MrAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      PafBaseSchema,
      v.partial(
        v.object({
          country: v.picklist([
            'England',
            'Scotland',
            'Wales',
            'Northern Ireland',
            'Jersey',
            'Guernsey',
            'Isle of Man',
          ]),
          country_iso: v.picklist(['GBR', 'IMN', 'JEY', 'GGY']),
          country_iso_2: v.picklist(['GB', 'IM', 'JE', 'GG']),
          dataset: v.literal('mr'),
          language: v.literal('en'),
        }),
      ),
    ]),
    v.description(
      'Subdivision of a Postcode Address File address. Also known as a Multiple Residence or Multiple Occupancy address.\n\nA Multiple Residence address does not have its own deliverable endpoint. Instead it relies on the deliverable endpoint of a parent address, where the parent address can be found on the main Postcode Address File.\n',
    ),
  ),
  v.metadata({ ref: 'MrAddress' }),
)

export type MrAddress = v.InferOutput<typeof MrAddressSchema>

export const NybAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      PafBaseSchema,
      v.partial(
        v.object({
          country: v.picklist([
            'England',
            'Scotland',
            'Wales',
            'Northern Ireland',
            'Jersey',
            'Guernsey',
            'Isle of Man',
          ]),
          country_iso: v.picklist(['GBR', 'IMN', 'JEY', 'GGY']),
          country_iso_2: v.picklist(['GB', 'IM', 'JE', 'GG']),
          dataset: v.literal('nyb'),
          language: v.literal('en'),
        }),
      ),
    ]),
    v.description(
      'A UK premise under construction and currently not occupied.\n\nThis dataset is updated by Royal Mail on a monthly cadence.',
    ),
  ),
  v.metadata({ ref: 'NybAddress' }),
)

export type NybAddress = v.InferOutput<typeof NybAddressSchema>

export const WelshPafAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      PafBaseSchema,
      v.partial(
        v.object({
          country: v.literal('Wales'),
          country_iso: v.literal('GBR'),
          country_iso_2: v.literal('GB'),
          dataset: v.literal('pafw'),
          language: v.literal('cy'),
        }),
      ),
    ]),
    v.description('Welsh language alternative for a PAF Address'),
  ),
  v.metadata({ ref: 'WelshPafAddress' }),
)

export type WelshPafAddress = v.InferOutput<typeof WelshPafAddressSchema>

export const PafAliasAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      PafBaseSchema,
      v.partial(
        v.object({
          country: v.picklist([
            'England',
            'Scotland',
            'Wales',
            'Northern Ireland',
            'Jersey',
            'Guernsey',
            'Isle of Man',
          ]),
          country_iso: v.picklist(['GBR', 'IMN', 'JEY', 'GGY']),
          country_iso_2: v.picklist(['GB', 'IM', 'JE', 'GG']),
          dataset: v.literal('pafa'),
          language: v.literal('en'),
        }),
      ),
    ]),
    v.description(
      'PAF Aliases addresses are alternate ways to present an address already found on PAF.\n\nAlias data is information the public chooses to use when addressing mail, but which isn’t actually required for delivery purposes.  The Alias data contains records of alternative address details that are included in the address but not necessarily needed for delivery purposes.',
    ),
  ),
  v.metadata({ ref: 'PafAliasAddress' }),
)

export type PafAliasAddress = v.InferOutput<typeof PafAliasAddressSchema>

export const AddressResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.object({
      hits: v.pipe(
        v.array(
          v.union([
            PafAddressSchema,
            MrAddressSchema,
            NybAddressSchema,
            WelshPafAddressSchema,
            PafAliasAddressSchema,
          ]),
        ),
        v.description('List of matching addresses\n'),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
          10,
        ),
        v.metadata({ examples: [10] }),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(10),
          ),
          0,
        ),
        v.metadata({ examples: [0] }),
      ),
      total: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(10000),
      ),
    }),
  }),
  v.metadata({ ref: 'AddressResponse' }),
)

export type AddressResponse = v.InferOutput<typeof AddressResponseSchema>

export const AddressSuggestionSchema = v.pipe(
  v.pipe(
    v.object({
      id: IDSchema,
      suggestion: v.pipe(
        v.string(),
        v.description('Address Suggestion to be displayed to the user'),
        v.metadata({ examples: ['Flat 6, 12 Roskear, Camborne, TR14'] }),
      ),
      urls: v.object({}),
    }),
    v.description('Represents an address suggestion for any address in the world'),
  ),
  v.metadata({ ref: 'AddressSuggestion' }),
)

export type AddressSuggestion = v.InferOutput<typeof AddressSuggestionSchema>

export const ContextSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Limits search results within a geographical boundary or country.'),
  ),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const NoContextSchema = v.pipe(
  v.pipe(
    v.literal(''),
    v.description('Empty string if no context is provided or key check has failed'),
  ),
  v.metadata({ ref: 'NoContext' }),
)

export type NoContext = v.InferOutput<typeof NoContextSchema>

export const AvailableContextsSchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Country descriptor to show in Address Finder\n'),
          v.metadata({ examples: ['United States'] }),
        ),
        emoji: v.pipe(
          v.string(),
          v.description('Emoji text icon'),
          v.metadata({ examples: ['🇺🇸'] }),
        ),
        iso_2: v.pipe(
          v.string(),
          v.description('2 letter ISO code'),
          v.metadata({ examples: ['US'] }),
        ),
        iso_3: v.pipe(
          v.string(),
          v.description('3 letter ISO code'),
          v.metadata({ examples: ['USA'] }),
        ),
        rgeo: v.pipe(
          v.boolean(),
          v.description('Indicates availability of reverse geolocation search\n'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description('A list of available contexts for a key'),
  ),
  v.metadata({ ref: 'AvailableContexts' }),
)

export type AvailableContexts = v.InferOutput<typeof AvailableContextsSchema>

export const ApiKeySchema = v.pipe(
  v.object({
    available: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether the key can be used by the requesting agent. \n\nReturns false if one of the following conditions are met:\n  - Key has no lookups remaining\n  - Daily limit has been reached on the key\n  - Daily individual limit has been reached\n  - Key is not being used via an authorised URL\n  - (Sublicensed key only) Key has a valid licensee attached\n  - (Sublicensed key only) Key is not being used via an authorised URL specified by licensee\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    context: v.pipe(
      v.union([ContextSchema, NoContextSchema]),
      v.description(
        'Returns current context if it is in the list of available contexts for this key.\n',
      ),
    ),
    contexts: AvailableContextsSchema,
  }),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ApiKeyAutomatedTopupSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates whether automated top-ups are enabled'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Automated topup status'),
  ),
  v.metadata({ ref: 'ApiKeyAutomatedTopup' }),
)

export type ApiKeyAutomatedTopup = v.InferOutput<typeof ApiKeyAutomatedTopupSchema>

export const ApiKeyCurrentPurchaseSchema = v.pipe(
  v.object({
    consumed: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Number of consumed lookups off this purchase.'),
      v.metadata({ examples: [121] }),
    ),
    expires: v.pipe(
      v.string(),
      v.description(
        '`string` or `null` The date when this purchase will expire in simplified \nextended ISO format (ISO 8601). This is typically 365 days from the time \nof first use. This field will be `null` if the purchase has not yet been \nused.',
      ),
      v.metadata({ examples: ['2022-01-06T11:41:27.092Z'] }),
    ),
    purchased: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Number of procured lookups from this purchase.'),
      v.metadata({ examples: [20000] }),
    ),
  }),
  v.metadata({ ref: 'ApiKeyCurrentPurchase' }),
)

export type ApiKeyCurrentPurchase = v.InferOutput<typeof ApiKeyCurrentPurchaseSchema>

export const ApiKeyDailyLimitSchema = v.pipe(
  v.object({
    consumed: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Number of lookups performed today which count towards your daily limit.'),
      v.metadata({ examples: [288] }),
    ),
    limit: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description(
        '`number` or `null`. The daily lookup limit currently set on your key. \n`null` means the limit is currently disabled.',
      ),
      v.metadata({ examples: [1000] }),
    ),
  }),
  v.metadata({ ref: 'ApiKeyDailyLimit' }),
)

export type ApiKeyDailyLimit = v.InferOutput<typeof ApiKeyDailyLimitSchema>

export const ApiKeyDatasetsSchema = v.pipe(
  v.pipe(
    v.object({
      ecad: v.pipe(
        v.boolean(),
        v.description('IE Address File. Eircode Address Database'),
        v.metadata({ examples: [false] }),
      ),
      ecaf: v.pipe(
        v.boolean(),
        v.description('IE Base Address File. Eircode Address File'),
        v.metadata({ examples: [false] }),
      ),
      herewe: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Western Europe Address File'),
          v.metadata({ examples: [true] }),
        ),
      ),
      mr: v.pipe(
        v.boolean(),
        v.description('UK Multiple Residence Dataset'),
        v.metadata({ examples: [true] }),
      ),
      nyb: v.pipe(
        v.boolean(),
        v.description('UK Not Yet Built Dataset'),
        v.metadata({ examples: [false] }),
      ),
      paf: v.pipe(
        v.boolean(),
        v.description('UK Main Address File (Postcode Address File)'),
        v.metadata({ examples: [true] }),
      ),
      pafa: v.pipe(
        v.boolean(),
        v.description('UK Property Alias dataset'),
        v.metadata({ examples: [false] }),
      ),
      pafw: v.pipe(
        v.boolean(),
        v.description('UK Welsh Language Dataset'),
        v.metadata({ examples: [false] }),
      ),
      usps: v.pipe(
        v.boolean(),
        v.description('US Address Dataset'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'Indicates which datasets are available and added by default to the address responses',
    ),
  ),
  v.metadata({ ref: 'ApiKeyDatasets' }),
)

export type ApiKeyDatasets = v.InferOutput<typeof ApiKeyDatasetsSchema>

export const ApiKeyIndividualLimitSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description(
        '`number` or `null` Limit set on the number of lookups that can be \nperformed from a single IP address. `null` means the limit is currently \ndisabled.',
      ),
      v.metadata({ examples: [30] }),
    ),
  }),
  v.metadata({ ref: 'ApiKeyIndividualLimit' }),
)

export type ApiKeyIndividualLimit = v.InferOutput<typeof ApiKeyIndividualLimitSchema>

export const ApiKeyNotificationsSchema = v.pipe(
  v.object({
    emails: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['person@example.com'] }))),
      v.description(
        'A list of email addresses designated by you to receive notifications about this key.',
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether email notifications are enabled.'),
    ),
  }),
  v.metadata({ ref: 'ApiKeyNotifications' }),
)

export type ApiKeyNotifications = v.InferOutput<typeof ApiKeyNotificationsSchema>

export const ApiKeyDetailsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      allowed_urls: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of allowed URLs. An empty list means that allowed URLs are disabled.',
        ),
      ),
      automated_topups: ApiKeyAutomatedTopupSchema,
      current_purchases: v.pipe(
        v.array(ApiKeyCurrentPurchaseSchema),
        v.description('Current balance purchases attached to key.'),
      ),
      daily_limit: ApiKeyDailyLimitSchema,
      datasets: v.optional(ApiKeyDatasetsSchema),
      individual_limit: ApiKeyIndividualLimitSchema,
      lookups_remaining: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.metadata({ examples: [19889] }),
      ),
      notifications: v.optional(ApiKeyNotificationsSchema),
    }),
    v.check((input) => ['notificatinos'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'ApiKeyDetails' }),
)

export type ApiKeyDetails = v.InferOutput<typeof ApiKeyDetailsSchema>

export const ApiKeyDetailsResponseSchema = v.pipe(
  v.object({ code: v.literal(2000), message: v.literal('Success'), result: ApiKeyDetailsSchema }),
  v.metadata({ ref: 'ApiKeyDetailsResponse' }),
)

export type ApiKeyDetailsResponse = v.InferOutput<typeof ApiKeyDetailsResponseSchema>

export const ApiKeyParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n'),
    v.metadata({ examples: ['ak_test'] }),
  ),
  v.metadata({ ref: 'ApiKeyParam' }),
)

export type ApiKeyParam = v.InferOutput<typeof ApiKeyParamSchema>

export const ApiKeyResponseSchema = v.pipe(
  v.object({ code: v.literal(2000), message: v.literal('Success'), result: ApiKeySchema }),
  v.metadata({ ref: 'ApiKeyResponse' }),
)

export type ApiKeyResponse = v.InferOutput<typeof ApiKeyResponseSchema>

export const KeyUsageResultSchema = v.pipe(
  v.object({
    dailyCount: v.pipe(
      v.array(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [132] }),
          ),
          date: v.pipe(v.string(), v.metadata({ examples: ['2015-01-22T00:00:00.000Z'] })),
        }),
      ),
      v.description(
        'An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day.\n',
      ),
    ),
    end: v.pipe(
      v.string(),
      v.description('End date in ISO 8601 format.'),
      v.metadata({ examples: ['2015-01-23T15:08:06.609Z'] }),
    ),
    start: v.pipe(
      v.string(),
      v.description('Start date in ISO 8601 format.'),
      v.metadata({ examples: ['2015-01-22T15:08:06.609Z'] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total of paid lookups performed in specified period.'),
      v.metadata({ examples: [132] }),
    ),
  }),
  v.metadata({ ref: 'KeyUsageResult' }),
)

export type KeyUsageResult = v.InferOutput<typeof KeyUsageResultSchema>

export const ApiKeyUsageResponseSchema = v.pipe(
  v.object({ code: v.literal(2000), message: v.literal('Success'), result: KeyUsageResultSchema }),
  v.metadata({ ref: 'ApiKeyUsageResponse' }),
)

export type ApiKeyUsageResponse = v.InferOutput<typeof ApiKeyUsageResponseSchema>

export const UkAddressSuggestionSchema = v.pipe(
  v.pipe(
    v.object({
      id: IDSchema,
      suggestion: v.pipe(
        v.string(),
        v.description('Address suggestion for a given query.'),
        v.metadata({ examples: ['Flat 6, 12 Roskear, Camborne, TR14'] }),
      ),
      udprn: PafUdprnSchema,
      umprn: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Optionally returned field, representing the UMPRN of a Multiple Residence household',
          ),
          v.metadata({ examples: [51103417] }),
        ),
      ),
      urls: v.object({
        udprn: v.pipe(
          v.string(),
          v.description(
            'URL to retrieve the entire details for a given address suggestion by the UDPRN',
          ),
          v.metadata({ examples: ['/v1/udprn/50985827'] }),
        ),
        umprn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household',
            ),
            v.metadata({ examples: ['/v1/umprn/51103417'] }),
          ),
        ),
      }),
    }),
    v.description(
      "Represents a possible address given an autocomplete query.\n\nUK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset.\n\nUK Address Suggestion will return a UMPRN if it references a multiple occupancy premise found on Royal Mail's Multiple Residence dataset.\n",
    ),
  ),
  v.metadata({ ref: 'UkAddressSuggestion' }),
)

export type UkAddressSuggestion = v.InferOutput<typeof UkAddressSuggestionSchema>

export const AutocompleteResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.object({
      hits: v.array(v.union([AddressSuggestionSchema, UkAddressSuggestionSchema])),
    }),
  }),
  v.metadata({ ref: 'AutocompleteResponse' }),
)

export type AutocompleteResponse = v.InferOutput<typeof AutocompleteResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'API Response Code. Non `2xxx` code indicates a failure. This code will provide a more specific reason when a failure occurs and facilitates debugging.',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human readable error message supplied with every error response.'),
    ),
  }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const BadRequestResponseSchema = v.pipe(
  v.intersect([
    ErrorResponseSchema,
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('`400X` type error response code'),
      ),
      errors: v.optional(
        v.array(
          v.object({
            errorCode: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['required.openapi.validation'] })),
            ),
            message: v.pipe(
              v.string(),
              v.description('Indicates location of error in request query or URL parameter'),
              v.metadata({ examples: ["should have required property 'type'"] }),
            ),
            path: v.pipe(
              v.string(),
              v.description('Indicates location of error in request query or URL parameter'),
              v.metadata({ examples: ['.query.type'] }),
            ),
          }),
        ),
      ),
      message: v.pipe(v.string(), v.description('Bad request error description')),
    }),
  ]),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const BiasCountryIsoParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nBias by multiple countries with a comma separated list. E.g. `GBR,IRL`',
    ),
    v.metadata({ examples: ['GBR'] }),
  ),
  v.metadata({ ref: 'BiasCountryIsoParam' }),
)

export type BiasCountryIsoParam = v.InferOutput<typeof BiasCountryIsoParamSchema>

export const BiasCountryParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
    ),
  ),
  v.metadata({ ref: 'BiasCountryParam' }),
)

export type BiasCountryParam = v.InferOutput<typeof BiasCountryParamSchema>

export const BiasIpParamSchema = v.pipe(
  v.pipe(
    v.literal('true'),
    v.description(
      'Biases search based on approximate geolocation of IP address.\nSet `bias_ip=true` to enable.',
    ),
    v.metadata({ examples: ['true'] }),
  ),
  v.metadata({ ref: 'BiasIpParam' }),
)

export type BiasIpParam = v.InferOutput<typeof BiasIpParamSchema>

export const BiasLonLatParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias search to a geospatial circle determined by an origin and radius in meters. Max radius is `50000`.  Uses the format bias_lonlat=[longitude],[latitude],[radius in metres] Only one geospatial bias may be provided',
    ),
    v.metadata({ examples: ['-2.095,57.15,100'] }),
  ),
  v.metadata({ ref: 'BiasLonLatParam' }),
)

export type BiasLonLatParam = v.InferOutput<typeof BiasLonLatParamSchema>

export const BiasPostcodeAreaParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias by postcode area, the first one or two non-numeric characters of a postcode.',
    ),
    v.metadata({
      examples: ['The postcode area of SW1A 2AA and N1 6RT are SW and N respectively'],
    }),
  ),
  v.metadata({ ref: 'BiasPostcodeAreaParam' }),
)

export type BiasPostcodeAreaParam = v.InferOutput<typeof BiasPostcodeAreaParamSchema>

export const BiasPostcodeOutwardParamSchema = v.pipe(
  v.pipe(v.string(), v.description('Bias by outward code')),
  v.metadata({ ref: 'BiasPostcodeOutwardParam' }),
)

export type BiasPostcodeOutwardParam = v.InferOutput<typeof BiasPostcodeOutwardParamSchema>

export const BiasPostcodeParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias by postcode. Can be combined with query to perform a postcode + building number/name search.',
    ),
    v.metadata({ examples: ['/addresses?postcode=SW1A2AA&q=10'] }),
  ),
  v.metadata({ ref: 'BiasPostcodeParam' }),
)

export type BiasPostcodeParam = v.InferOutput<typeof BiasPostcodeParamSchema>

export const BiasPostcodeSectorParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Bias by postcode sector, the outward code plus first numeric of the inward code.',
    ),
    v.metadata({ examples: ['SW1A 2AA is SW1A 2'] }),
  ),
  v.metadata({ ref: 'BiasPostcodeSectorParam' }),
)

export type BiasPostcodeSectorParam = v.InferOutput<typeof BiasPostcodeSectorParamSchema>

export const BiasPosttownParamSchema = v.pipe(
  v.pipe(v.string(), v.description('Bias by town.')),
  v.metadata({ ref: 'BiasPosttownParam' }),
)

export type BiasPosttownParam = v.InferOutput<typeof BiasPosttownParamSchema>

export const BiasThoroughfareParamSchema = v.pipe(
  v.pipe(v.string(), v.description('Bias by street name.')),
  v.metadata({ ref: 'BiasThoroughfareParam' }),
)

export type BiasThoroughfareParam = v.InferOutput<typeof BiasThoroughfareParamSchema>

export const BoxParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Restrict search to a geospatial box determined by the "top-left" and "bottom-right" gelocations.   Only one geospatial box can be provided.',
    ),
    v.metadata({ examples: ['2.095,57.15,-2.096,57.14'] }),
  ),
  v.metadata({ ref: 'BoxParam' }),
)

export type BoxParam = v.InferOutput<typeof BoxParamSchema>

export const CarrierSchema = v.pipe(
  v.nullable(
    v.object({
      country: v.pipe(
        v.nullable(v.string()),
        v.description('Country that number is associated with. In ISO 3166-1 alpha-2 format.'),
        v.metadata({ examples: ['GB'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The full name of the carrier that number is associated with.'),
        v.metadata({ examples: ['BT Group'] }),
      ),
      network_code: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier.',
        ),
        v.metadata({ examples: ['234'] }),
      ),
      network_type: v.pipe(
        v.nullable(
          v.picklist([
            'mobile',
            'landline',
            'landline_premium',
            'landline_tollfree',
            'virtual',
            'unknown',
            'pager',
          ]),
        ),
        v.description('Type of network that number is associated with.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Carrier' }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const GbrCleanseMatchSchema = v.pipe(
  v.object({
    confidence: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'A confidence score represented as number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements.\n',
      ),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(10)),
      v.description(
        'The number of addresses we matched to the input. We return the closest match by default.\n',
      ),
    ),
    fit: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'A score represented as number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. A partial address (e.g. 12 Pye Green Road) will have a fit of 1 even though it is missing post town and postcode. Its confidence score will be less than 1 however because it is missing some crucial elements.\n',
      ),
    ),
    locality_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the locality'),
    ),
    match: v.pipe(
      v.union([
        PafAddressSchema,
        MrAddressSchema,
        NybAddressSchema,
        PafAliasAddressSchema,
        WelshPafAddressSchema,
      ]),
      v.description('Nearest matching address'),
    ),
    organisation_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the organisation'),
    ),
    post_town_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the post_town'),
    ),
    postcode_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the postcode'),
    ),
    premise_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the premise'),
    ),
    query: v.pipe(v.string(), v.description('Originally submitted query')),
    thoroughfare_match: v.pipe(
      v.picklist(['FULL', 'PARTIAL', 'INCORRECT', 'MISSING', 'NA']),
      v.description('Match indicator for the street'),
    ),
  }),
  v.metadata({ ref: 'GbrCleanseMatch' }),
)

export type GbrCleanseMatch = v.InferOutput<typeof GbrCleanseMatchSchema>

export const GbrCleanseNoMatchSchema = v.pipe(
  v.object({
    confidence: v.pipe(v.literal(0), v.description('')),
    count: v.pipe(v.literal(0), v.description('')),
    fit: v.pipe(v.literal(0), v.description('')),
    locality_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
    match: v.pipe(v.nullable(v.null()), v.description('Nearest matching address')),
    organisation_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
    post_town_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
    postcode_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
    premise_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
    query: v.pipe(v.string(), v.description('Originally submitted query')),
    thoroughfare_match: v.pipe(v.literal('NO_MATCH'), v.description('')),
  }),
  v.metadata({ ref: 'GbrCleanseNoMatch' }),
)

export type GbrCleanseNoMatch = v.InferOutput<typeof GbrCleanseNoMatchSchema>

export const CleanseResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([GbrCleanseMatchSchema, GbrCleanseNoMatchSchema]),
  }),
  v.metadata({ ref: 'CleanseResponse' }),
)

export type CleanseResponse = v.InferOutput<typeof CleanseResponseSchema>

export const ConfigSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.description('Timestamp for when the config was updated'),
      v.metadata({ examples: ['2016-01-21T17:14:49.971Z'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A unique name to identify the configuration payload'),
      v.metadata({ examples: ['woocommerce'] }),
    ),
    payload: v.pipe(
      v.string(),
      v.description('A serialised payload of up to `4096` characters'),
      v.metadata({ examples: ['{\n  "removeOrganisation": false\n}\n'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('Timestamp for when the config was created'),
      v.metadata({ examples: ['2016-01-21T17:14:49.971Z'] }),
    ),
  }),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConfigNewParamSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('A unique name to identify the configuration payload'),
        v.metadata({ examples: ['woocommerce'] }),
      ),
      payload: v.pipe(
        v.string(),
        v.description('A serialised payload of up to `4096` characters'),
        v.metadata({ examples: ['{\n  "removeOrganisation": false\n}\n'] }),
      ),
    }),
    v.description('Required configuration object parameters'),
  ),
  v.metadata({ ref: 'ConfigNewParam' }),
)

export type ConfigNewParam = v.InferOutput<typeof ConfigNewParamSchema>

export const ConfigParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('User provided configuration object name'),
    v.metadata({ examples: ['idpc-be'] }),
  ),
  v.metadata({ ref: 'ConfigParam' }),
)

export type ConfigParam = v.InferOutput<typeof ConfigParamSchema>

export const ConfigResponseSchema = v.pipe(
  v.object({ code: v.literal(2000), message: v.literal('Success'), result: ConfigSchema }),
  v.metadata({ ref: 'ConfigResponse' }),
)

export type ConfigResponse = v.InferOutput<typeof ConfigResponseSchema>

export const ConfigUpdateParamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.pipe(
          v.string(),
          v.description('A serialised payload of up to `4096` characters'),
          v.metadata({ examples: ['{\n  "removeOrganisation": false\n}\n'] }),
        ),
      }),
    ),
    v.description('Config object update parameters'),
  ),
  v.metadata({ ref: 'ConfigUpdateParam' }),
)

export type ConfigUpdateParam = v.InferOutput<typeof ConfigUpdateParamSchema>

export const ConfigsResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.pipe(
      v.object({ configs: v.array(ConfigSchema) }),
      v.description('List of configurations'),
    ),
  }),
  v.metadata({ ref: 'ConfigsResponse' }),
)

export type ConfigsResponse = v.InferOutput<typeof ConfigsResponseSchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('  Full country names (ISO 3166)\n'),
    v.metadata({ examples: ['England'] }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountryISOSchema = v.pipe(
  v.pipe(
    v.picklist(['GBR', 'IMN', 'JEY', 'GGY', 'USA', 'PRI', 'GUM', 'IRL']),
    v.description('  3 letter country code (ISO 3166-1)\n'),
  ),
  v.metadata({ ref: 'CountryISO' }),
)

export type CountryISO = v.InferOutput<typeof CountryISOSchema>

export const CountryISO2Schema = v.pipe(
  v.pipe(
    v.picklist(['GB', 'IM', 'JE', 'GG', 'US', 'PR', 'GU', 'IE']),
    v.description(' 2 letter country code (ISO 3166-1)\n'),
  ),
  v.metadata({ ref: 'CountryISO2' }),
)

export type CountryISO2 = v.InferOutput<typeof CountryISO2Schema>

export const CountryIsoParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard.\nFilter by multiple countries with a comma separated list. E.g. `GBR,IRL`',
    ),
    v.metadata({ examples: ['GBR'] }),
  ),
  v.metadata({ ref: 'CountryIsoParam' }),
)

export type CountryIsoParam = v.InferOutput<typeof CountryIsoParamSchema>

export const CountryParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by country. Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man.',
    ),
    v.metadata({ examples: ['England'] }),
  ),
  v.metadata({ ref: 'CountryParam' }),
)

export type CountryParam = v.InferOutput<typeof CountryParamSchema>

export const DatasetSchema = v.pipe(
  v.pipe(
    v.picklist(['paf', 'pafw', 'pafa', 'mr', 'nyb', 'usps', 'ecaf', 'ecad']),
    v.description(
      'Indicates the provenance of an address.\n\n  - `paf` (GBR) Postcode Address File\n  - `mr` (GBR) Multiple Residence File\n  - `nyb` (GBR) Not Yet Built File\n  - `pafa` (GBR) Alias File\n  - `pafw` (GBR) Welsh File\n  - `ecaf` (IRL) Eircode ECAF\n  - `ecad` (IRL) Eircode ECAD\n  - `usps` (USA) USPS Zip+4',
    ),
  ),
  v.metadata({ ref: 'Dataset' }),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const EircBaseSchema = v.pipe(
  v.object({
    address_reference: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16)),
      v.description(
        'The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider.',
      ),
    ),
    building_group: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description(
        'A building group is a collection of buildings with a collective name, located on or near the same thoroughfare.',
      ),
      v.metadata({ examples: ['Marrian Terrace'] }),
    ),
    building_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description(
        'The name given to the building. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group.',
      ),
      v.metadata({ examples: ['Rose Cottage'] }),
    ),
    building_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        "A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a sub-unit within it.\nA complex building number may be one of the following:\n  - Dual. Two number separated by '/' e.g. 63/64 = 63, 64\n  - Sequence. An odd or even sequence of numbers with lower and upper bound separated by an underscore '_' e.g. `1_5` = 1,3,5 and `2_6` = 2,4,6 \n  - Range. A range of consecutive numbers with lower and upper bound separated by a dash '-' e.g. `63-66` = 63, 64, 56, 66\nThe building number never appears on a line by itself and can prepend Building Group, Primary Thoroughfare or Primary Locality.",
      ),
      v.metadata({ examples: [22] }),
    ),
    country: v.pipe(v.literal('Ireland'), v.description('  Full country names (ISO 3166)\n')),
    country_iso: v.pipe(v.literal('IRL'), v.description('  3 letter country code (ISO 3166-1)\n')),
    country_iso_2: v.pipe(v.literal('IE'), v.description(' 2 letter country code (ISO 3166-1)\n')),
    dataset: v.pipe(v.string(), v.description('Source of address')),
    department: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description(
        'The department or division within an organisation. If the department element exists, then the organisation must also exist.',
      ),
      v.metadata({ examples: ['Accounts Department'] }),
    ),
    eircode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description(
        'The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`.\n\nThe Eircode is always the last line of a Postal Address generated within the state, e.g. if an address has four lines then the Eircode will be on its own on Address Line 5. For inbound international mail the country name IRELAND should be appended as the last line of the Postal Address.',
      ),
      v.metadata({ examples: ['A65 R2AF'] }),
    ),
    id: IDSchema,
    language: v.pipe(
      v.picklist(['en', 'ga']),
      v.description('Language represented by 2 letter ISO Code (639-1)\n'),
    ),
    latitude: LatitudeSchema,
    line_1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 1'),
    ),
    line_2: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 2'),
    ),
    line_3: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 3'),
    ),
    line_4: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 4'),
    ),
    line_5: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 5'),
    ),
    line_6: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 6'),
    ),
    line_7: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 7'),
    ),
    line_8: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 8'),
    ),
    line_9: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
      v.description('Address Line 9'),
    ),
    longitude: LongitudeSchema,
    organisation: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description('Organisation name'),
      v.metadata({ examples: ['Oak Tree Limited'] }),
    ),
    post_county: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(30)),
      v.description(
        'One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The Post County is normally used as part of the Postal Address with some exceptions e.g. Dublin Postal Districts where the Post County is not used and some Post Towns (e.g. Tipperary, Kildare, etc.) that have the same name as the Post County.',
      ),
      v.metadata({ examples: ['Cork'] }),
    ),
    primary_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        'First locality elements which can refer to areas, districts, industrial estates, towns, etc.\n\nThe primary locality refers to the specific place the address is.\n\nIn urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or town. Industrial estates with named thoroughfares are also held as localities. In rural areas the primary locality is generally a townland name.',
      ),
      v.metadata({ examples: ['Cookstown Industrial Estate'] }),
    ),
    primary_thoroughfare: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        'The name of the thoroughfare on which premises are located. It may appear on a line by itself or be appended to either a sub building or building number.\n\nAddresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a Retail Centre or Business Park, and the thoroughfare is not part of the Postal Address.',
      ),
      v.metadata({ examples: ['Griffith Road'] }),
    ),
    secondary_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        'Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality.\n\nIt is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county.\n\nSecondary localities are more likely to be required for rural addresses.\n\nSecond locality elements which can refer to areas, districts, industrial estates, towns, etc\n\nThe secondary locality helps identify where the primary locality is located.',
      ),
      v.metadata({ examples: ['Manorhamilton'] }),
    ),
    secondary_thoroughfare: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        'It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address.\n\nSecondary thoroughfare are generally used to assist locating a primary thoroughfare.',
      ),
      v.metadata({ examples: ['Navan Road'] }),
    ),
    sub_building_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(60)),
      v.description('The sub-building refers to an apartment, flat or unit within a building.'),
      v.metadata({ examples: ['Flat 1'] }),
    ),
    tertiary_locality: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description(
        'Also known as the Post Town.\n\nThe name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24".\n\nThe post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist4, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as POST TOWNS, chosen because of their accessibility and convenience."',
      ),
      v.metadata({ examples: ['Dublin 14'] }),
    ),
  }),
  v.metadata({ ref: 'EircBase' }),
)

export type EircBase = v.InferOutput<typeof EircBaseSchema>

export const EcadAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      EircBaseSchema,
      v.partial(
        v.object({
          address_point_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Address Point ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          address_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Addresses points can assume one of the following values:\n\n- Residential Address Point. This type of address point has one residential addresses associated with it.\n- Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other organisation) associated with it.\n- Mixed Address Point. This is a special case where the residential and non residential addresses in the building are essentially the same address. The typical example is a farm house on an active farm. It is important to note that this is a special case. In general a building with both residential and non-residential addresses (e.g. an apartment over a shop) will receive two address points, one commercial and one residential, and hence two Eircodes.\n\nBuildings can contain multiple address points of type Residential and/or Non-Residential.',
            ),
          ),
          building_address_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'The building type can assume one of the following values:\n\n- Single Occupancy Residential Building. This type of building contains one residential address.\n- Multi Occupancy Residential Building. This type of building contains multiple residential addresses.\n- Single Occupancy Non-Residential Building. This type of building contains one non-residential address (business, club or other organisation).\n- Multi Occupancy Non-Residential Building. This type of building contains multiple non-residential addresses (business, club or other organisation).\n- Multi Occupancy Mixed Use Building. This type of building contains multiple residential and non- residential addresses.\n\nBuildings can also have a more specific address types such as a Hospital, School, Shopping Centre, etc.',
            ),
          ),
          building_group_address_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'The building group type can be:\n\n- Residential Building Group. This type of building group contains buildings with residential addresses only.\n- Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation) only.\n- Mixed Building Group. This type of building group contains buildings with residential and non-residential addresses. Can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.\n\nBuilding groups can also have a more specific address type such as a Hospital, School, Shopping Centre, etc.',
            ),
          ),
          building_group_id: v.pipe(
            v.string(),
            v.description('Building Group ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          building_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Building ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          building_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Describes the type of building, e.g. detached, semi-detached, bungalow.',
            ),
          ),
          building_use: v.pipe(
            v.picklist(['R', 'C', 'B', 'U']),
            v.description(
              'Can be one of:\n\n- `R` Residential \n- `C` Commercial\n- `B` Both \n- `U` Unknown',
            ),
          ),
          dataset: v.literal('ecad'),
          ded_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Unique Identifier for Electoral Divisions 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
            ),
          ),
          ecad_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Unique 10 digit ECAD ID'),
            v.metadata({ examples: ['17000000'] }),
          ),
          gaeltacht: v.pipe(
            v.boolean(),
            v.description(
              'Gaeltact refers to a district where the Irish government recognises that the Irish language is the predominant language.\n\nReturns `true` if address is in a Gaeltacht area and `false` if not.',
            ),
          ),
          gaeltacht_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Unique Identifier for the 7 Gaeltacht areas 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
            ),
          ),
          holiday_home: v.pipe(
            v.picklist(['N', 'Y', '']),
            v.description(
              'A Yes/No field, indicating whether or not the building is a holiday home.',
            ),
          ),
          local_authority: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('Name of local authority'),
          ),
          nace_category: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('Name of the NACE Category'),
          ),
          nace_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('The NACE Code for the Category.'),
          ),
          nua: v.pipe(
            v.boolean(),
            v.description(
              'NUA means "non-unique address".\n\nThe NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address.\n\nIreland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of all Irish addresses are non-unique which equates to 600,000 addresses.\n\nThe typical example of NUA addressing is where every address in a townland is the same. The way that post is delivered is by local knowledge of postal delivery personnel of which addressee lives in which house.\n\nN.B. For a NUA address, it is impossible to match to a unique record in the ECAD and assign an Eircode.',
            ),
          ),
          org_vacant: v.pipe(
            v.picklist(['Y', 'N', '']),
            v.description('A Yes/No field, indicating whether the organisation is vacant.'),
          ),
          organisation_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Organisation ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          post_county_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Post County ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          post_town: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'The post town is a significant element of the Postal Address, however it is not always populated in an address. The official post office guide, Eolaí an Phoist1, describes post towns in the following manner:\n\n"A provincial postal address may include the name of a town or village several miles distant, with which the addressee has little or no connection, and, in some places, especially if this residence happens to be near a county boundary, the name of the neighbouring county instead of the county in which he actually resides. The explanation is that the main mail despatches have to be sent for more detailed sub division to certain centres known as post towns, chosen because of their accessibility and convenience."',
            ),
          ),
          post_town_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Post Town ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          postaim_presort_152: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('An Post sorting information.'),
          ),
          postaim_presort_61: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('An Post sorting information.'),
          ),
          primary_locality_address_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
            ),
          ),
          primary_locality_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Primary Locality ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          primary_thoroughfare_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
            v.description('Primary Thoroughfare ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          publicity_post_zone: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description('An Post publicity post zone information.'),
          ),
          secondary_locality_address_type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'The locality type can be:\n  - Rural Locality. This is generally a townland.\n  - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc.\n  - Shopping District. Shopping Centre.\n  - Housing Estate. Residential Housing Estate.\n  - Village. Based on Census 2011 population < 1,500.\n  - Town. Based on Census 2011 population > 1,500.\n  - Urban Area. Wholly within a village/town/city e.g. Rathmines.\n  - Suburban Locality. This is an area that is both rural and urban, as it is both a townland, and also an area name applied to houses in a town, as the town has extended partially into the townland.\n\nWhere the locality is also the post town, the type can be:\n  - Village. Based on Census 2011 population < 1,500\n  - Town. Based on Census 2011 population > 1,500\n  - Postal District. Dublin 1 to 24\n  - City. Dublin, Cork, Limerick, Galway or Waterford',
            ),
          ),
          secondary_locality_id: v.pipe(
            v.string(),
            v.description('Secondary Locality ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          secondary_thoroughfare_id: v.pipe(
            v.string(),
            v.description('Secondary Thoroughfare ID'),
            v.metadata({ examples: ['10098783'] }),
          ),
          small_area_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Unique Identifier for the Small Area 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
            ),
          ),
          townland_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0)),
            v.description(
              'Unique Identifier for townland 2017 data.\n\nNote that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be notified ahead of his change.',
            ),
          ),
          under_construction: v.pipe(
            v.picklist(['N', 'Y', '']),
            v.description(
              'A Yes/No field, indicating whether or not the building is under construction.',
            ),
          ),
          vacant: v.pipe(
            v.picklist(['Y', 'N', '']),
            v.description('A Yes/No field, indicating whether the building is vacant.'),
          ),
        }),
      ),
    ]),
    v.description('The ECAD contains additional data for each ECAF address.'),
  ),
  v.metadata({ ref: 'EcadAddress' }),
)

export type EcadAddress = v.InferOutput<typeof EcadAddressSchema>

export const EcafAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      EircBaseSchema,
      v.partial(
        v.object({
          dataset: v.literal('ecaf'),
          ecaf_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10)),
            v.description(
              'The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It is represented as a number up to 10 digits long. All other fields in ECAF are alphanumeric.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'ECAF is the Eircode Address File which contains one record for each Postal Address. English language and Irish language versions are available. It is distributed as a flat file, details of data provision and updates are provided in section 2.',
    ),
  ),
  v.metadata({ ref: 'EcafAddress' }),
)

export type EcafAddress = v.InferOutput<typeof EcafAddressSchema>

export const EmailSchema = v.pipe(
  v.object({
    catchall: v.pipe(
      v.boolean(),
      v.description('Returns `true` if this domain accepts all emails regardless of username'),
    ),
    deliverable: v.pipe(v.boolean(), v.description('Returns `true` if the email can be delivered')),
    disposable: v.pipe(
      v.boolean(),
      v.description('Returns `true` if email comes from a disposable email service like temp-mail'),
    ),
    free: v.pipe(
      v.boolean(),
      v.description(
        'Returns `true` if the email originates from a free service like Outlook or Gmail.',
      ),
    ),
    result: v.picklist(['deliverable', 'not_deliverable']),
    role: v.pipe(
      v.boolean(),
      v.description(
        'Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc',
      ),
    ),
  }),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const UnknownEmailSchema = v.pipe(
  v.object({
    catchall: v.pipe(v.nullable(v.null()), v.description('Catch-all status is not known')),
    deliverable: v.pipe(v.nullable(v.null()), v.description('Deliverability is not known')),
    disposable: v.pipe(v.nullable(v.null()), v.description('Disposability is not known')),
    free: v.pipe(v.nullable(v.null()), v.description('Free email provider is not known')),
    result: v.literal('unknown'),
    role: v.pipe(v.nullable(v.null()), v.description('Role is not known')),
  }),
  v.metadata({ ref: 'UnknownEmail' }),
)

export type UnknownEmail = v.InferOutput<typeof UnknownEmailSchema>

export const EmailResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([EmailSchema, UnknownEmailSchema]),
  }),
  v.metadata({ ref: 'EmailResponse' }),
)

export type EmailResponse = v.InferOutput<typeof EmailResponseSchema>

export const EndParamSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
    ),
    v.metadata({ examples: [1418556477882] }),
  ),
  v.metadata({ ref: 'EndParam' }),
)

export type EndParam = v.InferOutput<typeof EndParamSchema>

export const FilterParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
    ),
    v.metadata({ examples: ['line_1,line_2,line_3'] }),
  ),
  v.metadata({ ref: 'FilterParam' }),
)

export type FilterParam = v.InferOutput<typeof FilterParamSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.picklist(['en', 'cy', 'ga']),
    v.description('Language represented by 2 letter ISO Code (639-1)\n'),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const AddressSecondaryAbbreviationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. \nThis code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers.',
    ),
  ),
  v.metadata({ ref: 'address_secondary_abbreviation' }),
)

export type AddressSecondaryAbbreviation = v.InferOutput<typeof AddressSecondaryAbbreviationSchema>

export const BaseAlternateCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['A', 'B', '']),
    v.description(
      'Code that specifies whether a record is a base (preferred) or alternate record. \nBase records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are generally preferred over alternate records.\nGovernment deliveries will only be listed on alternate records with the appropriate government building indicator (federal, state, or city) set.',
    ),
  ),
  v.metadata({ ref: 'base_alternate_code' }),
)

export type BaseAlternateCode = v.InferOutput<typeof BaseAlternateCodeSchema>

export const BuildingOrFirmNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information.\nThis field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.”',
    ),
    v.metadata({ examples: ['POSTMASTER'] }),
  ),
  v.metadata({ ref: 'building_or_firm_name' }),
)

export type BuildingOrFirmName = v.InferOutput<typeof BuildingOrFirmNameSchema>

export const CarrierRouteIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A 4 character ID identifying the postal route for the address.\nThe first character indicates the route type. Specifically:\n- "B" indicates PO Box\n- "H" indicates highway\n- "C" indicates city\n- "G" indicates general\n- "R" indicates rural',
    ),
    v.metadata({ examples: ['R012'] }),
  ),
  v.metadata({ ref: 'carrier_route_id' }),
)

export type CarrierRouteId = v.InferOutput<typeof CarrierRouteIdSchema>

export const CarrierRouteRateSortationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed.',
    ),
  ),
  v.metadata({ ref: 'carrier_route_rate_sortation' }),
)

export type CarrierRouteRateSortation = v.InferOutput<typeof CarrierRouteRateSortationSchema>

export const CitySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A valid city name for mailing purposes; appears in the last line of an address on a mail piece.',
    ),
    v.metadata({ examples: ['HOLTSVILLE'] }),
  ),
  v.metadata({ ref: 'city' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const CityAbbreviationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field will be blank.',
    ),
    v.metadata({ examples: ['W TOWNSHEND'] }),
  ),
  v.metadata({ ref: 'city_abbreviation' }),
)

export type CityAbbreviation = v.InferOutput<typeof CityAbbreviationSchema>

export const CityStateMailingNameIndicatorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies whether or not the city state name can be used as a last line of address on a mail piece.\n- "Y = City/state name is a USPS-approved mailing name."\n- "N = City/state name is not approved for mailing purposes."',
    ),
  ),
  v.metadata({ ref: 'city_state_mailing_name_indicator' }),
)

export type CityStateMailingNameIndicator = v.InferOutput<
  typeof CityStateMailingNameIndicatorSchema
>

export const CityStateNameFacilityCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['B', 'C', 'N', 'P', 'S', 'U', 'Y', '']),
    v.description(
      'The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following:\n- B = Branch\n- C = Community post office (CPO)\n- N = Non-postal community name, former USPS facility, or place name\n- P = Post Office\n- S = Station\n- U = Urbanization',
    ),
  ),
  v.metadata({ ref: 'city_state_name_facility_code' }),
)

export type CityStateNameFacilityCode = v.InferOutput<typeof CityStateNameFacilityCodeSchema>

export const CongressionalDistrictNumberSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(
        v.number(),
        v.description('Congressional district number'),
        v.metadata({ examples: [6] }),
      ),
    ]),
    v.description(
      'A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a state, the code will be "AL" (at large).',
    ),
  ),
  v.metadata({ ref: 'congressional_district_number' }),
)

export type CongressionalDistrictNumber = v.InferOutput<typeof CongressionalDistrictNumberSchema>

export const UspsCountrySchema = v.pipe(
  v.pipe(
    v.picklist(['United States', 'Guam', 'Puerto Rico']),
    v.description('  Full country names (ISO 3166)\n'),
  ),
  v.metadata({ ref: 'usps_country' }),
)

export type UspsCountry = v.InferOutput<typeof UspsCountrySchema>

export const UspsCountryIsoSchema = v.pipe(
  v.pipe(
    v.picklist(['USA', 'PRI', 'GUM']),
    v.description('  3 letter country code (ISO 3166-1)\n'),
  ),
  v.metadata({ ref: 'usps_country_iso' }),
)

export type UspsCountryIso = v.InferOutput<typeof UspsCountryIsoSchema>

export const UspsCountryIso2Schema = v.pipe(
  v.pipe(v.picklist(['US', 'PR', 'GU']), v.description(' 2 letter country code (ISO 3166-1)\n')),
  v.metadata({ ref: 'usps_country_iso_2' }),
)

export type UspsCountryIso2 = v.InferOutput<typeof UspsCountryIso2Schema>

export const CountySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank.',
    ),
    v.metadata({ examples: ['Suffolk'] }),
  ),
  v.metadata({ ref: 'county' }),
)

export type County = v.InferOutput<typeof CountySchema>

export const CountyNumberSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(v.number(), v.description('FIPS code'), v.metadata({ examples: [53] })),
    ]),
    v.description(
      'The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank.',
    ),
  ),
  v.metadata({ ref: 'county_number' }),
)

export type CountyNumber = v.InferOutput<typeof CountyNumberSchema>

export const UspsDatasetSchema = v.pipe(
  v.pipe(v.literal('usps'), v.description('Identifies the address as sourced from USPS')),
  v.metadata({ ref: 'usps_dataset' }),
)

export type UspsDataset = v.InferOutput<typeof UspsDatasetSchema>

export const FinanceNumberSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.description('Empty string `""` if not available')),
      v.pipe(v.number(), v.description('Finance Number'), v.metadata({ examples: [351560] })),
    ]),
    v.description(
      'A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data.',
    ),
  ),
  v.metadata({ ref: 'finance_number' }),
)

export type FinanceNumber = v.InferOutput<typeof FinanceNumberSchema>

export const GovernmentBuildingIndicatorSchema = v.pipe(
  v.pipe(
    v.picklist(['', 'A', 'B', 'C', 'D', 'E', 'F', 'G']),
    v.description(
      'An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the secondary abbreviation and/or address secondary number).\n- A = City government building—alternates only\n- B = Federal government building—alternates only\n- C = State government building—alternates only\n- D = Firm only—base and alternates\n- E = City government building and firm only—alternates only\n- F = Federal government building and firm only—alternates only\n- G = State government building and firm only—alternates only',
    ),
  ),
  v.metadata({ ref: 'government_building_indicator' }),
)

export type GovernmentBuildingIndicator = v.InferOutput<typeof GovernmentBuildingIndicatorSchema>

export const LacsStatusIndicatorSchema = v.pipe(
  v.pipe(
    v.picklist(['', 'L']),
    v.description(
      'The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city addresses are being modified to city-style addresses so that emergency services (e.g., ambulances, police) can find these addresses more efficiently.\n- L = LACS address: The old (usually rural-route) address that has been converted for the LACS system.\n- Blank = Not applicable',
    ),
  ),
  v.metadata({ ref: 'lacs_status_indicator' }),
)

export type LacsStatusIndicator = v.InferOutput<typeof LacsStatusIndicatorSchema>

export const UspsLanguageSchema = v.pipe(
  v.pipe(v.literal('en'), v.description('Language represented by 2 letter ISO Code (639-1)\n')),
  v.metadata({ ref: 'usps_language' }),
)

export type UspsLanguage = v.InferOutput<typeof UspsLanguageSchema>

export const LastLineSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Last line of the address comprising of city, state, zip code and zip+4'),
    v.metadata({ examples: ['Greenwich CT 06830-1234'] }),
  ),
  v.metadata({ ref: 'last_line' }),
)

export type LastLine = v.InferOutput<typeof LastLineSchema>

export const Line1Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The primary delivery line (usually the street address) of the address.'),
    v.metadata({ examples: ['12 Armstrong Ct Apt 12'] }),
  ),
  v.metadata({ ref: 'line_1' }),
)

export type Line1 = v.InferOutput<typeof Line1Schema>

export const Line2Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Secondary delivery line of the address. Typically populated if the first line is the firm or building name.',
    ),
    v.metadata({ examples: ['9450 Pinecroft Dr'] }),
  ),
  v.metadata({ ref: 'line_2' }),
)

export type Line2 = v.InferOutput<typeof Line2Schema>

export const MunicipalityCityStateKeySchema = v.pipe(
  v.pipe(v.string(), v.description('Municipality City State Key. Currently blank.')),
  v.metadata({ ref: 'municipality_city_state_key' }),
)

export type MunicipalityCityStateKey = v.InferOutput<typeof MunicipalityCityStateKeySchema>

export const Plus4CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('4 digit ZIP add-on code.'), v.metadata({ examples: ['1234'] })),
  v.metadata({ ref: 'plus_4_code' }),
)

export type Plus4Code = v.InferOutput<typeof Plus4CodeSchema>

export const PreferredCitySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Field that contains the default preferred or alternate preferred last-line name for a ZIP Code.',
    ),
    v.metadata({ examples: ['AGUADA'] }),
  ),
  v.metadata({ ref: 'preferred_city' }),
)

export type PreferredCity = v.InferOutput<typeof PreferredCitySchema>

export const PreferredLastLineCityStateKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City State product record that has the default preferred or alternate preferred last-line key for a given ZIP Code.',
    ),
    v.metadata({ examples: ['V13916'] }),
  ),
  v.metadata({ ref: 'preferred_last_line_city_state_key' }),
)

export type PreferredLastLineCityStateKey = v.InferOutput<
  typeof PreferredLastLineCityStateKeySchema
>

export const PrimaryNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number.',
    ),
    v.metadata({ examples: ['A298'] }),
  ),
  v.metadata({ ref: 'primary_number' }),
)

export type PrimaryNumber = v.InferOutput<typeof PrimaryNumberSchema>

export const RecordTypeCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['G', 'H', 'F', 'S', 'P', 'R', 'M', '']),
    v.description(
      'An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP + 4, and Carrier Route products) - R = Rural route/contract (5-Digit ZIP, ZIP + 4, and Carrier Route products) - M = Multi-carrier (Carrier Route product only)',
    ),
  ),
  v.metadata({ ref: 'record_type_code' }),
)

export type RecordTypeCode = v.InferOutput<typeof RecordTypeCodeSchema>

export const SecondaryNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Number of the sub unit, apartment, suite etc'),
    v.metadata({ examples: ['123A'] }),
  ),
  v.metadata({ ref: 'secondary_number' }),
)

export type SecondaryNumber = v.InferOutput<typeof SecondaryNumberSchema>

export const StateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Full name of a state, U.S. territory, or armed forces ZIP Code designation.'),
    v.metadata({ examples: ['New York'] }),
  ),
  v.metadata({ ref: 'state' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const StateAbbreviationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.”',
    ),
    v.metadata({ examples: ['NY'] }),
  ),
  v.metadata({ ref: 'state_abbreviation' }),
)

export type StateAbbreviation = v.InferOutput<typeof StateAbbreviationSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC, or UNIT.',
    ),
    v.metadata({ examples: ['GOSHEN'] }),
  ),
  v.metadata({ ref: 'street_name' }),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const StreetPostDirectionalAbbreviationSchema = v.pipe(
  v.pipe(v.string(), v.description('A geographic direction that follows the street name.')),
  v.metadata({ ref: 'street_post_directional_abbreviation' }),
)

export type StreetPostDirectionalAbbreviation = v.InferOutput<
  typeof StreetPostDirectionalAbbreviationSchema
>

export const StreetPreDirectionalAbbreviationSchema = v.pipe(
  v.pipe(v.string(), v.description('A geographic direction that precedes the street name.')),
  v.metadata({ ref: 'street_pre_directional_abbreviation' }),
)

export type StreetPreDirectionalAbbreviation = v.InferOutput<
  typeof StreetPreDirectionalAbbreviationSchema
>

export const StreetSuffixAbbreviationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Code that is the standard USPS abbreviation for the trailing designator in a street address. ',
    ),
    v.metadata({ examples: ['ST'] }),
  ),
  v.metadata({ ref: 'street_suffix_abbreviation' }),
)

export type StreetSuffixAbbreviation = v.InferOutput<typeof StreetSuffixAbbreviationSchema>

export const UpdateKeyNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for the life of the record. The field is alphanumeric and consists of the database segment code (V1, V2, W1, W2, X1, X2, Y1, Y2, Z1, or Z2) and eight characters containing an alphanumeric value ranging from 00000001 to AAAAAAAA.',
    ),
    v.metadata({ examples: ['00000001'] }),
  ),
  v.metadata({ ref: 'update_key_number' }),
)

export type UpdateKeyNumber = v.InferOutput<typeof UpdateKeyNumberSchema>

export const UrbanizationCityStateKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'An index to the City State file that provides the urbanization name for this delivery range.',
    ),
    v.metadata({ examples: ['V18475'] }),
  ),
  v.metadata({ ref: 'urbanization_city_state_key' }),
)

export type UrbanizationCityStateKey = v.InferOutput<typeof UrbanizationCityStateKeySchema>

export const ZipClassificationCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['', 'M', 'P', 'U']),
    v.description(
      'A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses.\n - M = Military ZIP Code\n - P = ZIP Code having only Post Office Boxes\n - U = Unique ZIP Code (ZIP assigned to a single organization)\n - Blank = Standard ZIP with many addresses assigned to it',
    ),
  ),
  v.metadata({ ref: 'zip_classification_code' }),
)

export type ZipClassificationCode = v.InferOutput<typeof ZipClassificationCodeSchema>

export const ZipCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. ',
    ),
    v.metadata({ examples: ['1234'] }),
  ),
  v.metadata({ ref: 'zip_code' }),
)

export type ZipCode = v.InferOutput<typeof ZipCodeSchema>

export const ZipPlus4CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece.',
    ),
    v.metadata({ examples: ['12345-6789'] }),
  ),
  v.metadata({ ref: 'zip_plus_4_code' }),
)

export type ZipPlus4Code = v.InferOutput<typeof ZipPlus4CodeSchema>

export const UspsAddressSchema = v.pipe(
  v.pipe(
    v.object({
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
    }),
    v.description('Standard USA Address'),
  ),
  v.metadata({ ref: 'UspsAddress' }),
)

export type UspsAddress = v.InferOutput<typeof UspsAddressSchema>

export const GbrGlobalAddressSchema = v.pipe(
  v.pipe(
    v.object({
      administrative_county: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      building_name: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      building_number: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      country: CountrySchema,
      country_iso: CountryISOSchema,
      country_iso_2: CountryISO2Schema,
      county: v.pipe(
        v.string(),
        v.description('State or county name'),
        v.metadata({ examples: ['Georgia'] }),
      ),
      county_code: v.pipe(
        v.string(),
        v.description('Code abbreviation for state or county used in some countries.'),
        v.metadata({ examples: ['GA'] }),
      ),
      dataset: DatasetSchema,
      delivery_point_suffix: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      department_name: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      dependant_locality: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      dependant_thoroughfare: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      district: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      double_dependant_locality: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      eastings: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      id: IDSchema,
      language: LanguageSchema,
      latitude: LatitudeSchema,
      line_1: v.pipe(
        v.string(),
        v.description('First line of the address. Typically the building number and street name'),
        v.metadata({ examples: ['10 Georgia Ave'] }),
      ),
      line_2: v.pipe(
        v.string(),
        v.description('Second line of the address. Can be blank'),
        v.metadata({ examples: [''] }),
      ),
      line_3: v.pipe(
        v.string(),
        v.description('Third line of the address. Can also be blank'),
        v.metadata({ examples: [''] }),
      ),
      longitude: LongitudeSchema,
      native: v.pipe(
        v.union([EcadAddressSchema, EcafAddressSchema, UspsAddressSchema]),
        v.description('The native representation of a non-UK address'),
      ),
      northings: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      organisation_name: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      po_box: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      post_town: v.pipe(
        v.string(),
        v.description('The city, town or other primary locality\n'),
        v.metadata({ examples: ['Commerce'] }),
      ),
      postal_county: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      postcode: v.pipe(
        v.string(),
        v.description('Represents the postal or zip code'),
        v.metadata({ examples: ['30529-2320'] }),
      ),
      postcode_inward: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      postcode_outward: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      postcode_type: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      premise: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      su_organisation_indicator: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      sub_building_name: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      thoroughfare: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
      traditional_county: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses'),
      ),
      udprn: v.pipe(
        v.string(),
        v.description('Not available for non-UK addresses. See `id` for address identifier'),
      ),
      umprn: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses. See `id` for address identifier'),
      ),
      uprn: v.pipe(
        v.literal(''),
        v.description('Not available for non-UK addresses. See `id` for address identifier'),
      ),
      ward: v.pipe(v.literal(''), v.description('Not available for non-UK addresses')),
    }),
    v.description('Global (non-UK) address in the UK address format'),
  ),
  v.metadata({ ref: 'GbrGlobalAddress' }),
)

export type GbrGlobalAddress = v.InferOutput<typeof GbrGlobalAddressSchema>

export const GbrResolveAddressResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([
      PafAddressSchema,
      MrAddressSchema,
      WelshPafAddressSchema,
      PafAliasAddressSchema,
      NybAddressSchema,
      GbrGlobalAddressSchema,
    ]),
  }),
  v.metadata({ ref: 'GbrResolveAddressResponse' }),
)

export type GbrResolveAddressResponse = v.InferOutput<typeof GbrResolveAddressResponseSchema>

export const GeonamesPlaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        admin1_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Fipscode (subject to change to iso code)'),
          v.metadata({ examples: ['ENG'] }),
        ),
        admin1_geonameid: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('GeoName ID for first administrative area'),
          v.metadata({ examples: [5353] }),
        ),
        admin1_name: v.pipe(
          v.string(),
          v.description('Name of first administrative area'),
          v.metadata({ examples: ['England'] }),
        ),
        admin2_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Code for the second administrative division'),
          v.metadata({ examples: ['06'] }),
        ),
        admin2_geonameid: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('GeoName ID for second administrative area'),
          v.metadata({ examples: [5353] }),
        ),
        admin2_name: v.pipe(
          v.string(),
          v.description('Name of second administrative area'),
          v.metadata({ examples: ['England'] }),
        ),
        admin3_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Code for third level administrative division'),
          v.metadata({ examples: ['08'] }),
        ),
        admin4_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Code for fourth level administrative division'),
          v.metadata({ examples: ['07'] }),
        ),
        alternatenames: v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
                v.description('Alternate name for place'),
                v.metadata({ examples: ['London'] }),
              ),
            ]),
          ),
          v.description('List of alternate ASCII names'),
        ),
        asciiname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('Place Name (ASCII)'),
          v.metadata({ examples: ['London'] }),
        ),
        cc2: v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.codePoints(2)),
                v.description('Alternate name for place'),
                v.metadata({ examples: ['IE'] }),
              ),
            ]),
          ),
          v.description('List of other countries codes mapping to this place'),
        ),
        country_code: v.pipe(
          v.pipe(v.string(), v.codePoints(2)),
          v.description('2 Letter ISO country code'),
          v.metadata({ examples: ['GB'] }),
        ),
        dataset: v.literal('geonames'),
        dem: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Digital elevation model'),
          v.metadata({ examples: [32] }),
        ),
        elevation: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Elevation in meters'),
        ),
        feature_class: v.pipe(
          v.picklist(['A', 'H', 'L', 'P', 'R', 'S', 'T', 'U', 'V']),
          v.description('GeoNames single letter feature code'),
        ),
        feature_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(7)),
          v.description('Full GeoNames feature code (http://www.geonames.org/export/codes.html)'),
          v.metadata({ examples: ['ADM1'] }),
        ),
        geonameid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Unique identifier for GeoNames place'),
          v.metadata({ examples: [5353] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Unique place ID'),
          v.metadata({ examples: ['geonames_5353'] }),
        ),
        latitude: LatitudeSchema,
        longitude: LongitudeSchema,
        modification_date: v.pipe(
          v.pipe(v.string(), v.codePoints(10)),
          v.description('Datetime format'),
          v.metadata({ examples: ['2015-03-09'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('Place name (UTF8)'),
          v.metadata({ examples: ['London'] }),
        ),
        population: v.pipe(
          v.string(),
          v.description(
            'Population at place. Represented as string as it could be a larger than a 32bit integer',
          ),
          v.metadata({ examples: ['7392832'] }),
        ),
        timezone: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
          v.description('The IANA timezone ID'),
          v.metadata({ examples: ['Europe/London'] }),
        ),
      }),
    ),
    v.description('Full GeoNames place specification'),
  ),
  v.metadata({ ref: 'GeonamesPlace' }),
)

export type GeonamesPlace = v.InferOutput<typeof GeonamesPlaceSchema>

export const InvalidPhoneNumberSchema = v.pipe(
  v.object({
    country: v.pipe(v.nullable(v.null()), v.description('Full country name')),
    current_carrier: v.optional(
      v.pipe(
        v.nullable(v.null()),
        v.description(
          'Representation of current phone carrier information like network code, name, country, network type',
        ),
      ),
    ),
    international_format: v.pipe(
      v.nullable(v.null()),
      v.description('Phone number formatted to international standard'),
    ),
    iso_country: v.pipe(v.nullable(v.null()), v.description('Country code in 3 letter ISO format')),
    iso_country_2: v.pipe(
      v.nullable(v.null()),
      v.description('Country code in 2 letter ISO format'),
    ),
    national_format: v.pipe(
      v.nullable(v.null()),
      v.description('Phone number formatted to local standard'),
    ),
    original_carrier: v.optional(
      v.pipe(
        v.nullable(v.null()),
        v.description(
          'Representation of original phone carrier information like network code, name, country, network type',
        ),
      ),
    ),
    valid: v.literal(false),
  }),
  v.metadata({ ref: 'InvalidPhoneNumber' }),
)

export type InvalidPhoneNumber = v.InferOutput<typeof InvalidPhoneNumberSchema>

export const LicenseeEditableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(
            "Licensee's first, second and third line address as well as post town concatenated by commas",
          ),
          v.metadata({ examples: ['12 High Street, Manchester'] }),
        ),
        daily: v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
              ),
              v.metadata({ examples: [10000] }),
            ),
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Licensee individual or organisation name'),
          v.metadata({ examples: ['Qwerty Widgets Limited'] }),
        ),
        postcode: v.pipe(
          v.string(),
          v.description("Licensee's postcode"),
          v.metadata({ examples: ['ID1 1QD'] }),
        ),
        whitelist: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] }))),
          v.description(
            'A list of allowed URLs. An empty list means that whitelisting is disabled',
          ),
        ),
      }),
    ),
    v.description('Licensee object which can be defined by user'),
  ),
  v.metadata({ ref: 'LicenseeEditable' }),
)

export type LicenseeEditable = v.InferOutput<typeof LicenseeEditableSchema>

export const LicenseeSchema = v.pipe(
  v.intersect([
    LicenseeEditableSchema,
    v.pipe(
      v.looseObject({
        createdAt: v.pipe(
          v.string(),
          v.description('Timestamp for when the licensee was created'),
          v.metadata({ examples: ['2016-01-21T17:14:49.971Z'] }),
        ),
        daily: v.object({
          count: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'The number lookups performed by the licensee on the day represented b `licesees.daily.updatedAt`',
            ),
            v.metadata({ examples: [232] }),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.description('The timestamp when the limit was last used.'),
            v.metadata({ examples: ['2016-08-05T16:43:28.865Z'] }),
          ),
        }),
        id: v.pipe(
          v.string(),
          v.description(
            'An immutable ID provided for every licensee. Primarily used for paginated list requests.\n',
          ),
          v.metadata({ examples: ['56a11209ebe230380bf104c3'] }),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'Uniquely identifies a licensee for a key. \n\nRequired to perform paid lookups for a specific licensee. Typically begins `sk_`.\n',
          ),
          v.metadata({ examples: ['sl_ijoiqsxeQgXW2gkiE0X94'] }),
        ),
      }),
      v.check((input) => ['name', 'address', 'postcode', 'whitelist'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Licensee' }),
)

export type Licensee = v.InferOutput<typeof LicenseeSchema>

export const LicenseeParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Uniquely identifies a licensee\n'),
    v.metadata({ examples: ['sk_hk71kco54zGSGvF9eXXrvvnMOLLNh'] }),
  ),
  v.metadata({ ref: 'LicenseeParam' }),
)

export type LicenseeParam = v.InferOutput<typeof LicenseeParamSchema>

export const LicenseeResponseSchema = v.pipe(
  v.object({ code: v.literal(2000), message: v.literal('Success'), result: LicenseeSchema }),
  v.metadata({ ref: 'LicenseeResponse' }),
)

export type LicenseeResponse = v.InferOutput<typeof LicenseeResponseSchema>

export const LicenseesResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.pipe(
      v.partial(
        v.object({
          hasMore: v.pipe(
            v.boolean(),
            v.description(
              'Returns true if there are more licensees listed after the maximum number of results as implied by `limit`',
            ),
          ),
          licensees: v.array(LicenseeSchema),
        }),
      ),
      v.description('List of licensees'),
    ),
  }),
  v.metadata({ ref: 'LicenseesResponse' }),
)

export type LicenseesResponse = v.InferOutput<typeof LicenseesResponseSchema>

export const LimitParamSchema = v.pipe(
  v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      10,
    ),
    v.description(
      'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
    ),
    v.metadata({ examples: [5] }),
  ),
  v.metadata({ ref: 'LimitParam' }),
)

export type LimitParam = v.InferOutput<typeof LimitParamSchema>

export const NotFoundResponseSchema = v.pipe(
  v.intersect([
    ErrorResponseSchema,
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('`404X` type error response code'),
      ),
      message: v.pipe(v.string(), v.description('Resource not found error description')),
    }),
  ]),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const PageParamSchema = v.pipe(
  v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      0,
    ),
    v.description(
      '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
    ),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'PageParam' }),
)

export type PageParam = v.InferOutput<typeof PageParamSchema>

export const PhoneNumberSchema = v.pipe(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('Full country name'),
      v.metadata({ examples: ['United Kingdom'] }),
    ),
    current_carrier: v.pipe(
      CarrierSchema,
      v.description(
        'Representation of current phone carrier information like network code, name, country, network type',
      ),
    ),
    international_format: v.pipe(
      v.string(),
      v.description('Phone number formatted to international standard'),
      v.metadata({ examples: ['442071128019'] }),
    ),
    iso_country: v.pipe(
      v.string(),
      v.description('Country code in 3 letter ISO format'),
      v.metadata({ examples: ['GBR'] }),
    ),
    iso_country_2: v.pipe(
      v.string(),
      v.description('Country code in 2 letter ISO format'),
      v.metadata({ examples: ['GB'] }),
    ),
    national_format: v.pipe(
      v.string(),
      v.description('Phone number formatted to local standard'),
      v.metadata({ examples: ['020 7112 8019'] }),
    ),
    original_carrier: v.pipe(
      CarrierSchema,
      v.description(
        'Representation of original phone carrier information like network code, name, country, network type',
      ),
    ),
    valid: v.literal(true),
  }),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumberResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([PhoneNumberSchema, InvalidPhoneNumberSchema]),
  }),
  v.metadata({ ref: 'PhoneNumberResponse' }),
)

export type PhoneNumberResponse = v.InferOutput<typeof PhoneNumberResponseSchema>

export const PlaceCountryIsoSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('  3 letter country code (ISO 3166-1)\n'),
    v.metadata({ examples: ['GBR'] }),
  ),
  v.metadata({ ref: 'place_country_iso' }),
)

export type PlaceCountryIso = v.InferOutput<typeof PlaceCountryIsoSchema>

export const PlaceDescriptiveNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Longer form description of the place.\n'),
    v.metadata({ examples: ['London, United Kingdom'] }),
  ),
  v.metadata({ ref: 'place_descriptive_name' }),
)

export type PlaceDescriptiveName = v.InferOutput<typeof PlaceDescriptiveNameSchema>

export const PlaceNameSchema = v.pipe(
  v.pipe(v.string(), v.description('Place name\n'), v.metadata({ examples: ['London'] })),
  v.metadata({ ref: 'place_name' }),
)

export type PlaceName = v.InferOutput<typeof PlaceNameSchema>

export const PlaceSchema = v.pipe(
  v.pipe(
    v.object({
      country_iso: PlaceCountryIsoSchema,
      dataset: v.pipe(
        v.literal('geonames'),
        v.description('Indicates the provenance of a place.\n\n  - `geonames` GeoNames place'),
      ),
      descriptive_name: PlaceDescriptiveNameSchema,
      id: v.pipe(
        v.string(),
        v.description('Global unique internally generated identifier for a place'),
        v.metadata({ examples: ['geonames_5353'] }),
      ),
      language: LanguageSchema,
      latitude: LatitudeSchema,
      longitude: LongitudeSchema,
      name: PlaceNameSchema,
      native: v.optional(
        v.pipe(v.union([GeonamesPlaceSchema]), v.description('Native representation of a place')),
      ),
    }),
    v.description('Represents a geographical place'),
  ),
  v.metadata({ ref: 'Place' }),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const PlaceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique identifier for place\n'),
    v.metadata({ examples: ['geonames_5324'] }),
  ),
  v.metadata({ ref: 'place_id' }),
)

export type PlaceId = v.InferOutput<typeof PlaceIdSchema>

export const PlaceSuggestionSchema = v.pipe(
  v.pipe(
    v.object({
      country_iso: PlaceCountryIsoSchema,
      descriptive_name: PlaceDescriptiveNameSchema,
      id: PlaceIdSchema,
      name: PlaceNameSchema,
    }),
    v.description('Represents a possible place given an autocomplete query.\n'),
  ),
  v.metadata({ ref: 'PlaceSuggestion' }),
)

export type PlaceSuggestion = v.InferOutput<typeof PlaceSuggestionSchema>

export const PlaceResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.object({
      hits: v.pipe(
        v.array(v.union([PlaceSuggestionSchema])),
        v.description('List of up to 10 matching places\n'),
      ),
    }),
  }),
  v.metadata({ ref: 'PlaceResponse' }),
)

export type PlaceResponse = v.InferOutput<typeof PlaceResponseSchema>

export const PostTownParamSchema = v.pipe(
  v.pipe(v.string(), v.description('Filter by town. '), v.metadata({ examples: ['London'] })),
  v.metadata({ ref: 'PostTownParam' }),
)

export type PostTownParam = v.InferOutput<typeof PostTownParamSchema>

export const PostcodeAreaParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
    ),
    v.metadata({ examples: ['SW'] }),
  ),
  v.metadata({ ref: 'PostcodeAreaParam' }),
)

export type PostcodeAreaParam = v.InferOutput<typeof PostcodeAreaParamSchema>

export const PostcodeNotFoundResponseSchema = v.pipe(
  v.object({
    code: v.literal(4040),
    message: v.literal('Postcode not found'),
    suggestions: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['SN13 0SF'] }))),
      v.description('A list of alternate nearest matching postcodes you can try'),
    ),
  }),
  v.metadata({ ref: 'PostcodeNotFoundResponse' }),
)

export type PostcodeNotFoundResponse = v.InferOutput<typeof PostcodeNotFoundResponseSchema>

export const PostcodeOutwardParamSchema = v.pipe(
  v.pipe(v.string(), v.description('Filter by outward code.'), v.metadata({ examples: ['1AA'] })),
  v.metadata({ ref: 'PostcodeOutwardParam' }),
)

export type PostcodeOutwardParam = v.InferOutput<typeof PostcodeOutwardParamSchema>

export const PostcodeParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by postcode. Can be combined with query to perform a postcode + building number/name search.',
    ),
    v.metadata({ examples: ['SW1A 2AA'] }),
  ),
  v.metadata({ ref: 'PostcodeParam' }),
)

export type PostcodeParam = v.InferOutput<typeof PostcodeParamSchema>

export const PostcodeResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.pipe(
      v.array(
        v.union([
          PafAddressSchema,
          MrAddressSchema,
          NybAddressSchema,
          PafAliasAddressSchema,
          WelshPafAddressSchema,
          GbrGlobalAddressSchema,
        ]),
      ),
      v.description(
        'All addresses listed at the postcode.\n\nIf Eircode is enabled, addreses for the Republic of Ireland will be returned in the English format.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'PostcodeResponse' }),
)

export type PostcodeResponse = v.InferOutput<typeof PostcodeResponseSchema>

export const PostcodeSectorParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by postcode sector, the outward code plus first numeric of the inward code. ',
    ),
    v.metadata({ examples: ['SW1A 2'] }),
  ),
  v.metadata({ ref: 'PostcodeSectorParam' }),
)

export type PostcodeSectorParam = v.InferOutput<typeof PostcodeSectorParamSchema>

export const PostcodeTypeParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by Postcode Type. Useful for separating organisational and residential addresses',
    ),
    v.metadata({ examples: ['L'] }),
  ),
  v.metadata({ ref: 'PostcodeTypeParam' }),
)

export type PostcodeTypeParam = v.InferOutput<typeof PostcodeTypeParamSchema>

export const RateLimitedResponseSchema = v.pipe(
  v.intersect([
    ErrorResponseSchema,
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('`429X` type error response code'),
      ),
      message: v.pipe(v.string(), v.description('Request is being rate limited')),
    }),
  ]),
  v.metadata({ ref: 'RateLimitedResponse' }),
)

export type RateLimitedResponse = v.InferOutput<typeof RateLimitedResponseSchema>

export const ResolvePlaceResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([PlaceSchema]),
  }),
  v.metadata({ ref: 'ResolvePlaceResponse' }),
)

export type ResolvePlaceResponse = v.InferOutput<typeof ResolvePlaceResponseSchema>

export const SmallUserParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Filter by Organisation Indicator. Useful for separating organisational and residential addresses',
    ),
    v.metadata({ examples: ['Y'] }),
  ),
  v.metadata({ ref: 'SmallUserParam' }),
)

export type SmallUserParam = v.InferOutput<typeof SmallUserParamSchema>

export const StartParamSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
    ),
    v.metadata({ examples: [1418556452651] }),
  ),
  v.metadata({ ref: 'StartParam' }),
)

export type StartParam = v.InferOutput<typeof StartParamSchema>

export const TagsParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
    ),
    v.metadata({ examples: ['foo,bar'] }),
  ),
  v.metadata({ ref: 'TagsParam' }),
)

export type TagsParam = v.InferOutput<typeof TagsParamSchema>

export const UDPRNResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([PafAddressSchema, NybAddressSchema]),
  }),
  v.metadata({ ref: 'UDPRNResponse' }),
)

export type UDPRNResponse = v.InferOutput<typeof UDPRNResponseSchema>

export const UMPRNResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([MrAddressSchema]),
  }),
  v.metadata({ ref: 'UMPRNResponse' }),
)

export type UMPRNResponse = v.InferOutput<typeof UMPRNResponseSchema>

export const UPRNParamSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
    ),
    v.metadata({ examples: ['100023336956'] }),
  ),
  v.metadata({ ref: 'UPRNParam' }),
)

export type UPRNParam = v.InferOutput<typeof UPRNParamSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.intersect([
    ErrorResponseSchema,
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('`401X` type error response code'),
      ),
      message: v.pipe(v.string(), v.description('Unauthorized request error description')),
    }),
  ]),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UsaGlobalAddressSchema = v.pipe(
  v.pipe(
    v.object({
      address_secondary_abbreviation: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      base_alternate_code: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      building_or_firm_name: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      carrier_route_id: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      carrier_route_rate_sortation: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      city: v.pipe(v.string(), v.description('City name')),
      city_abbreviation: v.pipe(v.string(), v.description('City name abbreviation (if available)')),
      city_state_mailing_name_indicator: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      city_state_name_facility_code: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      congressional_district_number: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      country: CountrySchema,
      country_iso: CountryISOSchema,
      country_iso_2: CountryISO2Schema,
      county: v.pipe(v.string(), v.description('County name')),
      county_number: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      dataset: DatasetSchema,
      finance_number: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      government_building_indicator: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      id: IDSchema,
      lacs_status_indicator: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      language: LanguageSchema,
      last_line: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      line_1: v.pipe(v.string(), v.description('First line of address')),
      line_2: v.pipe(v.string(), v.description('Second line of address')),
      municipality_city_state_key: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      native: v.pipe(
        v.union([
          EcadAddressSchema,
          EcafAddressSchema,
          PafAddressSchema,
          MrAddressSchema,
          NybAddressSchema,
          PafAliasAddressSchema,
          WelshPafAddressSchema,
        ]),
        v.description('The native representation of a non-US address'),
      ),
      plus_4_code: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      preferred_city: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      preferred_last_line_city_state_key: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      primary_number: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      record_type_code: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      secondary_number: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      state: v.pipe(v.string(), v.description('State or province')),
      state_abbreviation: v.pipe(
        v.string(),
        v.description('Code of state or province (if available)'),
      ),
      street_name: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      street_post_directional_abbreviation: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      street_pre_directional_abbreviation: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      street_suffix_abbreviation: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      update_key_number: v.pipe(v.literal(''), v.description('Not available for non-US addresses')),
      urbanization_city_state_key: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      zip_classification_code: v.pipe(
        v.literal(''),
        v.description('Not available for non-US addresses'),
      ),
      zip_code: v.pipe(v.string(), v.description('Partial postcode of address')),
      zip_plus_4_code: v.pipe(v.string(), v.description('Full postal code of address')),
    }),
    v.description('Global (non-US) Address in the US address format'),
  ),
  v.metadata({ ref: 'UsaGlobalAddress' }),
)

export type UsaGlobalAddress = v.InferOutput<typeof UsaGlobalAddressSchema>

export const UsaResolveAddressResponseSchema = v.pipe(
  v.object({
    code: v.literal(2000),
    message: v.literal('Success'),
    result: v.union([UspsAddressSchema, UsaGlobalAddressSchema]),
  }),
  v.metadata({ ref: 'UsaResolveAddressResponse' }),
)

export type UsaResolveAddressResponse = v.InferOutput<typeof UsaResolveAddressResponseSchema>

export const UserTokenParamSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
    ),
    v.metadata({ examples: ['uk_B59ScW1p1HHouf1VqclEPZUx'] }),
  ),
  v.metadata({ ref: 'UserTokenParam' }),
)

export type UserTokenParam = v.InferOutput<typeof UserTokenParamSchema>

export const EcadSchema = EcadAddressSchema

export type Ecad = v.InferOutput<typeof EcadSchema>

export const EcafSchema = EcafAddressSchema

export type Ecaf = v.InferOutput<typeof EcafSchema>

export const GeonamesSchema = GeonamesPlaceSchema

export type Geonames = v.InferOutput<typeof GeonamesSchema>
