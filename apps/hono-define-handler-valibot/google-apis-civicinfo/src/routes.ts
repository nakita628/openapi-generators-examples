import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SimpleAddressTypeSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(v.string(), v.description('The city or town for the address.')),
      line1: v.pipe(v.string(), v.description('The street name and number of this address.')),
      line2: v.pipe(v.string(), v.description('The second line the address, if needed.')),
      line3: v.pipe(v.string(), v.description('The third line of the address, if needed.')),
      locationName: v.pipe(v.string(), v.description('The name of the location.')),
      state: v.pipe(
        v.string(),
        v.description('The US two letter state abbreviation of the address.'),
      ),
      zip: v.pipe(v.string(), v.description('The US Postal Zip Code of the address.')),
    }),
  ),
  v.description('A simple representation of an address.'),
)

export type SimpleAddressType = v.InferOutput<typeof SimpleAddressTypeSchema>

export const ElectionOfficialSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description('The email address of the election official.'),
      ),
      faxNumber: v.pipe(v.string(), v.description('The fax number of the election official.')),
      name: v.pipe(v.string(), v.description('The full name of the election official.')),
      officePhoneNumber: v.pipe(
        v.string(),
        v.description('The office phone number of the election official.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the election official.')),
    }),
  ),
  v.description('Information about individual election officials.'),
)

export type ElectionOfficial = v.InferOutput<typeof ElectionOfficialSchema>

export const AdministrativeBodySchema = v.pipe(
  v.partial(
    v.object({
      absenteeVotingInfoUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body for information on absentee voting.',
        ),
      ),
      ballotInfoUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body to give contest information to the voter.',
        ),
      ),
      correspondenceAddress: v.pipe(
        SimpleAddressTypeSchema,
        v.description('The mailing address of this administrative body.'),
      ),
      electionInfoUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body for looking up general election information.',
        ),
      ),
      electionNoticeText: v.pipe(
        v.string(),
        v.description(
          'A last minute or emergency notification text provided by this administrative body.',
        ),
      ),
      electionNoticeUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
        ),
      ),
      electionOfficials: v.pipe(
        v.array(ElectionOfficialSchema),
        v.description('The election officials for this election administrative body.'),
      ),
      electionRegistrationConfirmationUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body for confirming that the voter is registered to vote.',
        ),
      ),
      electionRegistrationUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body for looking up how to register to vote.',
        ),
      ),
      electionRulesUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by this administrative body describing election rules to the voter.',
        ),
      ),
      hoursOfOperation: v.pipe(
        v.string(),
        v.description('A description of the hours of operation for this administrative body.'),
      ),
      name: v.pipe(v.string(), v.description('The name of this election administrative body.')),
      physicalAddress: v.pipe(
        SimpleAddressTypeSchema,
        v.description('The physical address of this administrative body.'),
      ),
      voter_services: v.pipe(
        v.array(v.string()),
        v.description('A description of the services this administrative body may provide.'),
      ),
      votingLocationFinderUrl: v.pipe(
        v.string(),
        v.description('A URL provided by this administrative body for looking up where to vote.'),
      ),
    }),
  ),
  v.description(
    'Information about an election administrative body (e.g. County Board of Elections).',
  ),
)

export type AdministrativeBody = v.InferOutput<typeof AdministrativeBodySchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the data source.')),
      official: v.pipe(
        v.boolean(),
        v.description('Whether this data comes from an official government source.'),
      ),
    }),
  ),
  v.description('Contains information about the data source for the element containing it.'),
)

export type Source = v.InferOutput<typeof SourceSchema>

type AdministrationRegionType = {
  electionAdministrationBody?: v.InferOutput<typeof AdministrativeBodySchema> | undefined
  local_jurisdiction?: AdministrationRegionType | undefined
  name?: string | undefined
  sources?: v.InferOutput<typeof SourceSchema>[] | undefined
}

export const AdministrationRegionSchema: v.GenericSchema<AdministrationRegionType> = v.pipe(
  v.partial(
    v.object({
      electionAdministrationBody: v.pipe(
        AdministrativeBodySchema,
        v.description('The election administration body for this area.'),
      ),
      local_jurisdiction: v.pipe(
        v.lazy(() => AdministrationRegionSchema),
        v.description(
          'The city or county that provides election information for this voter. This object can have the same elements as state.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the jurisdiction.')),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description(
          'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
        ),
      ),
    }),
  ),
  v.description('Describes information about a regional election administrative area.'),
)

export type AdministrationRegion = v.InferOutput<typeof AdministrationRegionSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description("The unique public identifier for the candidate's channel."),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
        ),
      ),
    }),
  ),
  v.description('A social media or web channel for a candidate.'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CandidateSchema = v.pipe(
  v.partial(
    v.object({
      candidateUrl: v.pipe(
        v.string(),
        v.description("The URL for the candidate's campaign web site."),
      ),
      channels: v.pipe(
        v.array(ChannelSchema),
        v.description('A list of known (social) media channels for this candidate.'),
      ),
      email: v.pipe(v.string(), v.description("The email address for the candidate's campaign.")),
      name: v.pipe(
        v.string(),
        v.description(
          'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
        ),
      ),
      orderOnBallot: v.pipe(
        v.string(),
        v.description('The order the candidate appears on the ballot for this contest.'),
      ),
      party: v.pipe(
        v.string(),
        v.description('The full name of the party the candidate is a member of.'),
      ),
      phone: v.pipe(
        v.string(),
        v.description("The voice phone number for the candidate's campaign office."),
      ),
      photoUrl: v.pipe(v.string(), v.description('A URL for a photo of the candidate.')),
    }),
  ),
  v.description('Information about a candidate running for elected office.'),
)

export type Candidate = v.InferOutput<typeof CandidateSchema>

export const ElectoralDistrictSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the district.')),
      scope: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
        ),
      ),
    }),
  ),
  v.description('Describes the geographic scope of a contest.'),
)

export type ElectoralDistrict = v.InferOutput<typeof ElectoralDistrictSchema>

export const ContestSchema = v.pipe(
  v.partial(
    v.object({
      ballotPlacement: v.pipe(
        v.string(),
        v.description("A number specifying the position of this contest on the voter's ballot."),
      ),
      ballotTitle: v.pipe(
        v.string(),
        v.description('The official title on the ballot for this contest, only where available.'),
      ),
      candidates: v.pipe(
        v.array(CandidateSchema),
        v.description('The candidate choices for this contest.'),
      ),
      district: v.pipe(
        ElectoralDistrictSchema,
        v.description('Information about the electoral district that this contest is in.'),
      ),
      electorateSpecifications: v.pipe(
        v.string(),
        v.description(
          'A description of any additional eligibility requirements for voting in this contest.',
        ),
      ),
      level: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        ),
      ),
      numberElected: v.pipe(
        v.string(),
        v.description('The number of candidates that will be elected to office in this contest.'),
      ),
      numberVotingFor: v.pipe(
        v.string(),
        v.description('The number of candidates that a voter may vote for in this contest.'),
      ),
      office: v.pipe(v.string(), v.description('The name of the office for this contest.')),
      primaryParties: v.pipe(
        v.array(v.string()),
        v.description('If this is a partisan election, the name of the party/parties it is for.'),
      ),
      referendumBallotResponses: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
        ),
      ),
      referendumBrief: v.pipe(
        v.string(),
        v.description(
          "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumConStatement: v.pipe(
        v.string(),
        v.description(
          "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumEffectOfAbstain: v.pipe(
        v.string(),
        v.description(
          "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumPassageThreshold: v.pipe(
        v.string(),
        v.description(
          'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
        ),
      ),
      referendumProStatement: v.pipe(
        v.string(),
        v.description(
          "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumSubtitle: v.pipe(
        v.string(),
        v.description(
          "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumText: v.pipe(
        v.string(),
        v.description(
          "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumTitle: v.pipe(
        v.string(),
        v.description(
          "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      referendumUrl: v.pipe(
        v.string(),
        v.description(
          "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
        ),
      ),
      roles: v.pipe(
        v.array(
          v.picklist([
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
        v.description('The roles which this office fulfills.'),
      ),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description(
          'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
        ),
      ),
      special: v.pipe(
        v.string(),
        v.description(
          '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
        ),
      ),
    }),
  ),
  v.description("Information about a contest that appears on a voter's ballot."),
)

export type Contest = v.InferOutput<typeof ContestSchema>

export const DivisionSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.pipe(
        v.array(v.string()),
        v.description(
          'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the division.')),
      ocdId: v.pipe(
        v.string(),
        v.description('The unique Open Civic Data identifier for this division'),
      ),
    }),
  ),
  v.description('Represents a political geographic division that matches the requested query.'),
)

export type DivisionSearchResult = v.InferOutput<typeof DivisionSearchResultSchema>

export const DivisionSearchResponseSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'civicinfo#divisionSearchResponse'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
      ),
    ),
    results: v.optional(v.array(DivisionSearchResultSchema)),
  }),
  v.description('The result of a division search query.'),
)

export type DivisionSearchResponse = v.InferOutput<typeof DivisionSearchResponseSchema>

export const ElectionSchema = v.pipe(
  v.partial(
    v.object({
      electionDay: v.pipe(v.string(), v.description('Day of the election in YYYY-MM-DD format.')),
      id: v.pipe(v.string(), v.description('The unique ID of this election.')),
      name: v.pipe(v.string(), v.description('A displayable name for the election.')),
      ocdDivisionId: v.pipe(
        v.string(),
        v.description(
          'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
        ),
      ),
      shapeLookupBehavior: v.picklist([
        'shapeLookupDefault',
        'shapeLookupDisabled',
        'shapeLookupEnabled',
      ]),
    }),
  ),
  v.description('Information about the election that was queried.'),
)

export type Election = v.InferOutput<typeof ElectionSchema>

export const ElectionsQueryResponseSchema = v.pipe(
  v.object({
    elections: v.optional(
      v.pipe(v.array(ElectionSchema), v.description('A list of available elections')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'civicinfo#electionsQueryResponse'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
      ),
    ),
  }),
  v.description('The list of elections available for this version of the API.'),
)

export type ElectionsQueryResponse = v.InferOutput<typeof ElectionsQueryResponseSchema>

export const MessageSetSchema = v.pipe(
  v.partial(v.object({})),
  v.description("This is proto2's version of MessageSet."),
)

export type MessageSet = v.InferOutput<typeof MessageSetSchema>

export const FeatureIdProtoSchema = v.pipe(
  v.partial(
    v.object({
      cellId: v.pipe(
        v.string(),
        v.description(
          'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
        ),
      ),
      fprint: v.pipe(
        v.string(),
        v.description(
          'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
        ),
      ),
      temporaryData: v.pipe(
        MessageSetSchema,
        v.description(
          'A place for clients to attach arbitrary data to a feature ID. Never set in MapFacts.',
        ),
      ),
    }),
  ),
  v.description(
    'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
  ),
)

export type FeatureIdProto = v.InferOutput<typeof FeatureIdProtoSchema>

export const GeocodingSummarySchema = v.pipe(
  v.partial(
    v.object({
      addressUnderstood: v.pipe(
        v.boolean(),
        v.description(
          'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
        ),
      ),
      featureId: v.pipe(
        FeatureIdProtoSchema,
        v.description('The ID of the FeatureProto returned by the geocoder'),
      ),
      featureType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The feature type for the FeatureProto returned by the geocoder'),
      ),
      positionPrecisionMeters: v.pipe(
        v.number(),
        v.description('Precision of the center point (lat/long) of the geocoded FeatureProto'),
      ),
      queryString: v.pipe(v.string(), v.description('The query sent to the geocoder')),
    }),
  ),
  v.description('Detailed summary of the result from geocoding an address'),
)

export type GeocodingSummary = v.InferOutput<typeof GeocodingSummarySchema>

export const GeographicDivisionSchema = v.pipe(
  v.partial(
    v.object({
      alsoKnownAs: v.pipe(
        v.array(v.string()),
        v.description(
          "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the division.')),
      officeIndices: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
        v.description(
          'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
        ),
      ),
    }),
  ),
  v.description('Describes a political geography.'),
)

export type GeographicDivision = v.InferOutput<typeof GeographicDivisionSchema>

export const OfficeSchema = v.pipe(
  v.partial(
    v.object({
      divisionId: v.pipe(
        v.string(),
        v.description('The OCD ID of the division with which this office is associated.'),
      ),
      levels: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        ),
      ),
      name: v.pipe(v.string(), v.description('The human-readable name of the office.')),
      officialIndices: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
        v.description(
          'List of indices in the officials array of people who presently hold this office.',
        ),
      ),
      roles: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
        ),
      ),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description(
          'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
        ),
      ),
    }),
  ),
  v.description('Information about an Office held by one or more Officials.'),
)

export type Office = v.InferOutput<typeof OfficeSchema>

export const OfficialSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.array(SimpleAddressTypeSchema),
        v.description('Addresses at which to contact the official.'),
      ),
      channels: v.pipe(
        v.array(ChannelSchema),
        v.description('A list of known (social) media channels for this official.'),
      ),
      emails: v.pipe(
        v.array(v.string()),
        v.description('The direct email addresses for the official.'),
      ),
      geocodingSummaries: v.pipe(
        v.array(GeocodingSummarySchema),
        v.description("Detailed summary about the official's address's geocoding"),
      ),
      name: v.pipe(v.string(), v.description("The official's name.")),
      party: v.pipe(
        v.string(),
        v.description('The full name of the party the official belongs to.'),
      ),
      phones: v.pipe(
        v.array(v.string()),
        v.description("The official's public contact phone numbers."),
      ),
      photoUrl: v.pipe(v.string(), v.description('A URL for a photo of the official.')),
      urls: v.pipe(v.array(v.string()), v.description("The official's public website URLs.")),
    }),
  ),
  v.description('Information about a person holding an elected office.'),
)

export type Official = v.InferOutput<typeof OfficialSchema>

export const PollingLocationSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(SimpleAddressTypeSchema, v.description('The address of the location.')),
      endDate: v.pipe(
        v.string(),
        v.description(
          'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
        ),
      ),
      latitude: v.pipe(
        v.number(),
        v.description(
          'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
        ),
      ),
      longitude: v.pipe(
        v.number(),
        v.description(
          'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the early vote site or drop off location. This field is not populated for polling locations.',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Notes about this location (e.g. accessibility ramp or entrance to use).'),
      ),
      pollingHours: v.pipe(
        v.string(),
        v.description('A description of when this location is open.'),
      ),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description(
          'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
        ),
      ),
      voterServices: v.pipe(
        v.string(),
        v.description(
          'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
        ),
      ),
    }),
  ),
  v.description(
    'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
  ),
)

export type PollingLocation = v.InferOutput<typeof PollingLocationSchema>

export const PrecinctSchema = v.partial(
  v.object({
    administrationRegionId: v.pipe(
      v.string(),
      v.description(
        'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
      ),
    ),
    contestId: v.pipe(
      v.array(v.string()),
      v.description('ID(s) of the Contest message(s) for this precinct.'),
    ),
    datasetId: v.pipe(
      v.string(),
      v.description('Required. Dataset ID. What datasets our Precincts come from.'),
    ),
    earlyVoteSiteId: v.pipe(
      v.array(v.string()),
      v.description('ID(s) of the PollingLocation message(s) for this precinct.'),
    ),
    electoralDistrictId: v.pipe(
      v.array(v.string()),
      v.description('ID(s) of the ElectoralDistrict message(s) for this precinct.'),
    ),
    id: v.pipe(v.string(), v.description('Required. A unique identifier for this precinct.')),
    mailOnly: v.pipe(
      v.boolean(),
      v.description('Specifies if the precinct runs mail-only elections.'),
    ),
    name: v.pipe(v.string(), v.description('Required. The name of the precinct.')),
    number: v.pipe(v.string(), v.description('The number of the precinct.')),
    ocdId: v.pipe(v.array(v.string()), v.description('Encouraged. The OCD ID of the precinct')),
    pollingLocationId: v.pipe(
      v.array(v.string()),
      v.description('ID(s) of the PollingLocation message(s) for this precinct.'),
    ),
    spatialBoundaryId: v.pipe(
      v.array(v.string()),
      v.description(
        'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
      ),
    ),
    splitName: v.pipe(
      v.string(),
      v.description(
        'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
      ),
    ),
    ward: v.pipe(v.string(), v.description('Specifies the ward the precinct is contained within.')),
  }),
)

export type Precinct = v.InferOutput<typeof PrecinctSchema>

export const RepresentativeInfoDataSchema = v.partial(
  v.object({
    divisions: v.pipe(
      v.record(v.string(), GeographicDivisionSchema),
      v.description(
        'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
      ),
    ),
    offices: v.pipe(
      v.array(OfficeSchema),
      v.description(
        'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
      ),
    ),
    officials: v.pipe(
      v.array(OfficialSchema),
      v.description(
        'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
      ),
    ),
  }),
)

export type RepresentativeInfoData = v.InferOutput<typeof RepresentativeInfoDataSchema>

export const RepresentativeInfoResponseSchema = v.pipe(
  v.object({
    divisions: v.optional(
      v.pipe(
        v.record(v.string(), GeographicDivisionSchema),
        v.description(
          'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'civicinfo#representativeInfoResponse'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
      ),
    ),
    normalizedInput: v.optional(
      v.pipe(
        SimpleAddressTypeSchema,
        v.description('The normalized version of the requested address'),
      ),
    ),
    offices: v.optional(
      v.pipe(
        v.array(OfficeSchema),
        v.description(
          'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
        ),
      ),
    ),
    officials: v.optional(
      v.pipe(
        v.array(OfficialSchema),
        v.description(
          'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
        ),
      ),
    ),
  }),
  v.description('The result of a representative info lookup query.'),
)

export type RepresentativeInfoResponse = v.InferOutput<typeof RepresentativeInfoResponseSchema>

export const VoterInfoResponseSchema = v.pipe(
  v.object({
    contests: v.optional(
      v.pipe(
        v.array(ContestSchema),
        v.description("Contests that will appear on the voter's ballot."),
      ),
    ),
    dropOffLocations: v.optional(
      v.pipe(
        v.array(PollingLocationSchema),
        v.description(
          'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
        ),
      ),
    ),
    earlyVoteSites: v.optional(
      v.pipe(
        v.array(PollingLocationSchema),
        v.description(
          'Locations where the voter is eligible to vote early, prior to election day.',
        ),
      ),
    ),
    election: v.optional(v.pipe(ElectionSchema, v.description('The election that was queried.'))),
    kind: v.pipe(
      v.optional(v.string(), 'civicinfo#voterInfoResponse'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
      ),
    ),
    mailOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
        ),
      ),
    ),
    normalizedInput: v.optional(
      v.pipe(
        SimpleAddressTypeSchema,
        v.description('The normalized version of the requested address'),
      ),
    ),
    otherElections: v.optional(
      v.pipe(
        v.array(ElectionSchema),
        v.description(
          'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
        ),
      ),
    ),
    pollingLocations: v.optional(
      v.pipe(
        v.array(PollingLocationSchema),
        v.description('Locations where the voter is eligible to vote on election day.'),
      ),
    ),
    precinctId: v.optional(v.string()),
    precincts: v.optional(
      v.pipe(
        v.array(PrecinctSchema),
        v.description(
          'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.array(AdministrationRegionSchema),
        v.description(
          'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
        ),
      ),
    ),
  }),
  v.description('The result of a voter info lookup query.'),
)

export type VoterInfoResponse = v.InferOutput<typeof VoterInfoResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getCivicinfoV2DivisionsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      query: v.string(),
    }),
  ),
  response: DivisionSearchResponseSchema,
})

export const getCivicinfoV2ElectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ElectionsQueryResponseSchema,
})

export const getCivicinfoV2RepresentativesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      address: v.string(),
      includeOffices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      levels: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      roles: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
  response: RepresentativeInfoResponseSchema,
})

export const getCivicinfoV2RepresentativesOcdIdHandler = defineHandler({
  param: v.object({ ocdId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      levels: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      roles: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
  response: RepresentativeInfoDataSchema,
})

export const getCivicinfoV2VoterinfoHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    address: v.string(),
    electionId: v.optional(v.string()),
    officialOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    returnAllAvailableData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: VoterInfoResponseSchema,
})
