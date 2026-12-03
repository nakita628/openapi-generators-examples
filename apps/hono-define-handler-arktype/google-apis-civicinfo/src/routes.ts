import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const SimpleAddressTypeSchema = type({
  'city?': type('string').describe('The city or town for the address.'),
  'line1?': type('string').describe('The street name and number of this address.'),
  'line2?': type('string').describe('The second line the address, if needed.'),
  'line3?': type('string').describe('The third line of the address, if needed.'),
  'locationName?': type('string').describe('The name of the location.'),
  'state?': type('string').describe('The US two letter state abbreviation of the address.'),
  'zip?': type('string').describe('The US Postal Zip Code of the address.'),
}).describe('A simple representation of an address.')

export type SimpleAddressType = typeof SimpleAddressTypeSchema.infer

export const ElectionOfficialSchema = type({
  'emailAddress?': type('string').describe('The email address of the election official.'),
  'faxNumber?': type('string').describe('The fax number of the election official.'),
  'name?': type('string').describe('The full name of the election official.'),
  'officePhoneNumber?': type('string').describe(
    'The office phone number of the election official.',
  ),
  'title?': type('string').describe('The title of the election official.'),
}).describe('Information about individual election officials.')

export type ElectionOfficial = typeof ElectionOfficialSchema.infer

export const AdministrativeBodySchema = type({
  'absenteeVotingInfoUrl?': type('string').describe(
    'A URL provided by this administrative body for information on absentee voting.',
  ),
  'ballotInfoUrl?': type('string').describe(
    'A URL provided by this administrative body to give contest information to the voter.',
  ),
  'correspondenceAddress?': SimpleAddressTypeSchema.describe(
    'The mailing address of this administrative body.',
  ),
  'electionInfoUrl?': type('string').describe(
    'A URL provided by this administrative body for looking up general election information.',
  ),
  'electionNoticeText?': type('string').describe(
    'A last minute or emergency notification text provided by this administrative body.',
  ),
  'electionNoticeUrl?': type('string').describe(
    'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
  ),
  'electionOfficials?': type(ElectionOfficialSchema)
    .array()
    .describe('The election officials for this election administrative body.'),
  'electionRegistrationConfirmationUrl?': type('string').describe(
    'A URL provided by this administrative body for confirming that the voter is registered to vote.',
  ),
  'electionRegistrationUrl?': type('string').describe(
    'A URL provided by this administrative body for looking up how to register to vote.',
  ),
  'electionRulesUrl?': type('string').describe(
    'A URL provided by this administrative body describing election rules to the voter.',
  ),
  'hoursOfOperation?': type('string').describe(
    'A description of the hours of operation for this administrative body.',
  ),
  'name?': type('string').describe('The name of this election administrative body.'),
  'physicalAddress?': SimpleAddressTypeSchema.describe(
    'The physical address of this administrative body.',
  ),
  'voter_services?': type('string[]').describe(
    'A description of the services this administrative body may provide.',
  ),
  'votingLocationFinderUrl?': type('string').describe(
    'A URL provided by this administrative body for looking up where to vote.',
  ),
}).describe('Information about an election administrative body (e.g. County Board of Elections).')

export type AdministrativeBody = typeof AdministrativeBodySchema.infer

export const SourceSchema = type({
  'name?': type('string').describe('The name of the data source.'),
  'official?': type('boolean').describe(
    'Whether this data comes from an official government source.',
  ),
}).describe('Contains information about the data source for the element containing it.')

export type Source = typeof SourceSchema.infer

export const AdministrationRegionSchema = scope({
  AdministrativeBodySchema: AdministrativeBodySchema,
  SourceSchema: SourceSchema,
  AdministrationRegionSchema: [
    {
      'electionAdministrationBody?': [
        'AdministrativeBodySchema',
        '@',
        'The election administration body for this area.',
      ],
      'local_jurisdiction?': [
        'AdministrationRegionSchema',
        '@',
        'The city or county that provides election information for this voter. This object can have the same elements as state.',
      ],
      'name?': ['string', '@', 'The name of the jurisdiction.'],
      'sources?': [
        'SourceSchema[]',
        '@',
        'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
      ],
    },
    '@',
    'Describes information about a regional election administrative area.',
  ],
}).export().AdministrationRegionSchema

export type AdministrationRegion = typeof AdministrationRegionSchema.infer

export const ChannelSchema = type({
  'id?': type('string').describe("The unique public identifier for the candidate's channel."),
  'type?': type('string').describe(
    'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
  ),
}).describe('A social media or web channel for a candidate.')

export type Channel = typeof ChannelSchema.infer

export const CandidateSchema = type({
  'candidateUrl?': type('string').describe("The URL for the candidate's campaign web site."),
  'channels?': type(ChannelSchema)
    .array()
    .describe('A list of known (social) media channels for this candidate.'),
  'email?': type('string').describe("The email address for the candidate's campaign."),
  'name?': type('string').describe(
    'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
  ),
  'orderOnBallot?': type('string').describe(
    'The order the candidate appears on the ballot for this contest.',
  ),
  'party?': type('string').describe('The full name of the party the candidate is a member of.'),
  'phone?': type('string').describe("The voice phone number for the candidate's campaign office."),
  'photoUrl?': type('string').describe('A URL for a photo of the candidate.'),
}).describe('Information about a candidate running for elected office.')

export type Candidate = typeof CandidateSchema.infer

export const ElectoralDistrictSchema = type({
  'id?': type('string').describe(
    'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
  ),
  'name?': type('string').describe('The name of the district.'),
  'scope?': type(
    "'statewide' | 'congressional' | 'stateUpper' | 'stateLower' | 'countywide' | 'judicial' | 'schoolBoard' | 'citywide' | 'special' | 'countyCouncil' | 'township' | 'ward' | 'cityCouncil' | 'national'",
  ).describe(
    "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
  ),
}).describe('Describes the geographic scope of a contest.')

export type ElectoralDistrict = typeof ElectoralDistrictSchema.infer

export const ContestSchema = type({
  'ballotPlacement?': type('string').describe(
    "A number specifying the position of this contest on the voter's ballot.",
  ),
  'ballotTitle?': type('string').describe(
    'The official title on the ballot for this contest, only where available.',
  ),
  'candidates?': type(CandidateSchema).array().describe('The candidate choices for this contest.'),
  'district?': ElectoralDistrictSchema.describe(
    'Information about the electoral district that this contest is in.',
  ),
  'electorateSpecifications?': type('string').describe(
    'A description of any additional eligibility requirements for voting in this contest.',
  ),
  'level?': type(
    "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
  )
    .array()
    .describe(
      'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
    ),
  'numberElected?': type('string').describe(
    'The number of candidates that will be elected to office in this contest.',
  ),
  'numberVotingFor?': type('string').describe(
    'The number of candidates that a voter may vote for in this contest.',
  ),
  'office?': type('string').describe('The name of the office for this contest.'),
  'primaryParties?': type('string[]').describe(
    'If this is a partisan election, the name of the party/parties it is for.',
  ),
  'referendumBallotResponses?': type('string[]').describe(
    'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
  ),
  'referendumBrief?': type('string').describe(
    "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumConStatement?': type('string').describe(
    "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumEffectOfAbstain?': type('string').describe(
    "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumPassageThreshold?': type('string').describe(
    'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
  ),
  'referendumProStatement?': type('string').describe(
    "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumSubtitle?': type('string').describe(
    "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumText?': type('string').describe(
    "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumTitle?': type('string').describe(
    "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
  ),
  'referendumUrl?': type('string').describe(
    "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
  ),
  'roles?': type(
    "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
  )
    .array()
    .describe('The roles which this office fulfills.'),
  'sources?': type(SourceSchema)
    .array()
    .describe(
      'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
    ),
  'special?': type('string').describe(
    '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
  ),
  'type?': type('string').describe(
    "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
  ),
}).describe("Information about a contest that appears on a voter's ballot.")

export type Contest = typeof ContestSchema.infer

export const DivisionSearchResultSchema = type({
  'aliases?': type('string[]').describe(
    'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
  ),
  'name?': type('string').describe('The name of the division.'),
  'ocdId?': type('string').describe('The unique Open Civic Data identifier for this division'),
}).describe('Represents a political geographic division that matches the requested query.')

export type DivisionSearchResult = typeof DivisionSearchResultSchema.infer

export const DivisionSearchResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
  ),
  'results?': type(DivisionSearchResultSchema).array(),
}).describe('The result of a division search query.')

export type DivisionSearchResponse = typeof DivisionSearchResponseSchema.infer

export const ElectionSchema = type({
  'electionDay?': type('string').describe('Day of the election in YYYY-MM-DD format.'),
  'id?': type('string').describe('The unique ID of this election.'),
  'name?': type('string').describe('A displayable name for the election.'),
  'ocdDivisionId?': type('string').describe(
    'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
  ),
  'shapeLookupBehavior?': "'shapeLookupDefault' | 'shapeLookupDisabled' | 'shapeLookupEnabled'",
}).describe('Information about the election that was queried.')

export type Election = typeof ElectionSchema.infer

export const ElectionsQueryResponseSchema = type({
  'elections?': type(ElectionSchema).array().describe('A list of available elections'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
  ),
}).describe('The list of elections available for this version of the API.')

export type ElectionsQueryResponse = typeof ElectionsQueryResponseSchema.infer

export const MessageSetSchema = type({}).describe("This is proto2's version of MessageSet.")

export type MessageSet = typeof MessageSetSchema.infer

export const FeatureIdProtoSchema = type({
  'cellId?': type('string').describe(
    'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
  ),
  'fprint?': type('string').describe(
    'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
  ),
  'temporaryData?': MessageSetSchema.describe(
    'A place for clients to attach arbitrary data to a feature ID. Never set in MapFacts.',
  ),
}).describe(
  'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
)

export type FeatureIdProto = typeof FeatureIdProtoSchema.infer

export const GeocodingSummarySchema = type({
  'addressUnderstood?': type('boolean').describe(
    'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
  ),
  'featureId?': FeatureIdProtoSchema.describe(
    'The ID of the FeatureProto returned by the geocoder',
  ),
  'featureType?': type
    .enumerated(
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
    )
    .describe('The feature type for the FeatureProto returned by the geocoder'),
  'positionPrecisionMeters?': type('number').describe(
    'Precision of the center point (lat/long) of the geocoded FeatureProto',
  ),
  'queryString?': type('string').describe('The query sent to the geocoder'),
}).describe('Detailed summary of the result from geocoding an address')

export type GeocodingSummary = typeof GeocodingSummarySchema.infer

export const GeographicDivisionSchema = type({
  'alsoKnownAs?': type('string[]').describe(
    "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
  ),
  'name?': type('string').describe('The name of the division.'),
  'officeIndices?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe(
      'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
    ),
}).describe('Describes a political geography.')

export type GeographicDivision = typeof GeographicDivisionSchema.infer

export const OfficeSchema = type({
  'divisionId?': type('string').describe(
    'The OCD ID of the division with which this office is associated.',
  ),
  'levels?': type(
    "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
  )
    .array()
    .describe(
      'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
    ),
  'name?': type('string').describe('The human-readable name of the office.'),
  'officialIndices?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe('List of indices in the officials array of people who presently hold this office.'),
  'roles?': type(
    "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
  )
    .array()
    .describe(
      'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
    ),
  'sources?': type(SourceSchema)
    .array()
    .describe(
      'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
    ),
}).describe('Information about an Office held by one or more Officials.')

export type Office = typeof OfficeSchema.infer

export const OfficialSchema = type({
  'address?': type(SimpleAddressTypeSchema)
    .array()
    .describe('Addresses at which to contact the official.'),
  'channels?': type(ChannelSchema)
    .array()
    .describe('A list of known (social) media channels for this official.'),
  'emails?': type('string[]').describe('The direct email addresses for the official.'),
  'geocodingSummaries?': type(GeocodingSummarySchema)
    .array()
    .describe("Detailed summary about the official's address's geocoding"),
  'name?': type('string').describe("The official's name."),
  'party?': type('string').describe('The full name of the party the official belongs to.'),
  'phones?': type('string[]').describe("The official's public contact phone numbers."),
  'photoUrl?': type('string').describe('A URL for a photo of the official.'),
  'urls?': type('string[]').describe("The official's public website URLs."),
}).describe('Information about a person holding an elected office.')

export type Official = typeof OfficialSchema.infer

export const PollingLocationSchema = type({
  'address?': SimpleAddressTypeSchema.describe('The address of the location.'),
  'endDate?': type('string').describe(
    'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
  ),
  'latitude?': type('number').describe(
    'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
  ),
  'longitude?': type('number').describe(
    'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
  ),
  'name?': type('string').describe(
    'The name of the early vote site or drop off location. This field is not populated for polling locations.',
  ),
  'notes?': type('string').describe(
    'Notes about this location (e.g. accessibility ramp or entrance to use).',
  ),
  'pollingHours?': type('string').describe('A description of when this location is open.'),
  'sources?': type(SourceSchema)
    .array()
    .describe(
      'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
    ),
  'startDate?': type('string').describe(
    'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
  ),
  'voterServices?': type('string').describe(
    'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
  ),
}).describe(
  'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
)

export type PollingLocation = typeof PollingLocationSchema.infer

export const PrecinctSchema = type({
  'administrationRegionId?': type('string').describe(
    'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
  ),
  'contestId?': type('string[]').describe('ID(s) of the Contest message(s) for this precinct.'),
  'datasetId?': type('string').describe(
    'Required. Dataset ID. What datasets our Precincts come from.',
  ),
  'earlyVoteSiteId?': type('string[]').describe(
    'ID(s) of the PollingLocation message(s) for this precinct.',
  ),
  'electoralDistrictId?': type('string[]').describe(
    'ID(s) of the ElectoralDistrict message(s) for this precinct.',
  ),
  'id?': type('string').describe('Required. A unique identifier for this precinct.'),
  'mailOnly?': type('boolean').describe('Specifies if the precinct runs mail-only elections.'),
  'name?': type('string').describe('Required. The name of the precinct.'),
  'number?': type('string').describe('The number of the precinct.'),
  'ocdId?': type('string[]').describe('Encouraged. The OCD ID of the precinct'),
  'pollingLocationId?': type('string[]').describe(
    'ID(s) of the PollingLocation message(s) for this precinct.',
  ),
  'spatialBoundaryId?': type('string[]').describe(
    'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
  ),
  'splitName?': type('string').describe(
    'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
  ),
  'ward?': type('string').describe('Specifies the ward the precinct is contained within.'),
})

export type Precinct = typeof PrecinctSchema.infer

export const RepresentativeInfoDataSchema = type({
  'divisions?': type({ '[string]': GeographicDivisionSchema }).describe(
    'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
  ),
  'offices?': type(OfficeSchema)
    .array()
    .describe(
      'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    ),
  'officials?': type(OfficialSchema)
    .array()
    .describe(
      'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    ),
})

export type RepresentativeInfoData = typeof RepresentativeInfoDataSchema.infer

export const RepresentativeInfoResponseSchema = type({
  'divisions?': type({ '[string]': GeographicDivisionSchema }).describe(
    'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
  ),
  'normalizedInput?': SimpleAddressTypeSchema.describe(
    'The normalized version of the requested address',
  ),
  'offices?': type(OfficeSchema)
    .array()
    .describe(
      'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
    ),
  'officials?': type(OfficialSchema)
    .array()
    .describe(
      'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
    ),
}).describe('The result of a representative info lookup query.')

export type RepresentativeInfoResponse = typeof RepresentativeInfoResponseSchema.infer

export const VoterInfoResponseSchema = type({
  'contests?': type(ContestSchema)
    .array()
    .describe("Contests that will appear on the voter's ballot."),
  'dropOffLocations?': type(PollingLocationSchema)
    .array()
    .describe(
      'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
    ),
  'earlyVoteSites?': type(PollingLocationSchema)
    .array()
    .describe('Locations where the voter is eligible to vote early, prior to election day.'),
  'election?': ElectionSchema.describe('The election that was queried.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
  ),
  'mailOnly?': type('boolean').describe(
    'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
  ),
  'normalizedInput?': SimpleAddressTypeSchema.describe(
    'The normalized version of the requested address',
  ),
  'otherElections?': type(ElectionSchema)
    .array()
    .describe(
      'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
    ),
  'pollingLocations?': type(PollingLocationSchema)
    .array()
    .describe('Locations where the voter is eligible to vote on election day.'),
  'precinctId?': 'string',
  'precincts?': type(PrecinctSchema)
    .array()
    .describe(
      'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
    ),
  'state?': type(AdministrationRegionSchema)
    .array()
    .describe(
      'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
    ),
}).describe('The result of a voter info lookup query.')

export type VoterInfoResponse = typeof VoterInfoResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getCivicinfoV2DivisionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': DivisionSearchResponseSchema['~standard'] },
})

export const getCivicinfoV2ElectionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ElectionsQueryResponseSchema['~standard'] },
})

export const getCivicinfoV2RepresentativesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'address?': 'string',
      'includeOffices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'levels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
      ),
      'roles?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': RepresentativeInfoResponseSchema['~standard'] },
})

export const getCivicinfoV2RepresentativesOcdIdHandler = defineHandler({
  param: { '~standard': type({ ocdId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'levels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'roles?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': RepresentativeInfoDataSchema['~standard'] },
})

export const getCivicinfoV2VoterinfoHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      address: 'string',
      'electionId?': 'string',
      'officialOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'returnAllAvailableData?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': VoterInfoResponseSchema['~standard'] },
})
