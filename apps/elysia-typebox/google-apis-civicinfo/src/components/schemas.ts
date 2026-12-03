import { t } from 'elysia'

export const SimpleAddressTypeSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The city or town for the address.' })),
    line1: t.Optional(t.String({ description: 'The street name and number of this address.' })),
    line2: t.Optional(t.String({ description: 'The second line the address, if needed.' })),
    line3: t.Optional(t.String({ description: 'The third line of the address, if needed.' })),
    locationName: t.Optional(t.String({ description: 'The name of the location.' })),
    state: t.Optional(
      t.String({ description: 'The US two letter state abbreviation of the address.' }),
    ),
    zip: t.Optional(t.String({ description: 'The US Postal Zip Code of the address.' })),
  },
  { description: 'A simple representation of an address.' },
)

export const ElectionOfficialSchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({ description: 'The email address of the election official.' }),
    ),
    faxNumber: t.Optional(t.String({ description: 'The fax number of the election official.' })),
    name: t.Optional(t.String({ description: 'The full name of the election official.' })),
    officePhoneNumber: t.Optional(
      t.String({ description: 'The office phone number of the election official.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the election official.' })),
  },
  { description: 'Information about individual election officials.' },
)

export const AdministrativeBodySchema = t.Object(
  {
    absenteeVotingInfoUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body for information on absentee voting.',
      }),
    ),
    ballotInfoUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body to give contest information to the voter.',
      }),
    ),
    correspondenceAddress: t.Optional(SimpleAddressTypeSchema),
    electionInfoUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body for looking up general election information.',
      }),
    ),
    electionNoticeText: t.Optional(
      t.String({
        description:
          'A last minute or emergency notification text provided by this administrative body.',
      }),
    ),
    electionNoticeUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
      }),
    ),
    electionOfficials: t.Optional(
      t.Array(ElectionOfficialSchema, {
        description: 'The election officials for this election administrative body.',
      }),
    ),
    electionRegistrationConfirmationUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body for confirming that the voter is registered to vote.',
      }),
    ),
    electionRegistrationUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body for looking up how to register to vote.',
      }),
    ),
    electionRulesUrl: t.Optional(
      t.String({
        description:
          'A URL provided by this administrative body describing election rules to the voter.',
      }),
    ),
    hoursOfOperation: t.Optional(
      t.String({
        description: 'A description of the hours of operation for this administrative body.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of this election administrative body.' })),
    physicalAddress: t.Optional(SimpleAddressTypeSchema),
    voter_services: t.Optional(
      t.Array(t.String(), {
        description: 'A description of the services this administrative body may provide.',
      }),
    ),
    votingLocationFinderUrl: t.Optional(
      t.String({
        description: 'A URL provided by this administrative body for looking up where to vote.',
      }),
    ),
  },
  {
    description:
      'Information about an election administrative body (e.g. County Board of Elections).',
  },
)

export const SourceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the data source.' })),
    official: t.Optional(
      t.Boolean({ description: 'Whether this data comes from an official government source.' }),
    ),
  },
  { description: 'Contains information about the data source for the element containing it.' },
)

export const AdministrationRegionSchema = t.Recursive((Self) =>
  t.Object(
    {
      electionAdministrationBody: t.Optional(AdministrativeBodySchema),
      local_jurisdiction: t.Optional(Self),
      name: t.Optional(t.String({ description: 'The name of the jurisdiction.' })),
      sources: t.Optional(
        t.Array(SourceSchema, {
          description:
            'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
        }),
      ),
    },
    { description: 'Describes information about a regional election administrative area.' },
  ),
)

export const ChannelSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: "The unique public identifier for the candidate's channel." }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
      }),
    ),
  },
  { description: 'A social media or web channel for a candidate.' },
)

export const CandidateSchema = t.Object(
  {
    candidateUrl: t.Optional(
      t.String({ description: "The URL for the candidate's campaign web site." }),
    ),
    channels: t.Optional(
      t.Array(ChannelSchema, {
        description: 'A list of known (social) media channels for this candidate.',
      }),
    ),
    email: t.Optional(t.String({ description: "The email address for the candidate's campaign." })),
    name: t.Optional(
      t.String({
        description:
          'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
      }),
    ),
    orderOnBallot: t.Optional(
      t.String({ description: 'The order the candidate appears on the ballot for this contest.' }),
    ),
    party: t.Optional(
      t.String({ description: 'The full name of the party the candidate is a member of.' }),
    ),
    phone: t.Optional(
      t.String({ description: "The voice phone number for the candidate's campaign office." }),
    ),
    photoUrl: t.Optional(t.String({ description: 'A URL for a photo of the candidate.' })),
  },
  { description: 'Information about a candidate running for elected office.' },
)

export const ElectoralDistrictSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the district.' })),
    scope: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Describes the geographic scope of a contest.' },
)

export const ContestSchema = t.Object(
  {
    ballotPlacement: t.Optional(
      t.String({
        description: "A number specifying the position of this contest on the voter's ballot.",
      }),
    ),
    ballotTitle: t.Optional(
      t.String({
        description: 'The official title on the ballot for this contest, only where available.',
      }),
    ),
    candidates: t.Optional(
      t.Array(CandidateSchema, { description: 'The candidate choices for this contest.' }),
    ),
    district: t.Optional(ElectoralDistrictSchema),
    electorateSpecifications: t.Optional(
      t.String({
        description:
          'A description of any additional eligibility requirements for voting in this contest.',
      }),
    ),
    level: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'international',
            'country',
            'administrativeArea1',
            'regional',
            'administrativeArea2',
            'locality',
            'subLocality1',
            'subLocality2',
            'special',
          ],
          { default: undefined },
        ),
        {
          description:
            'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        },
      ),
    ),
    numberElected: t.Optional(
      t.String({
        description: 'The number of candidates that will be elected to office in this contest.',
      }),
    ),
    numberVotingFor: t.Optional(
      t.String({
        description: 'The number of candidates that a voter may vote for in this contest.',
      }),
    ),
    office: t.Optional(t.String({ description: 'The name of the office for this contest.' })),
    primaryParties: t.Optional(
      t.Array(t.String(), {
        description: 'If this is a partisan election, the name of the party/parties it is for.',
      }),
    ),
    referendumBallotResponses: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
      }),
    ),
    referendumBrief: t.Optional(
      t.String({
        description:
          "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumConStatement: t.Optional(
      t.String({
        description:
          "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumEffectOfAbstain: t.Optional(
      t.String({
        description:
          "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumPassageThreshold: t.Optional(
      t.String({
        description:
          'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
      }),
    ),
    referendumProStatement: t.Optional(
      t.String({
        description:
          "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumSubtitle: t.Optional(
      t.String({
        description:
          "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumText: t.Optional(
      t.String({
        description:
          "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumTitle: t.Optional(
      t.String({
        description:
          "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumUrl: t.Optional(
      t.String({
        description:
          "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    roles: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'The roles which this office fulfills.' },
      ),
    ),
    sources: t.Optional(
      t.Array(SourceSchema, {
        description:
          'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
      }),
    ),
    special: t.Optional(
      t.String({
        description:
          '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
      }),
    ),
  },
  { description: "Information about a contest that appears on a voter's ballot." },
)

export const DivisionSearchResultSchema = t.Object(
  {
    aliases: t.Optional(
      t.Array(t.String(), {
        description:
          'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the division.' })),
    ocdId: t.Optional(
      t.String({ description: 'The unique Open Civic Data identifier for this division' }),
    ),
  },
  { description: 'Represents a political geographic division that matches the requested query.' },
)

export const DivisionSearchResponseSchema = t.Object(
  {
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
        default: 'civicinfo#divisionSearchResponse',
      }),
    ),
    results: t.Optional(t.Array(DivisionSearchResultSchema)),
  },
  { description: 'The result of a division search query.' },
)

export const ElectionSchema = t.Object(
  {
    electionDay: t.Optional(t.String({ description: 'Day of the election in YYYY-MM-DD format.' })),
    id: t.Optional(t.String({ description: 'The unique ID of this election.' })),
    name: t.Optional(t.String({ description: 'A displayable name for the election.' })),
    ocdDivisionId: t.Optional(
      t.String({
        description:
          'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
      }),
    ),
    shapeLookupBehavior: t.Optional(
      t.UnionEnum(['shapeLookupDefault', 'shapeLookupDisabled', 'shapeLookupEnabled'], {
        default: undefined,
      }),
    ),
  },
  { description: 'Information about the election that was queried.' },
)

export const ElectionsQueryResponseSchema = t.Object(
  {
    elections: t.Optional(
      t.Array(ElectionSchema, { description: 'A list of available elections' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
        default: 'civicinfo#electionsQueryResponse',
      }),
    ),
  },
  { description: 'The list of elections available for this version of the API.' },
)

export const MessageSetSchema = t.Object(
  {},
  { description: "This is proto2's version of MessageSet." },
)

export const FeatureIdProtoSchema = t.Object(
  {
    cellId: t.Optional(
      t.String({
        description:
          'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
      }),
    ),
    fprint: t.Optional(
      t.String({
        description:
          'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
      }),
    ),
    temporaryData: t.Optional(MessageSetSchema),
  },
  {
    description:
      'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
  },
)

export const GeocodingSummarySchema = t.Object(
  {
    addressUnderstood: t.Optional(
      t.Boolean({
        description:
          'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
      }),
    ),
    featureId: t.Optional(FeatureIdProtoSchema),
    featureType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The feature type for the FeatureProto returned by the geocoder',
          default: undefined,
        },
      ),
    ),
    positionPrecisionMeters: t.Optional(
      t.Number({
        format: 'double',
        description: 'Precision of the center point (lat/long) of the geocoded FeatureProto',
      }),
    ),
    queryString: t.Optional(t.String({ description: 'The query sent to the geocoder' })),
  },
  { description: 'Detailed summary of the result from geocoding an address' },
)

export const GeographicDivisionSchema = t.Object(
  {
    alsoKnownAs: t.Optional(
      t.Array(t.String(), {
        description:
          "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the division.' })),
    officeIndices: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
      }),
    ),
  },
  { description: 'Describes a political geography.' },
)

export const OfficeSchema = t.Object(
  {
    divisionId: t.Optional(
      t.String({ description: 'The OCD ID of the division with which this office is associated.' }),
    ),
    levels: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'international',
            'country',
            'administrativeArea1',
            'regional',
            'administrativeArea2',
            'locality',
            'subLocality1',
            'subLocality2',
            'special',
          ],
          { default: undefined },
        ),
        {
          description:
            'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        },
      ),
    ),
    name: t.Optional(t.String({ description: 'The human-readable name of the office.' })),
    officialIndices: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'List of indices in the officials array of people who presently hold this office.',
      }),
    ),
    roles: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
        },
      ),
    ),
    sources: t.Optional(
      t.Array(SourceSchema, {
        description:
          'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
      }),
    ),
  },
  { description: 'Information about an Office held by one or more Officials.' },
)

export const OfficialSchema = t.Object(
  {
    address: t.Optional(
      t.Array(SimpleAddressTypeSchema, {
        description: 'Addresses at which to contact the official.',
      }),
    ),
    channels: t.Optional(
      t.Array(ChannelSchema, {
        description: 'A list of known (social) media channels for this official.',
      }),
    ),
    emails: t.Optional(
      t.Array(t.String(), { description: 'The direct email addresses for the official.' }),
    ),
    geocodingSummaries: t.Optional(
      t.Array(GeocodingSummarySchema, {
        description: "Detailed summary about the official's address's geocoding",
      }),
    ),
    name: t.Optional(t.String({ description: "The official's name." })),
    party: t.Optional(
      t.String({ description: 'The full name of the party the official belongs to.' }),
    ),
    phones: t.Optional(
      t.Array(t.String(), { description: "The official's public contact phone numbers." }),
    ),
    photoUrl: t.Optional(t.String({ description: 'A URL for a photo of the official.' })),
    urls: t.Optional(t.Array(t.String(), { description: "The official's public website URLs." })),
  },
  { description: 'Information about a person holding an elected office.' },
)

export const PollingLocationSchema = t.Object(
  {
    address: t.Optional(SimpleAddressTypeSchema),
    endDate: t.Optional(
      t.String({
        description:
          'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      }),
    ),
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the early vote site or drop off location. This field is not populated for polling locations.',
      }),
    ),
    notes: t.Optional(
      t.String({
        description: 'Notes about this location (e.g. accessibility ramp or entrance to use).',
      }),
    ),
    pollingHours: t.Optional(
      t.String({ description: 'A description of when this location is open.' }),
    ),
    sources: t.Optional(
      t.Array(SourceSchema, {
        description:
          'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
      }),
    ),
    startDate: t.Optional(
      t.String({
        description:
          'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      }),
    ),
    voterServices: t.Optional(
      t.String({
        description:
          'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
      }),
    ),
  },
  {
    description:
      'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
  },
)

export const PrecinctSchema = t.Object({
  administrationRegionId: t.Optional(
    t.String({
      description:
        'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
    }),
  ),
  contestId: t.Optional(
    t.Array(t.String(), { description: 'ID(s) of the Contest message(s) for this precinct.' }),
  ),
  datasetId: t.Optional(
    t.String({ description: 'Required. Dataset ID. What datasets our Precincts come from.' }),
  ),
  earlyVoteSiteId: t.Optional(
    t.Array(t.String(), {
      description: 'ID(s) of the PollingLocation message(s) for this precinct.',
    }),
  ),
  electoralDistrictId: t.Optional(
    t.Array(t.String(), {
      description: 'ID(s) of the ElectoralDistrict message(s) for this precinct.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Required. A unique identifier for this precinct.' })),
  mailOnly: t.Optional(
    t.Boolean({ description: 'Specifies if the precinct runs mail-only elections.' }),
  ),
  name: t.Optional(t.String({ description: 'Required. The name of the precinct.' })),
  number: t.Optional(t.String({ description: 'The number of the precinct.' })),
  ocdId: t.Optional(t.Array(t.String(), { description: 'Encouraged. The OCD ID of the precinct' })),
  pollingLocationId: t.Optional(
    t.Array(t.String(), {
      description: 'ID(s) of the PollingLocation message(s) for this precinct.',
    }),
  ),
  spatialBoundaryId: t.Optional(
    t.Array(t.String(), {
      description:
        'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
    }),
  ),
  splitName: t.Optional(
    t.String({
      description:
        'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
    }),
  ),
  ward: t.Optional(
    t.String({ description: 'Specifies the ward the precinct is contained within.' }),
  ),
})

export const RepresentativeInfoDataSchema = t.Object({
  divisions: t.Optional(
    t.Record(t.String(), GeographicDivisionSchema, {
      description:
        'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
    }),
  ),
  offices: t.Optional(
    t.Array(OfficeSchema, {
      description:
        'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
  officials: t.Optional(
    t.Array(OfficialSchema, {
      description:
        'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    }),
  ),
})

export const RepresentativeInfoResponseSchema = t.Object(
  {
    divisions: t.Optional(
      t.Record(t.String(), GeographicDivisionSchema, {
        description:
          'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
        default: 'civicinfo#representativeInfoResponse',
      }),
    ),
    normalizedInput: t.Optional(SimpleAddressTypeSchema),
    offices: t.Optional(
      t.Array(OfficeSchema, {
        description:
          'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
    officials: t.Optional(
      t.Array(OfficialSchema, {
        description:
          'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
  },
  { description: 'The result of a representative info lookup query.' },
)

export const VoterInfoResponseSchema = t.Object(
  {
    contests: t.Optional(
      t.Array(ContestSchema, { description: "Contests that will appear on the voter's ballot." }),
    ),
    dropOffLocations: t.Optional(
      t.Array(PollingLocationSchema, {
        description:
          'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
      }),
    ),
    earlyVoteSites: t.Optional(
      t.Array(PollingLocationSchema, {
        description: 'Locations where the voter is eligible to vote early, prior to election day.',
      }),
    ),
    election: t.Optional(ElectionSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
        default: 'civicinfo#voterInfoResponse',
      }),
    ),
    mailOnly: t.Optional(
      t.Boolean({
        description:
          'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
      }),
    ),
    normalizedInput: t.Optional(SimpleAddressTypeSchema),
    otherElections: t.Optional(
      t.Array(ElectionSchema, {
        description:
          'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
      }),
    ),
    pollingLocations: t.Optional(
      t.Array(PollingLocationSchema, {
        description: 'Locations where the voter is eligible to vote on election day.',
      }),
    ),
    precinctId: t.Optional(t.String()),
    precincts: t.Optional(
      t.Array(PrecinctSchema, {
        description:
          'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
      }),
    ),
    state: t.Optional(
      t.Array(AdministrationRegionSchema, {
        description:
          'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
      }),
    ),
  },
  { description: 'The result of a voter info lookup query.' },
)
