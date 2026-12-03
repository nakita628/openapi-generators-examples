import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SimpleAddressTypeSchema = z
  .object({
    city: z.string().meta({ description: 'The city or town for the address.' }).exactOptional(),
    line1: z
      .string()
      .meta({ description: 'The street name and number of this address.' })
      .exactOptional(),
    line2: z
      .string()
      .meta({ description: 'The second line the address, if needed.' })
      .exactOptional(),
    line3: z
      .string()
      .meta({ description: 'The third line of the address, if needed.' })
      .exactOptional(),
    locationName: z.string().meta({ description: 'The name of the location.' }).exactOptional(),
    state: z
      .string()
      .meta({ description: 'The US two letter state abbreviation of the address.' })
      .exactOptional(),
    zip: z.string().meta({ description: 'The US Postal Zip Code of the address.' }).exactOptional(),
  })
  .meta({ description: 'A simple representation of an address.' })

export type SimpleAddressType = z.infer<typeof SimpleAddressTypeSchema>

export const ElectionOfficialSchema = z
  .object({
    emailAddress: z
      .string()
      .meta({ description: 'The email address of the election official.' })
      .exactOptional(),
    faxNumber: z
      .string()
      .meta({ description: 'The fax number of the election official.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The full name of the election official.' })
      .exactOptional(),
    officePhoneNumber: z
      .string()
      .meta({ description: 'The office phone number of the election official.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the election official.' }).exactOptional(),
  })
  .meta({ description: 'Information about individual election officials.' })

export type ElectionOfficial = z.infer<typeof ElectionOfficialSchema>

export const AdministrativeBodySchema = z
  .object({
    absenteeVotingInfoUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body for information on absentee voting.',
      })
      .exactOptional(),
    ballotInfoUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body to give contest information to the voter.',
      })
      .exactOptional(),
    correspondenceAddress: SimpleAddressTypeSchema.meta({
      description: 'The mailing address of this administrative body.',
    }).exactOptional(),
    electionInfoUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body for looking up general election information.',
      })
      .exactOptional(),
    electionNoticeText: z
      .string()
      .meta({
        description:
          'A last minute or emergency notification text provided by this administrative body.',
      })
      .exactOptional(),
    electionNoticeUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
      })
      .exactOptional(),
    electionOfficials: z
      .array(ElectionOfficialSchema)
      .meta({ description: 'The election officials for this election administrative body.' })
      .exactOptional(),
    electionRegistrationConfirmationUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body for confirming that the voter is registered to vote.',
      })
      .exactOptional(),
    electionRegistrationUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body for looking up how to register to vote.',
      })
      .exactOptional(),
    electionRulesUrl: z
      .string()
      .meta({
        description:
          'A URL provided by this administrative body describing election rules to the voter.',
      })
      .exactOptional(),
    hoursOfOperation: z
      .string()
      .meta({
        description: 'A description of the hours of operation for this administrative body.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this election administrative body.' })
      .exactOptional(),
    physicalAddress: SimpleAddressTypeSchema.meta({
      description: 'The physical address of this administrative body.',
    }).exactOptional(),
    voter_services: z
      .array(z.string())
      .meta({ description: 'A description of the services this administrative body may provide.' })
      .exactOptional(),
    votingLocationFinderUrl: z
      .string()
      .meta({
        description: 'A URL provided by this administrative body for looking up where to vote.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an election administrative body (e.g. County Board of Elections).',
  })

export type AdministrativeBody = z.infer<typeof AdministrativeBodySchema>

export const SourceSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the data source.' }).exactOptional(),
    official: z
      .boolean()
      .meta({ description: 'Whether this data comes from an official government source.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the data source for the element containing it.',
  })

export type Source = z.infer<typeof SourceSchema>

type AdministrationRegionType = {
  electionAdministrationBody?: z.infer<typeof AdministrativeBodySchema>
  local_jurisdiction?: AdministrationRegionType
  name?: string
  sources?: z.infer<typeof SourceSchema>[]
}

export const AdministrationRegionSchema: z.ZodType<AdministrationRegionType> = z
  .object({
    electionAdministrationBody: AdministrativeBodySchema.meta({
      description: 'The election administration body for this area.',
    }).exactOptional(),
    local_jurisdiction: z
      .lazy(() => AdministrationRegionSchema)
      .meta({
        description:
          'The city or county that provides election information for this voter. This object can have the same elements as state.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the jurisdiction.' }).exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({
        description:
          'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes information about a regional election administrative area.' })

export type AdministrationRegion = z.infer<typeof AdministrationRegionSchema>

export const ChannelSchema = z
  .object({
    id: z
      .string()
      .meta({ description: "The unique public identifier for the candidate's channel." })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
      })
      .exactOptional(),
  })
  .meta({ description: 'A social media or web channel for a candidate.' })

export type Channel = z.infer<typeof ChannelSchema>

export const CandidateSchema = z
  .object({
    candidateUrl: z
      .string()
      .meta({ description: "The URL for the candidate's campaign web site." })
      .exactOptional(),
    channels: z
      .array(ChannelSchema)
      .meta({ description: 'A list of known (social) media channels for this candidate.' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The email address for the candidate's campaign." })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
      })
      .exactOptional(),
    orderOnBallot: z
      .string()
      .meta({ description: 'The order the candidate appears on the ballot for this contest.' })
      .exactOptional(),
    party: z
      .string()
      .meta({ description: 'The full name of the party the candidate is a member of.' })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: "The voice phone number for the candidate's campaign office." })
      .exactOptional(),
    photoUrl: z
      .string()
      .meta({ description: 'A URL for a photo of the candidate.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a candidate running for elected office.' })

export type Candidate = z.infer<typeof CandidateSchema>

export const ElectoralDistrictSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the district.' }).exactOptional(),
    scope: z
      .enum([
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
      ])
      .meta({
        description:
          "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the geographic scope of a contest.' })

export type ElectoralDistrict = z.infer<typeof ElectoralDistrictSchema>

export const ContestSchema = z
  .object({
    ballotPlacement: z
      .string()
      .meta({
        description: "A number specifying the position of this contest on the voter's ballot.",
      })
      .exactOptional(),
    ballotTitle: z
      .string()
      .meta({
        description: 'The official title on the ballot for this contest, only where available.',
      })
      .exactOptional(),
    candidates: z
      .array(CandidateSchema)
      .meta({ description: 'The candidate choices for this contest.' })
      .exactOptional(),
    district: ElectoralDistrictSchema.meta({
      description: 'Information about the electoral district that this contest is in.',
    }).exactOptional(),
    electorateSpecifications: z
      .string()
      .meta({
        description:
          'A description of any additional eligibility requirements for voting in this contest.',
      })
      .exactOptional(),
    level: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
      })
      .exactOptional(),
    numberElected: z
      .string()
      .meta({
        description: 'The number of candidates that will be elected to office in this contest.',
      })
      .exactOptional(),
    numberVotingFor: z
      .string()
      .meta({ description: 'The number of candidates that a voter may vote for in this contest.' })
      .exactOptional(),
    office: z
      .string()
      .meta({ description: 'The name of the office for this contest.' })
      .exactOptional(),
    primaryParties: z
      .array(z.string())
      .meta({
        description: 'If this is a partisan election, the name of the party/parties it is for.',
      })
      .exactOptional(),
    referendumBallotResponses: z
      .array(z.string())
      .meta({
        description:
          'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
      })
      .exactOptional(),
    referendumBrief: z
      .string()
      .meta({
        description:
          "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumConStatement: z
      .string()
      .meta({
        description:
          "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumEffectOfAbstain: z
      .string()
      .meta({
        description:
          "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumPassageThreshold: z
      .string()
      .meta({
        description:
          'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
      })
      .exactOptional(),
    referendumProStatement: z
      .string()
      .meta({
        description:
          "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumSubtitle: z
      .string()
      .meta({
        description:
          "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumText: z
      .string()
      .meta({
        description:
          "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumTitle: z
      .string()
      .meta({
        description:
          "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    referendumUrl: z
      .string()
      .meta({
        description:
          "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
      })
      .exactOptional(),
    roles: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The roles which this office fulfills.' })
      .exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({
        description:
          'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
      })
      .exactOptional(),
    special: z
      .string()
      .meta({
        description:
          '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
      })
      .exactOptional(),
  })
  .meta({ description: "Information about a contest that appears on a voter's ballot." })

export type Contest = z.infer<typeof ContestSchema>

export const DivisionSearchResultSchema = z
  .object({
    aliases: z
      .array(z.string())
      .meta({
        description:
          'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the division.' }).exactOptional(),
    ocdId: z
      .string()
      .meta({ description: 'The unique Open Civic Data identifier for this division' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a political geographic division that matches the requested query.',
  })

export type DivisionSearchResult = z.infer<typeof DivisionSearchResultSchema>

export const DivisionSearchResponseSchema = z
  .object({
    kind: z
      .string()
      .default('civicinfo#divisionSearchResponse')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
      })
      .exactOptional(),
    results: z.array(DivisionSearchResultSchema).exactOptional(),
  })
  .meta({ description: 'The result of a division search query.' })

export type DivisionSearchResponse = z.infer<typeof DivisionSearchResponseSchema>

export const ElectionSchema = z
  .object({
    electionDay: z
      .string()
      .meta({ description: 'Day of the election in YYYY-MM-DD format.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of this election.' }).exactOptional(),
    name: z.string().meta({ description: 'A displayable name for the election.' }).exactOptional(),
    ocdDivisionId: z
      .string()
      .meta({
        description:
          'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
      })
      .exactOptional(),
    shapeLookupBehavior: z
      .enum(['shapeLookupDefault', 'shapeLookupDisabled', 'shapeLookupEnabled'])
      .exactOptional(),
  })
  .meta({ description: 'Information about the election that was queried.' })

export type Election = z.infer<typeof ElectionSchema>

export const ElectionsQueryResponseSchema = z
  .object({
    elections: z
      .array(ElectionSchema)
      .meta({ description: 'A list of available elections' })
      .exactOptional(),
    kind: z
      .string()
      .default('civicinfo#electionsQueryResponse')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
      })
      .exactOptional(),
  })
  .meta({ description: 'The list of elections available for this version of the API.' })

export type ElectionsQueryResponse = z.infer<typeof ElectionsQueryResponseSchema>

export const MessageSetSchema = z
  .object({})
  .meta({ description: "This is proto2's version of MessageSet." })

export type MessageSet = z.infer<typeof MessageSetSchema>

export const FeatureIdProtoSchema = z
  .object({
    cellId: z
      .string()
      .meta({
        description:
          'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
      })
      .exactOptional(),
    fprint: z
      .string()
      .meta({
        description:
          'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
      })
      .exactOptional(),
    temporaryData: MessageSetSchema.meta({
      description:
        'A place for clients to attach arbitrary data to a feature ID. Never set in MapFacts.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
  })

export type FeatureIdProto = z.infer<typeof FeatureIdProtoSchema>

export const GeocodingSummarySchema = z
  .object({
    addressUnderstood: z
      .boolean()
      .meta({
        description:
          'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
      })
      .exactOptional(),
    featureId: FeatureIdProtoSchema.meta({
      description: 'The ID of the FeatureProto returned by the geocoder',
    }).exactOptional(),
    featureType: z
      .enum([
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
      ])
      .meta({ description: 'The feature type for the FeatureProto returned by the geocoder' })
      .exactOptional(),
    positionPrecisionMeters: z
      .number()
      .meta({
        description: 'Precision of the center point (lat/long) of the geocoded FeatureProto',
      })
      .exactOptional(),
    queryString: z.string().meta({ description: 'The query sent to the geocoder' }).exactOptional(),
  })
  .meta({ description: 'Detailed summary of the result from geocoding an address' })

export type GeocodingSummary = z.infer<typeof GeocodingSummarySchema>

export const GeographicDivisionSchema = z
  .object({
    alsoKnownAs: z
      .array(z.string())
      .meta({
        description:
          "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the division.' }).exactOptional(),
    officeIndices: z
      .array(z.uint32())
      .meta({
        description:
          'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a political geography.' })

export type GeographicDivision = z.infer<typeof GeographicDivisionSchema>

export const OfficeSchema = z
  .object({
    divisionId: z
      .string()
      .meta({ description: 'The OCD ID of the division with which this office is associated.' })
      .exactOptional(),
    levels: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The human-readable name of the office.' })
      .exactOptional(),
    officialIndices: z
      .array(z.uint32())
      .meta({
        description:
          'List of indices in the officials array of people who presently hold this office.',
      })
      .exactOptional(),
    roles: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
      })
      .exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({
        description:
          'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an Office held by one or more Officials.' })

export type Office = z.infer<typeof OfficeSchema>

export const OfficialSchema = z
  .object({
    address: z
      .array(SimpleAddressTypeSchema)
      .meta({ description: 'Addresses at which to contact the official.' })
      .exactOptional(),
    channels: z
      .array(ChannelSchema)
      .meta({ description: 'A list of known (social) media channels for this official.' })
      .exactOptional(),
    emails: z
      .array(z.string())
      .meta({ description: 'The direct email addresses for the official.' })
      .exactOptional(),
    geocodingSummaries: z
      .array(GeocodingSummarySchema)
      .meta({ description: "Detailed summary about the official's address's geocoding" })
      .exactOptional(),
    name: z.string().meta({ description: "The official's name." }).exactOptional(),
    party: z
      .string()
      .meta({ description: 'The full name of the party the official belongs to.' })
      .exactOptional(),
    phones: z
      .array(z.string())
      .meta({ description: "The official's public contact phone numbers." })
      .exactOptional(),
    photoUrl: z
      .string()
      .meta({ description: 'A URL for a photo of the official.' })
      .exactOptional(),
    urls: z
      .array(z.string())
      .meta({ description: "The official's public website URLs." })
      .exactOptional(),
  })
  .meta({ description: 'Information about a person holding an elected office.' })

export type Official = z.infer<typeof OfficialSchema>

export const PollingLocationSchema = z
  .object({
    address: SimpleAddressTypeSchema.meta({
      description: 'The address of the location.',
    }).exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description:
          'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
      })
      .exactOptional(),
    longitude: z
      .number()
      .meta({
        description:
          'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the early vote site or drop off location. This field is not populated for polling locations.',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Notes about this location (e.g. accessibility ramp or entrance to use).',
      })
      .exactOptional(),
    pollingHours: z
      .string()
      .meta({ description: 'A description of when this location is open.' })
      .exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({
        description:
          'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      })
      .exactOptional(),
    voterServices: z
      .string()
      .meta({
        description:
          'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
  })

export type PollingLocation = z.infer<typeof PollingLocationSchema>

export const PrecinctSchema = z.object({
  administrationRegionId: z
    .string()
    .meta({
      description:
        'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
    })
    .exactOptional(),
  contestId: z
    .array(z.string())
    .meta({ description: 'ID(s) of the Contest message(s) for this precinct.' })
    .exactOptional(),
  datasetId: z
    .string()
    .meta({ description: 'Required. Dataset ID. What datasets our Precincts come from.' })
    .exactOptional(),
  earlyVoteSiteId: z
    .array(z.string())
    .meta({ description: 'ID(s) of the PollingLocation message(s) for this precinct.' })
    .exactOptional(),
  electoralDistrictId: z
    .array(z.string())
    .meta({ description: 'ID(s) of the ElectoralDistrict message(s) for this precinct.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Required. A unique identifier for this precinct.' })
    .exactOptional(),
  mailOnly: z
    .boolean()
    .meta({ description: 'Specifies if the precinct runs mail-only elections.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Required. The name of the precinct.' }).exactOptional(),
  number: z.string().meta({ description: 'The number of the precinct.' }).exactOptional(),
  ocdId: z
    .array(z.string())
    .meta({ description: 'Encouraged. The OCD ID of the precinct' })
    .exactOptional(),
  pollingLocationId: z
    .array(z.string())
    .meta({ description: 'ID(s) of the PollingLocation message(s) for this precinct.' })
    .exactOptional(),
  spatialBoundaryId: z
    .array(z.string())
    .meta({
      description:
        'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
    })
    .exactOptional(),
  splitName: z
    .string()
    .meta({
      description:
        'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
    })
    .exactOptional(),
  ward: z
    .string()
    .meta({ description: 'Specifies the ward the precinct is contained within.' })
    .exactOptional(),
})

export type Precinct = z.infer<typeof PrecinctSchema>

export const RepresentativeInfoDataSchema = z.object({
  divisions: z
    .record(z.string(), GeographicDivisionSchema)
    .meta({
      description:
        'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
    })
    .exactOptional(),
  offices: z
    .array(OfficeSchema)
    .meta({
      description:
        'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    })
    .exactOptional(),
  officials: z
    .array(OfficialSchema)
    .meta({
      description:
        'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    })
    .exactOptional(),
})

export type RepresentativeInfoData = z.infer<typeof RepresentativeInfoDataSchema>

export const RepresentativeInfoResponseSchema = z
  .object({
    divisions: z
      .record(z.string(), GeographicDivisionSchema)
      .meta({
        description:
          'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('civicinfo#representativeInfoResponse')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
      })
      .exactOptional(),
    normalizedInput: SimpleAddressTypeSchema.meta({
      description: 'The normalized version of the requested address',
    }).exactOptional(),
    offices: z
      .array(OfficeSchema)
      .meta({
        description:
          'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
      })
      .exactOptional(),
    officials: z
      .array(OfficialSchema)
      .meta({
        description:
          'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a representative info lookup query.' })

export type RepresentativeInfoResponse = z.infer<typeof RepresentativeInfoResponseSchema>

export const VoterInfoResponseSchema = z
  .object({
    contests: z
      .array(ContestSchema)
      .meta({ description: "Contests that will appear on the voter's ballot." })
      .exactOptional(),
    dropOffLocations: z
      .array(PollingLocationSchema)
      .meta({
        description:
          'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
      })
      .exactOptional(),
    earlyVoteSites: z
      .array(PollingLocationSchema)
      .meta({
        description: 'Locations where the voter is eligible to vote early, prior to election day.',
      })
      .exactOptional(),
    election: ElectionSchema.meta({
      description: 'The election that was queried.',
    }).exactOptional(),
    kind: z
      .string()
      .default('civicinfo#voterInfoResponse')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
      })
      .exactOptional(),
    mailOnly: z
      .boolean()
      .meta({
        description:
          'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
      })
      .exactOptional(),
    normalizedInput: SimpleAddressTypeSchema.meta({
      description: 'The normalized version of the requested address',
    }).exactOptional(),
    otherElections: z
      .array(ElectionSchema)
      .meta({
        description:
          'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
      })
      .exactOptional(),
    pollingLocations: z
      .array(PollingLocationSchema)
      .meta({ description: 'Locations where the voter is eligible to vote on election day.' })
      .exactOptional(),
    precinctId: z.string().exactOptional(),
    precincts: z
      .array(PrecinctSchema)
      .meta({
        description:
          'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
      })
      .exactOptional(),
    state: z
      .array(AdministrationRegionSchema)
      .meta({
        description:
          'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a voter info lookup query.' })

export type VoterInfoResponse = z.infer<typeof VoterInfoResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getCivicinfoV2DivisionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: DivisionSearchResponseSchema,
})

export const getCivicinfoV2ElectionsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ElectionsQueryResponseSchema,
})

export const getCivicinfoV2RepresentativesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    address: z.string().exactOptional(),
    includeOffices: z.stringbool().exactOptional(),
    levels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: RepresentativeInfoResponseSchema,
})

export const getCivicinfoV2RepresentativesOcdIdHandler = defineHandler({
  param: z.object({ ocdId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    levels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    recursive: z.stringbool().exactOptional(),
    roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: RepresentativeInfoDataSchema,
})

export const getCivicinfoV2VoterinfoHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    address: z.string(),
    electionId: z.string().exactOptional(),
    officialOnly: z.stringbool().exactOptional(),
    returnAllAvailableData: z.stringbool().exactOptional(),
  }),
  response: VoterInfoResponseSchema,
})
