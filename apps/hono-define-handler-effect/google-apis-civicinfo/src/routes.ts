import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SimpleAddressTypeSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city or town for the address.' }),
  ),
  line1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The street name and number of this address.' }),
  ),
  line2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The second line the address, if needed.' }),
  ),
  line3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The third line of the address, if needed.' }),
  ),
  locationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the location.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The US two letter state abbreviation of the address.' }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The US Postal Zip Code of the address.' }),
  ),
}).annotate({ description: 'A simple representation of an address.' })

export type SimpleAddressType = Schema.Schema.Type<typeof SimpleAddressTypeSchema>

export const ElectionOfficialSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the election official.' }),
  ),
  faxNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The fax number of the election official.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the election official.' }),
  ),
  officePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The office phone number of the election official.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the election official.' }),
  ),
}).annotate({ description: 'Information about individual election officials.' })

export type ElectionOfficial = Schema.Schema.Type<typeof ElectionOfficialSchema>

export const AdministrativeBodySchema = Schema.Struct({
  absenteeVotingInfoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL provided by this administrative body for information on absentee voting.',
    }),
  ),
  ballotInfoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body to give contest information to the voter.',
    }),
  ),
  correspondenceAddress: Schema.optionalKey(
    SimpleAddressTypeSchema.annotate({
      description: 'The mailing address of this administrative body.',
    }),
  ),
  electionInfoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body for looking up general election information.',
    }),
  ),
  electionNoticeText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A last minute or emergency notification text provided by this administrative body.',
    }),
  ),
  electionNoticeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
    }),
  ),
  electionOfficials: Schema.optionalKey(
    Schema.Array(ElectionOfficialSchema).annotate({
      description: 'The election officials for this election administrative body.',
    }),
  ),
  electionRegistrationConfirmationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body for confirming that the voter is registered to vote.',
    }),
  ),
  electionRegistrationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body for looking up how to register to vote.',
    }),
  ),
  electionRulesUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by this administrative body describing election rules to the voter.',
    }),
  ),
  hoursOfOperation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the hours of operation for this administrative body.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this election administrative body.' }),
  ),
  physicalAddress: Schema.optionalKey(
    SimpleAddressTypeSchema.annotate({
      description: 'The physical address of this administrative body.',
    }),
  ),
  voter_services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A description of the services this administrative body may provide.',
    }),
  ),
  votingLocationFinderUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL provided by this administrative body for looking up where to vote.',
    }),
  ),
}).annotate({
  description:
    'Information about an election administrative body (e.g. County Board of Elections).',
})

export type AdministrativeBody = Schema.Schema.Type<typeof AdministrativeBodySchema>

export const SourceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the data source.' })),
  official: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this data comes from an official government source.',
    }),
  ),
}).annotate({
  description: 'Contains information about the data source for the element containing it.',
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

type AdministrationRegionType = {
  electionAdministrationBody?: Schema.Schema.Type<typeof AdministrativeBodySchema>
  local_jurisdiction?: AdministrationRegionType
  name?: string
  sources?: readonly Schema.Schema.Type<typeof SourceSchema>[]
}

export const AdministrationRegionSchema: Schema.Codec<AdministrationRegionType, unknown> =
  Schema.Struct({
    electionAdministrationBody: Schema.optionalKey(
      AdministrativeBodySchema.annotate({
        description: 'The election administration body for this area.',
      }),
    ),
    local_jurisdiction: Schema.optionalKey(
      Schema.suspend(() => AdministrationRegionSchema).annotate({
        description:
          'The city or county that provides election information for this voter. This object can have the same elements as state.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the jurisdiction.' }),
    ),
    sources: Schema.optionalKey(
      Schema.Array(SourceSchema).annotate({
        description:
          'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
      }),
    ),
  }).annotate({
    description: 'Describes information about a regional election administrative area.',
  })

export type AdministrationRegion = Schema.Schema.Type<typeof AdministrationRegionSchema>

export const ChannelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique public identifier for the candidate's channel.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
    }),
  ),
}).annotate({ description: 'A social media or web channel for a candidate.' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CandidateSchema = Schema.Struct({
  candidateUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL for the candidate's campaign web site." }),
  ),
  channels: Schema.optionalKey(
    Schema.Array(ChannelSchema).annotate({
      description: 'A list of known (social) media channels for this candidate.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "The email address for the candidate's campaign." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
    }),
  ),
  orderOnBallot: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order the candidate appears on the ballot for this contest.',
    }),
  ),
  party: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name of the party the candidate is a member of.',
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The voice phone number for the candidate's campaign office.",
    }),
  ),
  photoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL for a photo of the candidate.' }),
  ),
}).annotate({ description: 'Information about a candidate running for elected office.' })

export type Candidate = Schema.Schema.Type<typeof CandidateSchema>

export const ElectoralDistrictSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the district.' })),
  scope: Schema.optionalKey(
    Schema.Literals([
      'statewide',
      'congressional',
      'stateUpper',
      'stateLower',
      'countywide',
      'judicial',
      'schoolBoard',
      'citywide',
      'special',
      'countyCouncil',
      'township',
      'ward',
      'cityCouncil',
      'national',
    ]).annotate({
      description:
        "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
    }),
  ),
}).annotate({ description: 'Describes the geographic scope of a contest.' })

export type ElectoralDistrict = Schema.Schema.Type<typeof ElectoralDistrictSchema>

export const ContestSchema = Schema.Struct({
  ballotPlacement: Schema.optionalKey(
    Schema.String.annotate({
      description: "A number specifying the position of this contest on the voter's ballot.",
    }),
  ),
  ballotTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The official title on the ballot for this contest, only where available.',
    }),
  ),
  candidates: Schema.optionalKey(
    Schema.Array(CandidateSchema).annotate({
      description: 'The candidate choices for this contest.',
    }),
  ),
  district: Schema.optionalKey(
    ElectoralDistrictSchema.annotate({
      description: 'Information about the electoral district that this contest is in.',
    }),
  ),
  electorateSpecifications: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of any additional eligibility requirements for voting in this contest.',
    }),
  ),
  level: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'international',
        'country',
        'administrativeArea1',
        'regional',
        'administrativeArea2',
        'locality',
        'subLocality1',
        'subLocality2',
        'special',
      ]),
    ).annotate({
      description:
        'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
    }),
  ),
  numberElected: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of candidates that will be elected to office in this contest.',
    }),
  ),
  numberVotingFor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of candidates that a voter may vote for in this contest.',
    }),
  ),
  office: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the office for this contest.' }),
  ),
  primaryParties: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'If this is a partisan election, the name of the party/parties it is for.',
    }),
  ),
  referendumBallotResponses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
    }),
  ),
  referendumBrief: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumConStatement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumEffectOfAbstain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumPassageThreshold: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
    }),
  ),
  referendumProStatement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumSubtitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  referendumUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'headOfState',
        'headOfGovernment',
        'deputyHeadOfGovernment',
        'governmentOfficer',
        'executiveCouncil',
        'legislatorUpperBody',
        'legislatorLowerBody',
        'highestCourtJudge',
        'judge',
        'schoolBoard',
        'specialPurposeOfficer',
        'otherRole',
      ]),
    ).annotate({ description: 'The roles which this office fulfills.' }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({
      description:
        'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
    }),
  ),
  special: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
    }),
  ),
}).annotate({ description: "Information about a contest that appears on a voter's ballot." })

export type Contest = Schema.Schema.Type<typeof ContestSchema>

export const DivisionSearchResultSchema = Schema.Struct({
  aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the division.' })),
  ocdId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique Open Civic Data identifier for this division',
    }),
  ),
}).annotate({
  description: 'Represents a political geographic division that matches the requested query.',
})

export type DivisionSearchResult = Schema.Schema.Type<typeof DivisionSearchResultSchema>

export const DivisionSearchResponseSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('civicinfo#divisionSearchResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
  }),
  results: Schema.optionalKey(Schema.Array(DivisionSearchResultSchema)),
}).annotate({ description: 'The result of a division search query.' })

export type DivisionSearchResponse = Schema.Schema.Type<typeof DivisionSearchResponseSchema>

export const ElectionSchema = Schema.Struct({
  electionDay: Schema.optionalKey(
    Schema.String.annotate({ description: 'Day of the election in YYYY-MM-DD format.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of this election.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A displayable name for the election.' }),
  ),
  ocdDivisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
    }),
  ),
  shapeLookupBehavior: Schema.optionalKey(
    Schema.Literals(['shapeLookupDefault', 'shapeLookupDisabled', 'shapeLookupEnabled']),
  ),
}).annotate({ description: 'Information about the election that was queried.' })

export type Election = Schema.Schema.Type<typeof ElectionSchema>

export const ElectionsQueryResponseSchema = Schema.Struct({
  elections: Schema.optionalKey(
    Schema.Array(ElectionSchema).annotate({ description: 'A list of available elections' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('civicinfo#electionsQueryResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
  }),
}).annotate({ description: 'The list of elections available for this version of the API.' })

export type ElectionsQueryResponse = Schema.Schema.Type<typeof ElectionsQueryResponseSchema>

export const MessageSetSchema = Schema.Struct({}).annotate({
  description: "This is proto2's version of MessageSet.",
})

export type MessageSet = Schema.Schema.Type<typeof MessageSetSchema>

export const FeatureIdProtoSchema = Schema.Struct({
  cellId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
    }),
  ),
  fprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
    }),
  ),
  temporaryData: Schema.optionalKey(
    MessageSetSchema.annotate({
      description:
        'A place for clients to attach arbitrary data to a feature ID. Never set in MapFacts.',
    }),
  ),
}).annotate({
  description:
    'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
})

export type FeatureIdProto = Schema.Schema.Type<typeof FeatureIdProtoSchema>

export const GeocodingSummarySchema = Schema.Struct({
  addressUnderstood: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
    }),
  ),
  featureId: Schema.optionalKey(
    FeatureIdProtoSchema.annotate({
      description: 'The ID of the FeatureProto returned by the geocoder',
    }),
  ),
  featureType: Schema.optionalKey(
    Schema.Literals([
      'typeAny',
      'typeTransportation',
      'typeRoute',
      'typeDeprecatedHighwayDoNotUse',
      'typeHighway',
      'typeHighway1',
      'typeHighway2',
      'typeHighway3',
      'typeHighway4',
      'typeHighway5',
      'typeHighway6',
      'typeHighway7',
      'typeHighway8',
      'typeHighway9',
      'typeBicycleRoute',
      'typeTrail',
      'typeSegment',
      'typeRoad',
      'typeRailway',
      'typeStandardTrack',
      'typeJrTrack',
      'typeNarrowTrack',
      'typeMonorailTrack',
      'typeSubwayTrack',
      'typeLightRailTrack',
      'typeBroadTrack',
      'typeHighSpeedRail',
      'typeTrolleyTrack',
      'typeFerry',
      'typeFerryBoat',
      'typeFerryTrain',
      'typeVirtualSegment',
      'typeIntersection',
      'typeTransit',
      'typeTransitStation',
      'typeBusStation',
      'typeTramwayStation',
      'typeTrainStation',
      'typeSubwayStation',
      'typeFerryTerminal',
      'typeAirport',
      'typeAirportCivil',
      'typeAirportMilitary',
      'typeAirportMixed',
      'typeHeliport',
      'typeSeaplaneBase',
      'typeAirstrip',
      'typeCableCarStation',
      'typeGondolaLiftStation',
      'typeFunicularStation',
      'typeSpecialStation',
      'typeHorseCarriageStation',
      'typeMonorailStation',
      'typeSeaport',
      'typeTransitStop',
      'typeTransitTrip',
      'typeTransitDeparture',
      'typeTransitLeg',
      'typeTransitLine',
      'typeTransitAgencyDeprecatedValue',
      'typeTransitTransfer',
      'typeSegmentPath',
      'typeRoadSign',
      'typeIntersectionGroup',
      'typePathway',
      'typeRestrictionGroup',
      'typeTollCluster',
      'typePolitical',
      'typeCountry',
      'typeAdministrativeArea',
      'typeAdministrativeArea1',
      'typeUsState',
      'typeGbCountry',
      'typeJpTodoufuken',
      'typeAdministrativeArea2',
      'typeGbFormerPostalCounty',
      'typeGbTraditionalCounty',
      'typeAdministrativeArea3',
      'typeAdministrativeArea4',
      'typeAdministrativeArea5',
      'typeAdministrativeArea6',
      'typeAdministrativeArea7',
      'typeAdministrativeArea8',
      'typeAdministrativeArea9',
      'typeColloquialArea',
      'typeReservation',
      'typeLocality',
      'typeGbPostTown',
      'typeJpGun',
      'typeJpShikuchouson',
      'typeJpSubShikuchouson',
      'typeColloquialCity',
      'typeSublocality',
      'typeUsBorough',
      'typeGbDependentLocality',
      'typeJpOoaza',
      'typeJpKoaza',
      'typeJpGaiku',
      'typeGbDoubleDependentLocality',
      'typeJpChiban',
      'typeJpEdaban',
      'typeSublocality1',
      'typeSublocality2',
      'typeSublocality3',
      'typeSublocality4',
      'typeSublocality5',
      'typeNeighborhood',
      'typeConstituency',
      'typeDesignatedMarketArea',
      'typeSchoolDistrict',
      'typeLandParcel',
      'typeDisputedArea',
      'typePoliceJurisdiction',
      'typeStatisticalArea',
      'typeConstituencyFuture',
      'typePark',
      'typeGolfCourse',
      'typeLocalPark',
      'typeNationalPark',
      'typeUsNationalPark',
      'typeUsNationalMonument',
      'typeNationalForest',
      'typeProvincialPark',
      'typeProvincialForest',
      'typeCampgrounds',
      'typeHikingArea',
      'typeBusiness',
      'typeGovernment',
      'typeBorderCrossing',
      'typeCityHall',
      'typeCourthouse',
      'typeEmbassy',
      'typeLibrary',
      'typeSchool',
      'typeUniversity',
      'typeEmergency',
      'typeHospital',
      'typePharmacy',
      'typePolice',
      'typeFire',
      'typeDoctor',
      'typeDentist',
      'typeVeterinarian',
      'typeTravelService',
      'typeLodging',
      'typeRestaurant',
      'typeGasStation',
      'typeParking',
      'typePostOffice',
      'typeRestArea',
      'typeCashMachine',
      'typeCarRental',
      'typeCarRepair',
      'typeShopping',
      'typeGrocery',
      'typeTouristDestination',
      'typeEcoTouristDestination',
      'typeBirdWatching',
      'typeFishing',
      'typeHunting',
      'typeNatureReserve',
      'typeTemple',
      'typeChurch',
      'typeGurudwara',
      'typeHinduTemple',
      'typeMosque',
      'typeSynagogue',
      'typeStadium',
      'typeBar',
      'typeMovieRental',
      'typeCoffee',
      'typeGolf',
      'typeBank',
      'typeDoodle',
      'typeGrounds',
      'typeAirportGrounds',
      'typeBuildingGrounds',
      'typeCemetery',
      'typeHospitalGrounds',
      'typeIndustrial',
      'typeMilitary',
      'typeShoppingCenter',
      'typeSportsComplex',
      'typeUniversityGrounds',
      'typeDeprecatedTarmac',
      'typeEnclosedTrafficArea',
      'typeParkingLot',
      'typeParkingGarage',
      'typeOffRoadArea',
      'typeBorder',
      'typeBuilding',
      'typeGeocodedAddress',
      'typeNaturalFeature',
      'typeTerrain',
      'typeSand',
      'typeBeach',
      'typeDune',
      'typeRocky',
      'typeIce',
      'typeGlacier',
      'typeBuiltUpArea',
      'typeVegetation',
      'typeShrubbery',
      'typeWoods',
      'typeAgricultural',
      'typeGrassland',
      'typeTundra',
      'typeDesert',
      'typeSaltFlat',
      'typeWater',
      'typeOcean',
      'typeBay',
      'typeBight',
      'typeLagoon',
      'typeSea',
      'typeStrait',
      'typeInlet',
      'typeFjord',
      'typeLake',
      'typeSeasonalLake',
      'typeReservoir',
      'typePond',
      'typeRiver',
      'typeRapids',
      'typeDistributary',
      'typeConfluence',
      'typeWaterfall',
      'typeSpring',
      'typeGeyser',
      'typeHotSpring',
      'typeSeasonalRiver',
      'typeWadi',
      'typeEstuary',
      'typeWetland',
      'typeWaterNavigation',
      'typeFord',
      'typeCanal',
      'typeHarbor',
      'typeChannel',
      'typeReef',
      'typeReefFlat',
      'typeReefGrowth',
      'typeReefExtent',
      'typeReefRockSubmerged',
      'typeIrrigation',
      'typeDam',
      'typeDrinkingWater',
      'typeCurrent',
      'typeWateringHole',
      'typeTectonic',
      'typeWateringHoleDeprecated',
      'typeVolcano',
      'typeLavaField',
      'typeFissure',
      'typeFault',
      'typeLandMass',
      'typeContinent',
      'typeIsland',
      'typeAtoll',
      'typeOceanRockExposed',
      'typeCay',
      'typePeninsula',
      'typeIsthmus',
      'typeElevated',
      'typePeak',
      'typeNunatak',
      'typeSpur',
      'typePass',
      'typePlateau',
      'typeRidge',
      'typeRavine',
      'typeCrater',
      'typeKarst',
      'typeCliff',
      'typeVista',
      'typeDigitalElevationModel',
      'typeUpland',
      'typeTerrace',
      'typeSlope',
      'typeContourLine',
      'typePan',
      'typeUnstableHillside',
      'typeMountainRange',
      'typeUndersea',
      'typeSubmarineSeamount',
      'typeSubmarineRidge',
      'typeSubmarineGap',
      'typeSubmarinePlateau',
      'typeSubmarineDeep',
      'typeSubmarineValley',
      'typeSubmarineBasin',
      'typeSubmarineSlope',
      'typeSubmarineCliff',
      'typeSubmarinePlain',
      'typeSubmarineFractureZone',
      'typeCave',
      'typeRock',
      'typeArchipelago',
      'typePostal',
      'typePostalCode',
      'typePostalCodePrefix',
      'typePremise',
      'typeSubPremise',
      'typeSuite',
      'typePostTown',
      'typePostalRound',
      'typeMetaFeature',
      'typeDataSource',
      'typeLocale',
      'typeTimezone',
      'typeBusinessChain',
      'typePhoneNumberPrefix',
      'typePhoneNumberAreaCode',
      'typeBusinessCorridor',
      'typeAddressTemplate',
      'typeTransitAgency',
      'typeFutureGeometry',
      'typeEvent',
      'typeEarthquake',
      'typeHurricane',
      'typeWeatherCondition',
      'typeTransient',
      'typeEntrance',
      'typeCartographic',
      'typeHighTension',
      'typeSkiTrail',
      'typeSkiLift',
      'typeSkiBoundary',
      'typeWatershedBoundary',
      'typeTarmac',
      'typeWall',
      'typePicnicArea',
      'typePlayGround',
      'typeTrailHead',
      'typeGolfTeeingGround',
      'typeGolfPuttingGreen',
      'typeGolfRough',
      'typeGolfSandBunker',
      'typeGolfFairway',
      'typeGolfHole',
      'typeDeprecatedGolfShop',
      'typeCampingSite',
      'typeDesignatedBarbecuePit',
      'typeDesignatedCookingArea',
      'typeCampfirePit',
      'typeWaterFountain',
      'typeLitterReceptacle',
      'typeLockerArea',
      'typeAnimalEnclosure',
      'typeCartographicLine',
      'typeEstablishment',
      'typeEstablishmentGrounds',
      'typeEstablishmentBuilding',
      'typeEstablishmentPoi',
      'typeEstablishmentService',
      'typeCelestial',
      'typeRoadMonitor',
      'typePublicSpacesAndMonuments',
      'typeStatue',
      'typeTownSquare',
      'typeLevel',
      'typeCompound',
      'typeCompoundGrounds',
      'typeCompoundBuilding',
      'typeCompoundSection',
      'typeTerminalPoint',
      'typeRegulatedArea',
      'typeLogicalBorder',
      'typeDoNotUseReservedToCatchGeneratedFiles',
      'typeUnknown',
    ]).annotate({ description: 'The feature type for the FeatureProto returned by the geocoder' }),
  ),
  positionPrecisionMeters: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Precision of the center point (lat/long) of the geocoded FeatureProto',
    }),
  ),
  queryString: Schema.optionalKey(
    Schema.String.annotate({ description: 'The query sent to the geocoder' }),
  ),
}).annotate({ description: 'Detailed summary of the result from geocoding an address' })

export type GeocodingSummary = Schema.Schema.Type<typeof GeocodingSummarySchema>

export const GeographicDivisionSchema = Schema.Struct({
  alsoKnownAs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the division.' })),
  officeIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isUint32())).annotate({
      description:
        'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
    }),
  ),
}).annotate({ description: 'Describes a political geography.' })

export type GeographicDivision = Schema.Schema.Type<typeof GeographicDivisionSchema>

export const OfficeSchema = Schema.Struct({
  divisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OCD ID of the division with which this office is associated.',
    }),
  ),
  levels: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'international',
        'country',
        'administrativeArea1',
        'regional',
        'administrativeArea2',
        'locality',
        'subLocality1',
        'subLocality2',
        'special',
      ]),
    ).annotate({
      description:
        'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the office.' }),
  ),
  officialIndices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isUint32())).annotate({
      description:
        'List of indices in the officials array of people who presently hold this office.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'headOfState',
        'headOfGovernment',
        'deputyHeadOfGovernment',
        'governmentOfficer',
        'executiveCouncil',
        'legislatorUpperBody',
        'legislatorLowerBody',
        'highestCourtJudge',
        'judge',
        'schoolBoard',
        'specialPurposeOfficer',
        'otherRole',
      ]),
    ).annotate({
      description:
        'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({
      description:
        'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
    }),
  ),
}).annotate({ description: 'Information about an Office held by one or more Officials.' })

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const OfficialSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(SimpleAddressTypeSchema).annotate({
      description: 'Addresses at which to contact the official.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Array(ChannelSchema).annotate({
      description: 'A list of known (social) media channels for this official.',
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The direct email addresses for the official.',
    }),
  ),
  geocodingSummaries: Schema.optionalKey(
    Schema.Array(GeocodingSummarySchema).annotate({
      description: "Detailed summary about the official's address's geocoding",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The official's name." })),
  party: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the party the official belongs to.' }),
  ),
  phones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The official's public contact phone numbers.",
    }),
  ),
  photoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL for a photo of the official.' }),
  ),
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "The official's public website URLs." }),
  ),
}).annotate({ description: 'Information about a person holding an elected office.' })

export type Official = Schema.Schema.Type<typeof OfficialSchema>

export const PollingLocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    SimpleAddressTypeSchema.annotate({ description: 'The address of the location.' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the early vote site or drop off location. This field is not populated for polling locations.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes about this location (e.g. accessibility ramp or entrance to use).',
    }),
  ),
  pollingHours: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of when this location is open.' }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({
      description:
        'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
    }),
  ),
  voterServices: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
    }),
  ),
}).annotate({
  description:
    'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
})

export type PollingLocation = Schema.Schema.Type<typeof PollingLocationSchema>

export const PrecinctSchema = Schema.Struct({
  administrationRegionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
    }),
  ),
  contestId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'ID(s) of the Contest message(s) for this precinct.',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Dataset ID. What datasets our Precincts come from.',
    }),
  ),
  earlyVoteSiteId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'ID(s) of the PollingLocation message(s) for this precinct.',
    }),
  ),
  electoralDistrictId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'ID(s) of the ElectoralDistrict message(s) for this precinct.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for this precinct.' }),
  ),
  mailOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies if the precinct runs mail-only elections.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the precinct.' }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of the precinct.' }),
  ),
  ocdId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Encouraged. The OCD ID of the precinct' }),
  ),
  pollingLocationId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'ID(s) of the PollingLocation message(s) for this precinct.',
    }),
  ),
  spatialBoundaryId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
    }),
  ),
  splitName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
    }),
  ),
  ward: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the ward the precinct is contained within.' }),
  ),
})

export type Precinct = Schema.Schema.Type<typeof PrecinctSchema>

export const RepresentativeInfoDataSchema = Schema.Struct({
  divisions: Schema.optionalKey(
    Schema.Record(Schema.String, GeographicDivisionSchema).annotate({
      description:
        'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
    }),
  ),
  offices: Schema.optionalKey(
    Schema.Array(OfficeSchema).annotate({
      description:
        'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
  officials: Schema.optionalKey(
    Schema.Array(OfficialSchema).annotate({
      description:
        'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
})

export type RepresentativeInfoData = Schema.Schema.Type<typeof RepresentativeInfoDataSchema>

export const RepresentativeInfoResponseSchema = Schema.Struct({
  divisions: Schema.optionalKey(
    Schema.Record(Schema.String, GeographicDivisionSchema).annotate({
      description:
        'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('civicinfo#representativeInfoResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
  }),
  normalizedInput: Schema.optionalKey(
    SimpleAddressTypeSchema.annotate({
      description: 'The normalized version of the requested address',
    }),
  ),
  offices: Schema.optionalKey(
    Schema.Array(OfficeSchema).annotate({
      description:
        'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
  officials: Schema.optionalKey(
    Schema.Array(OfficialSchema).annotate({
      description:
        'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
}).annotate({ description: 'The result of a representative info lookup query.' })

export type RepresentativeInfoResponse = Schema.Schema.Type<typeof RepresentativeInfoResponseSchema>

export const VoterInfoResponseSchema = Schema.Struct({
  contests: Schema.optionalKey(
    Schema.Array(ContestSchema).annotate({
      description: "Contests that will appear on the voter's ballot.",
    }),
  ),
  dropOffLocations: Schema.optionalKey(
    Schema.Array(PollingLocationSchema).annotate({
      description:
        'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
    }),
  ),
  earlyVoteSites: Schema.optionalKey(
    Schema.Array(PollingLocationSchema).annotate({
      description: 'Locations where the voter is eligible to vote early, prior to election day.',
    }),
  ),
  election: Schema.optionalKey(
    ElectionSchema.annotate({ description: 'The election that was queried.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('civicinfo#voterInfoResponse')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
  }),
  mailOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
    }),
  ),
  normalizedInput: Schema.optionalKey(
    SimpleAddressTypeSchema.annotate({
      description: 'The normalized version of the requested address',
    }),
  ),
  otherElections: Schema.optionalKey(
    Schema.Array(ElectionSchema).annotate({
      description:
        'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
    }),
  ),
  pollingLocations: Schema.optionalKey(
    Schema.Array(PollingLocationSchema).annotate({
      description: 'Locations where the voter is eligible to vote on election day.',
    }),
  ),
  precinctId: Schema.optionalKey(Schema.String),
  precincts: Schema.optionalKey(
    Schema.Array(PrecinctSchema).annotate({
      description:
        'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Array(AdministrationRegionSchema).annotate({
      description:
        'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
    }),
  ),
}).annotate({ description: 'The result of a voter info lookup query.' })

export type VoterInfoResponse = Schema.Schema.Type<typeof VoterInfoResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getCivicinfoV2DivisionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DivisionSearchResponseSchema),
})

export const getCivicinfoV2ElectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ElectionsQueryResponseSchema),
})

export const getCivicinfoV2RepresentativesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      address: Schema.optionalKey(Schema.String),
      includeOffices: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      levels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'international',
                'country',
                'administrativeArea1',
                'regional',
                'administrativeArea2',
                'locality',
                'subLocality1',
                'subLocality2',
                'special',
              ]),
            ),
          ),
        ),
      ),
      roles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'headOfState',
                'headOfGovernment',
                'deputyHeadOfGovernment',
                'governmentOfficer',
                'executiveCouncil',
                'legislatorUpperBody',
                'legislatorLowerBody',
                'highestCourtJudge',
                'judge',
                'schoolBoard',
                'specialPurposeOfficer',
                'otherRole',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepresentativeInfoResponseSchema),
})

export const getCivicinfoV2RepresentativesOcdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ocdId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      levels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'international',
                'country',
                'administrativeArea1',
                'regional',
                'administrativeArea2',
                'locality',
                'subLocality1',
                'subLocality2',
                'special',
              ]),
            ),
          ),
        ),
      ),
      recursive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      roles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'headOfState',
                'headOfGovernment',
                'deputyHeadOfGovernment',
                'governmentOfficer',
                'executiveCouncil',
                'legislatorUpperBody',
                'legislatorLowerBody',
                'highestCourtJudge',
                'judge',
                'schoolBoard',
                'specialPurposeOfficer',
                'otherRole',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepresentativeInfoDataSchema),
})

export const getCivicinfoV2VoterinfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      address: Schema.String,
      electionId: Schema.optionalKey(Schema.String),
      officialOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      returnAllAvailableData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoterInfoResponseSchema),
})
