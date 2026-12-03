import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const SimpleAddressTypeSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The city or town for the address.' })),
    line1: Type.Optional(
      Type.String({ description: 'The street name and number of this address.' }),
    ),
    line2: Type.Optional(Type.String({ description: 'The second line the address, if needed.' })),
    line3: Type.Optional(Type.String({ description: 'The third line of the address, if needed.' })),
    locationName: Type.Optional(Type.String({ description: 'The name of the location.' })),
    state: Type.Optional(
      Type.String({ description: 'The US two letter state abbreviation of the address.' }),
    ),
    zip: Type.Optional(Type.String({ description: 'The US Postal Zip Code of the address.' })),
  },
  { ref: 'SimpleAddressType', description: 'A simple representation of an address.' },
)

export type SimpleAddressType = Static<typeof SimpleAddressTypeSchema>

export const ElectionOfficialSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({ description: 'The email address of the election official.' }),
    ),
    faxNumber: Type.Optional(
      Type.String({ description: 'The fax number of the election official.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The full name of the election official.' })),
    officePhoneNumber: Type.Optional(
      Type.String({ description: 'The office phone number of the election official.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the election official.' })),
  },
  { ref: 'ElectionOfficial', description: 'Information about individual election officials.' },
)

export type ElectionOfficial = Static<typeof ElectionOfficialSchema>

export const AdministrativeBodySchema = Type.Object(
  {
    absenteeVotingInfoUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body for information on absentee voting.',
      }),
    ),
    ballotInfoUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body to give contest information to the voter.',
      }),
    ),
    correspondenceAddress: Type.Optional(SimpleAddressTypeSchema),
    electionInfoUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body for looking up general election information.',
      }),
    ),
    electionNoticeText: Type.Optional(
      Type.String({
        description:
          'A last minute or emergency notification text provided by this administrative body.',
      }),
    ),
    electionNoticeUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body for additional information related to the last minute or emergency notification.',
      }),
    ),
    electionOfficials: Type.Optional(
      Type.Array(ElectionOfficialSchema, {
        description: 'The election officials for this election administrative body.',
      }),
    ),
    electionRegistrationConfirmationUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body for confirming that the voter is registered to vote.',
      }),
    ),
    electionRegistrationUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body for looking up how to register to vote.',
      }),
    ),
    electionRulesUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by this administrative body describing election rules to the voter.',
      }),
    ),
    hoursOfOperation: Type.Optional(
      Type.String({
        description: 'A description of the hours of operation for this administrative body.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of this election administrative body.' }),
    ),
    physicalAddress: Type.Optional(SimpleAddressTypeSchema),
    voter_services: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A description of the services this administrative body may provide.',
      }),
    ),
    votingLocationFinderUrl: Type.Optional(
      Type.String({
        description: 'A URL provided by this administrative body for looking up where to vote.',
      }),
    ),
  },
  {
    ref: 'AdministrativeBody',
    description:
      'Information about an election administrative body (e.g. County Board of Elections).',
  },
)

export type AdministrativeBody = Static<typeof AdministrativeBodySchema>

export const SourceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the data source.' })),
    official: Type.Optional(
      Type.Boolean({ description: 'Whether this data comes from an official government source.' }),
    ),
  },
  {
    ref: 'Source',
    description: 'Contains information about the data source for the element containing it.',
  },
)

export type Source = Static<typeof SourceSchema>

export const AdministrationRegionSchema = Type.Cyclic(
  {
    AdministrationRegionSchema: Type.Object(
      {
        electionAdministrationBody: Type.Optional(AdministrativeBodySchema),
        local_jurisdiction: Type.Optional(
          Type.Ref('AdministrationRegionSchema', {
            description:
              'The city or county that provides election information for this voter. This object can have the same elements as state.',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the jurisdiction.' })),
        sources: Type.Optional(
          Type.Array(SourceSchema, {
            description:
              'A list of sources for this area. If multiple sources are listed the data has been aggregated from those sources.',
          }),
        ),
      },
      { description: 'Describes information about a regional election administrative area.' },
    ),
  },
  'AdministrationRegionSchema',
  { ref: 'AdministrationRegion' },
)

export type AdministrationRegion = Static<typeof AdministrationRegionSchema>

export const ChannelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: "The unique public identifier for the candidate's channel." }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of channel. The following is a list of types of channels, but is not exhaustive. More channel types may be added at a later time. One of: GooglePlus, YouTube, Facebook, Twitter',
      }),
    ),
  },
  { ref: 'Channel', description: 'A social media or web channel for a candidate.' },
)

export type Channel = Static<typeof ChannelSchema>

export const CandidateSchema = Type.Object(
  {
    candidateUrl: Type.Optional(
      Type.String({ description: "The URL for the candidate's campaign web site." }),
    ),
    channels: Type.Optional(
      Type.Array(ChannelSchema, {
        description: 'A list of known (social) media channels for this candidate.',
      }),
    ),
    email: Type.Optional(
      Type.String({ description: "The email address for the candidate's campaign." }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The candidate\'s name. If this is a joint ticket it will indicate the name of the candidate at the top of a ticket followed by a / and that name of candidate at the bottom of the ticket. e.g. "Mitt Romney / Paul Ryan"',
      }),
    ),
    orderOnBallot: Type.Optional(
      Type.String({
        description: 'The order the candidate appears on the ballot for this contest.',
      }),
    ),
    party: Type.Optional(
      Type.String({ description: 'The full name of the party the candidate is a member of.' }),
    ),
    phone: Type.Optional(
      Type.String({ description: "The voice phone number for the candidate's campaign office." }),
    ),
    photoUrl: Type.Optional(Type.String({ description: 'A URL for a photo of the candidate.' })),
  },
  { ref: 'Candidate', description: 'Information about a candidate running for elected office.' },
)

export type Candidate = Static<typeof CandidateSchema>

export const ElectoralDistrictSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An identifier for this district, relative to its scope. For example, the 34th State Senate district would have id "34" and a scope of stateUpper.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the district.' })),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('statewide'),
          Type.Literal('congressional'),
          Type.Literal('stateUpper'),
          Type.Literal('stateLower'),
          Type.Literal('countywide'),
          Type.Literal('judicial'),
          Type.Literal('schoolBoard'),
          Type.Literal('citywide'),
          Type.Literal('special'),
          Type.Literal('countyCouncil'),
          Type.Literal('township'),
          Type.Literal('ward'),
          Type.Literal('cityCouncil'),
          Type.Literal('national'),
        ],
        {
          description:
            "The geographic scope of this district. If unspecified the district's geography is not known. One of: national, statewide, congressional, stateUpper, stateLower, countywide, judicial, schoolBoard, cityWide, township, countyCouncil, cityCouncil, ward, special",
        },
      ),
    ),
  },
  { ref: 'ElectoralDistrict', description: 'Describes the geographic scope of a contest.' },
)

export type ElectoralDistrict = Static<typeof ElectoralDistrictSchema>

export const ContestSchema = Type.Object(
  {
    ballotPlacement: Type.Optional(
      Type.String({
        description: "A number specifying the position of this contest on the voter's ballot.",
      }),
    ),
    ballotTitle: Type.Optional(
      Type.String({
        description: 'The official title on the ballot for this contest, only where available.',
      }),
    ),
    candidates: Type.Optional(
      Type.Array(CandidateSchema, { description: 'The candidate choices for this contest.' }),
    ),
    district: Type.Optional(ElectoralDistrictSchema),
    electorateSpecifications: Type.Optional(
      Type.String({
        description:
          'A description of any additional eligibility requirements for voting in this contest.',
      }),
    ),
    level: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('international'),
          Type.Literal('country'),
          Type.Literal('administrativeArea1'),
          Type.Literal('regional'),
          Type.Literal('administrativeArea2'),
          Type.Literal('locality'),
          Type.Literal('subLocality1'),
          Type.Literal('subLocality2'),
          Type.Literal('special'),
        ]),
        {
          description:
            'The levels of government of the office for this contest. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        },
      ),
    ),
    numberElected: Type.Optional(
      Type.String({
        description: 'The number of candidates that will be elected to office in this contest.',
      }),
    ),
    numberVotingFor: Type.Optional(
      Type.String({
        description: 'The number of candidates that a voter may vote for in this contest.',
      }),
    ),
    office: Type.Optional(Type.String({ description: 'The name of the office for this contest.' })),
    primaryParties: Type.Optional(
      Type.Array(Type.String(), {
        description: 'If this is a partisan election, the name of the party/parties it is for.',
      }),
    ),
    referendumBallotResponses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of ballot responses for the referendum. A ballot response represents a line on the ballot. Common examples might include "yes" or "no" for referenda. This field is only populated for contests of type \'Referendum\'.',
      }),
    ),
    referendumBrief: Type.Optional(
      Type.String({
        description:
          "Specifies a short summary of the referendum that is typically on the ballot below the title but above the text. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumConStatement: Type.Optional(
      Type.String({
        description:
          "A statement in opposition to the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumEffectOfAbstain: Type.Optional(
      Type.String({
        description:
          "Specifies what effect abstaining (not voting) on the proposition will have (i.e. whether abstaining is considered a vote against it). This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumPassageThreshold: Type.Optional(
      Type.String({
        description:
          'The threshold of votes that the referendum needs in order to pass, e.g. "two-thirds". This field is only populated for contests of type \'Referendum\'.',
      }),
    ),
    referendumProStatement: Type.Optional(
      Type.String({
        description:
          "A statement in favor of the referendum. It does not necessarily appear on the ballot. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumSubtitle: Type.Optional(
      Type.String({
        description:
          "A brief description of the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumText: Type.Optional(
      Type.String({
        description:
          "The full text of the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumTitle: Type.Optional(
      Type.String({
        description:
          "The title of the referendum (e.g. 'Proposition 42'). This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    referendumUrl: Type.Optional(
      Type.String({
        description:
          "A link to the referendum. This field is only populated for contests of type 'Referendum'.",
      }),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('headOfState'),
          Type.Literal('headOfGovernment'),
          Type.Literal('deputyHeadOfGovernment'),
          Type.Literal('governmentOfficer'),
          Type.Literal('executiveCouncil'),
          Type.Literal('legislatorUpperBody'),
          Type.Literal('legislatorLowerBody'),
          Type.Literal('highestCourtJudge'),
          Type.Literal('judge'),
          Type.Literal('schoolBoard'),
          Type.Literal('specialPurposeOfficer'),
          Type.Literal('otherRole'),
        ]),
        { description: 'The roles which this office fulfills.' },
      ),
    ),
    sources: Type.Optional(
      Type.Array(SourceSchema, {
        description:
          'A list of sources for this contest. If multiple sources are listed, the data has been aggregated from those sources.',
      }),
    ),
    special: Type.Optional(
      Type.String({
        description:
          '"Yes" or "No" depending on whether this a contest being held outside the normal election cycle.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "The type of contest. Usually this will be 'General', 'Primary', or 'Run-off' for contests with candidates. For referenda this will be 'Referendum'. For Retention contests this will typically be 'Retention'.",
      }),
    ),
  },
  { ref: 'Contest', description: "Information about a contest that appears on a voter's ballot." },
)

export type Contest = Static<typeof ContestSchema>

export const DivisionSearchResultSchema = Type.Object(
  {
    aliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Other Open Civic Data identifiers that refer to the same division -- for example, those that refer to other political divisions whose boundaries are defined to be coterminous with this one. For example, ocd-division/country:us/state:wy will include an alias of ocd-division/country:us/state:wy/cd:1, since Wyoming has only one Congressional district.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the division.' })),
    ocdId: Type.Optional(
      Type.String({ description: 'The unique Open Civic Data identifier for this division' }),
    ),
  },
  {
    ref: 'DivisionSearchResult',
    description: 'Represents a political geographic division that matches the requested query.',
  },
)

export type DivisionSearchResult = Static<typeof DivisionSearchResultSchema>

export const DivisionSearchResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#divisionSearchResponse".',
        default: 'civicinfo#divisionSearchResponse',
      }),
    ),
    results: Type.Optional(Type.Array(DivisionSearchResultSchema)),
  },
  { ref: 'DivisionSearchResponse', description: 'The result of a division search query.' },
)

export type DivisionSearchResponse = Static<typeof DivisionSearchResponseSchema>

export const ElectionSchema = Type.Object(
  {
    electionDay: Type.Optional(
      Type.String({ description: 'Day of the election in YYYY-MM-DD format.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of this election.' })),
    name: Type.Optional(Type.String({ description: 'A displayable name for the election.' })),
    ocdDivisionId: Type.Optional(
      Type.String({
        description:
          'The political division of the election. Represented as an OCD Division ID. Voters within these political jurisdictions are covered by this election. This is typically a state such as ocd-division/country:us/state:ca or for the midterms or general election the entire US (i.e. ocd-division/country:us).',
      }),
    ),
    shapeLookupBehavior: Type.Optional(
      Type.Union([
        Type.Literal('shapeLookupDefault'),
        Type.Literal('shapeLookupDisabled'),
        Type.Literal('shapeLookupEnabled'),
      ]),
    ),
  },
  { ref: 'Election', description: 'Information about the election that was queried.' },
)

export type Election = Static<typeof ElectionSchema>

export const ElectionsQueryResponseSchema = Type.Object(
  {
    elections: Type.Optional(
      Type.Array(ElectionSchema, { description: 'A list of available elections' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#electionsQueryResponse".',
        default: 'civicinfo#electionsQueryResponse',
      }),
    ),
  },
  {
    ref: 'ElectionsQueryResponse',
    description: 'The list of elections available for this version of the API.',
  },
)

export type ElectionsQueryResponse = Static<typeof ElectionsQueryResponseSchema>

export const MessageSetSchema = Type.Object(
  {},
  { ref: 'MessageSet', description: "This is proto2's version of MessageSet." },
)

export type MessageSet = Static<typeof MessageSetSchema>

export const FeatureIdProtoSchema = Type.Object(
  {
    cellId: Type.Optional(
      Type.String({
        description:
          'The S2CellId corresponding to the approximate location of this feature as of when it was first created. This can be of variable accuracy, ranging from the exact centroid of the feature at creation, a very large S2 Cell, or even being completely randomized for locationless features. Cell ids have the nice property that they follow a space-filling curve over the surface of the earth. (See s2cellid.h for details.) WARNING: Clients should only use cell IDs to perform spatial locality optimizations. There is no strict guarantee that the cell ID of a feature is related to the current geometry of the feature in any way.',
      }),
    ),
    fprint: Type.Optional(
      Type.String({
        description:
          'A 64-bit fingerprint used to identify features. Most clients should rely on MapFacts or OneRing to choose fingerprints. If creating new fprints, the strategy should be chosen so that the chance of collision is remote or non-existent, and the distribution should be reasonably uniform. For example, if the source data assigns unique ids to features, then a fingerprint of the provider name, version, and source id is sufficient.',
      }),
    ),
    temporaryData: Type.Optional(MessageSetSchema),
  },
  {
    ref: 'FeatureIdProto',
    description:
      'A globally unique identifier associated with each feature. We use 128-bit identifiers so that we have lots of bits available to distinguish between features. The feature id currently consists of a 64-bit "cell id" that **sometimes** corresponds to the approximate centroid of the feature, plus a 64-bit fingerprint of other identifying information. See more on each respective field in its comments. Feature ids are first assigned when the data is created in MapFacts. After initial creation of the feature, they are immutable. This means that the only properties that you should rely on are that they are unique, and that cell_ids often - but not always - preserve spatial locality. The degree of locality varies as the feature undergoes geometry changes, and should not in general be considered a firm guarantee of the location of any particular feature. In fact, some locationless features have randomized cell IDs! Consumers of FeatureProtos from Mapfacts are guaranteed that fprints in the id field of features will be globally unique. Using the fprint allows consumers who don\'t need the spatial benefit of cell ids to uniquely identify features in a 64-bit address space. This property is not guaranteed for other sources of FeatureProtos.',
  },
)

export type FeatureIdProto = Static<typeof FeatureIdProtoSchema>

export const GeocodingSummarySchema = Type.Object(
  {
    addressUnderstood: Type.Optional(
      Type.Boolean({
        description:
          'Represents the best estimate of whether or not the input address was fully understood and the address is correctly componentized. Mirrors the same-name field in geostore.staging.AddressLinkupScoringProto.',
      }),
    ),
    featureId: Type.Optional(FeatureIdProtoSchema),
    featureType: Type.Optional(
      Type.Union(
        [
          Type.Literal('typeAny'),
          Type.Literal('typeTransportation'),
          Type.Literal('typeRoute'),
          Type.Literal('typeDeprecatedHighwayDoNotUse'),
          Type.Literal('typeHighway'),
          Type.Literal('typeHighway1'),
          Type.Literal('typeHighway2'),
          Type.Literal('typeHighway3'),
          Type.Literal('typeHighway4'),
          Type.Literal('typeHighway5'),
          Type.Literal('typeHighway6'),
          Type.Literal('typeHighway7'),
          Type.Literal('typeHighway8'),
          Type.Literal('typeHighway9'),
          Type.Literal('typeBicycleRoute'),
          Type.Literal('typeTrail'),
          Type.Literal('typeSegment'),
          Type.Literal('typeRoad'),
          Type.Literal('typeRailway'),
          Type.Literal('typeStandardTrack'),
          Type.Literal('typeJrTrack'),
          Type.Literal('typeNarrowTrack'),
          Type.Literal('typeMonorailTrack'),
          Type.Literal('typeSubwayTrack'),
          Type.Literal('typeLightRailTrack'),
          Type.Literal('typeBroadTrack'),
          Type.Literal('typeHighSpeedRail'),
          Type.Literal('typeTrolleyTrack'),
          Type.Literal('typeFerry'),
          Type.Literal('typeFerryBoat'),
          Type.Literal('typeFerryTrain'),
          Type.Literal('typeVirtualSegment'),
          Type.Literal('typeIntersection'),
          Type.Literal('typeTransit'),
          Type.Literal('typeTransitStation'),
          Type.Literal('typeBusStation'),
          Type.Literal('typeTramwayStation'),
          Type.Literal('typeTrainStation'),
          Type.Literal('typeSubwayStation'),
          Type.Literal('typeFerryTerminal'),
          Type.Literal('typeAirport'),
          Type.Literal('typeAirportCivil'),
          Type.Literal('typeAirportMilitary'),
          Type.Literal('typeAirportMixed'),
          Type.Literal('typeHeliport'),
          Type.Literal('typeSeaplaneBase'),
          Type.Literal('typeAirstrip'),
          Type.Literal('typeCableCarStation'),
          Type.Literal('typeGondolaLiftStation'),
          Type.Literal('typeFunicularStation'),
          Type.Literal('typeSpecialStation'),
          Type.Literal('typeHorseCarriageStation'),
          Type.Literal('typeMonorailStation'),
          Type.Literal('typeSeaport'),
          Type.Literal('typeTransitStop'),
          Type.Literal('typeTransitTrip'),
          Type.Literal('typeTransitDeparture'),
          Type.Literal('typeTransitLeg'),
          Type.Literal('typeTransitLine'),
          Type.Literal('typeTransitAgencyDeprecatedValue'),
          Type.Literal('typeTransitTransfer'),
          Type.Literal('typeSegmentPath'),
          Type.Literal('typeRoadSign'),
          Type.Literal('typeIntersectionGroup'),
          Type.Literal('typePathway'),
          Type.Literal('typeRestrictionGroup'),
          Type.Literal('typeTollCluster'),
          Type.Literal('typePolitical'),
          Type.Literal('typeCountry'),
          Type.Literal('typeAdministrativeArea'),
          Type.Literal('typeAdministrativeArea1'),
          Type.Literal('typeUsState'),
          Type.Literal('typeGbCountry'),
          Type.Literal('typeJpTodoufuken'),
          Type.Literal('typeAdministrativeArea2'),
          Type.Literal('typeGbFormerPostalCounty'),
          Type.Literal('typeGbTraditionalCounty'),
          Type.Literal('typeAdministrativeArea3'),
          Type.Literal('typeAdministrativeArea4'),
          Type.Literal('typeAdministrativeArea5'),
          Type.Literal('typeAdministrativeArea6'),
          Type.Literal('typeAdministrativeArea7'),
          Type.Literal('typeAdministrativeArea8'),
          Type.Literal('typeAdministrativeArea9'),
          Type.Literal('typeColloquialArea'),
          Type.Literal('typeReservation'),
          Type.Literal('typeLocality'),
          Type.Literal('typeGbPostTown'),
          Type.Literal('typeJpGun'),
          Type.Literal('typeJpShikuchouson'),
          Type.Literal('typeJpSubShikuchouson'),
          Type.Literal('typeColloquialCity'),
          Type.Literal('typeSublocality'),
          Type.Literal('typeUsBorough'),
          Type.Literal('typeGbDependentLocality'),
          Type.Literal('typeJpOoaza'),
          Type.Literal('typeJpKoaza'),
          Type.Literal('typeJpGaiku'),
          Type.Literal('typeGbDoubleDependentLocality'),
          Type.Literal('typeJpChiban'),
          Type.Literal('typeJpEdaban'),
          Type.Literal('typeSublocality1'),
          Type.Literal('typeSublocality2'),
          Type.Literal('typeSublocality3'),
          Type.Literal('typeSublocality4'),
          Type.Literal('typeSublocality5'),
          Type.Literal('typeNeighborhood'),
          Type.Literal('typeConstituency'),
          Type.Literal('typeDesignatedMarketArea'),
          Type.Literal('typeSchoolDistrict'),
          Type.Literal('typeLandParcel'),
          Type.Literal('typeDisputedArea'),
          Type.Literal('typePoliceJurisdiction'),
          Type.Literal('typeStatisticalArea'),
          Type.Literal('typeConstituencyFuture'),
          Type.Literal('typePark'),
          Type.Literal('typeGolfCourse'),
          Type.Literal('typeLocalPark'),
          Type.Literal('typeNationalPark'),
          Type.Literal('typeUsNationalPark'),
          Type.Literal('typeUsNationalMonument'),
          Type.Literal('typeNationalForest'),
          Type.Literal('typeProvincialPark'),
          Type.Literal('typeProvincialForest'),
          Type.Literal('typeCampgrounds'),
          Type.Literal('typeHikingArea'),
          Type.Literal('typeBusiness'),
          Type.Literal('typeGovernment'),
          Type.Literal('typeBorderCrossing'),
          Type.Literal('typeCityHall'),
          Type.Literal('typeCourthouse'),
          Type.Literal('typeEmbassy'),
          Type.Literal('typeLibrary'),
          Type.Literal('typeSchool'),
          Type.Literal('typeUniversity'),
          Type.Literal('typeEmergency'),
          Type.Literal('typeHospital'),
          Type.Literal('typePharmacy'),
          Type.Literal('typePolice'),
          Type.Literal('typeFire'),
          Type.Literal('typeDoctor'),
          Type.Literal('typeDentist'),
          Type.Literal('typeVeterinarian'),
          Type.Literal('typeTravelService'),
          Type.Literal('typeLodging'),
          Type.Literal('typeRestaurant'),
          Type.Literal('typeGasStation'),
          Type.Literal('typeParking'),
          Type.Literal('typePostOffice'),
          Type.Literal('typeRestArea'),
          Type.Literal('typeCashMachine'),
          Type.Literal('typeCarRental'),
          Type.Literal('typeCarRepair'),
          Type.Literal('typeShopping'),
          Type.Literal('typeGrocery'),
          Type.Literal('typeTouristDestination'),
          Type.Literal('typeEcoTouristDestination'),
          Type.Literal('typeBirdWatching'),
          Type.Literal('typeFishing'),
          Type.Literal('typeHunting'),
          Type.Literal('typeNatureReserve'),
          Type.Literal('typeTemple'),
          Type.Literal('typeChurch'),
          Type.Literal('typeGurudwara'),
          Type.Literal('typeHinduTemple'),
          Type.Literal('typeMosque'),
          Type.Literal('typeSynagogue'),
          Type.Literal('typeStadium'),
          Type.Literal('typeBar'),
          Type.Literal('typeMovieRental'),
          Type.Literal('typeCoffee'),
          Type.Literal('typeGolf'),
          Type.Literal('typeBank'),
          Type.Literal('typeDoodle'),
          Type.Literal('typeGrounds'),
          Type.Literal('typeAirportGrounds'),
          Type.Literal('typeBuildingGrounds'),
          Type.Literal('typeCemetery'),
          Type.Literal('typeHospitalGrounds'),
          Type.Literal('typeIndustrial'),
          Type.Literal('typeMilitary'),
          Type.Literal('typeShoppingCenter'),
          Type.Literal('typeSportsComplex'),
          Type.Literal('typeUniversityGrounds'),
          Type.Literal('typeDeprecatedTarmac'),
          Type.Literal('typeEnclosedTrafficArea'),
          Type.Literal('typeParkingLot'),
          Type.Literal('typeParkingGarage'),
          Type.Literal('typeOffRoadArea'),
          Type.Literal('typeBorder'),
          Type.Literal('typeBuilding'),
          Type.Literal('typeGeocodedAddress'),
          Type.Literal('typeNaturalFeature'),
          Type.Literal('typeTerrain'),
          Type.Literal('typeSand'),
          Type.Literal('typeBeach'),
          Type.Literal('typeDune'),
          Type.Literal('typeRocky'),
          Type.Literal('typeIce'),
          Type.Literal('typeGlacier'),
          Type.Literal('typeBuiltUpArea'),
          Type.Literal('typeVegetation'),
          Type.Literal('typeShrubbery'),
          Type.Literal('typeWoods'),
          Type.Literal('typeAgricultural'),
          Type.Literal('typeGrassland'),
          Type.Literal('typeTundra'),
          Type.Literal('typeDesert'),
          Type.Literal('typeSaltFlat'),
          Type.Literal('typeWater'),
          Type.Literal('typeOcean'),
          Type.Literal('typeBay'),
          Type.Literal('typeBight'),
          Type.Literal('typeLagoon'),
          Type.Literal('typeSea'),
          Type.Literal('typeStrait'),
          Type.Literal('typeInlet'),
          Type.Literal('typeFjord'),
          Type.Literal('typeLake'),
          Type.Literal('typeSeasonalLake'),
          Type.Literal('typeReservoir'),
          Type.Literal('typePond'),
          Type.Literal('typeRiver'),
          Type.Literal('typeRapids'),
          Type.Literal('typeDistributary'),
          Type.Literal('typeConfluence'),
          Type.Literal('typeWaterfall'),
          Type.Literal('typeSpring'),
          Type.Literal('typeGeyser'),
          Type.Literal('typeHotSpring'),
          Type.Literal('typeSeasonalRiver'),
          Type.Literal('typeWadi'),
          Type.Literal('typeEstuary'),
          Type.Literal('typeWetland'),
          Type.Literal('typeWaterNavigation'),
          Type.Literal('typeFord'),
          Type.Literal('typeCanal'),
          Type.Literal('typeHarbor'),
          Type.Literal('typeChannel'),
          Type.Literal('typeReef'),
          Type.Literal('typeReefFlat'),
          Type.Literal('typeReefGrowth'),
          Type.Literal('typeReefExtent'),
          Type.Literal('typeReefRockSubmerged'),
          Type.Literal('typeIrrigation'),
          Type.Literal('typeDam'),
          Type.Literal('typeDrinkingWater'),
          Type.Literal('typeCurrent'),
          Type.Literal('typeWateringHole'),
          Type.Literal('typeTectonic'),
          Type.Literal('typeWateringHoleDeprecated'),
          Type.Literal('typeVolcano'),
          Type.Literal('typeLavaField'),
          Type.Literal('typeFissure'),
          Type.Literal('typeFault'),
          Type.Literal('typeLandMass'),
          Type.Literal('typeContinent'),
          Type.Literal('typeIsland'),
          Type.Literal('typeAtoll'),
          Type.Literal('typeOceanRockExposed'),
          Type.Literal('typeCay'),
          Type.Literal('typePeninsula'),
          Type.Literal('typeIsthmus'),
          Type.Literal('typeElevated'),
          Type.Literal('typePeak'),
          Type.Literal('typeNunatak'),
          Type.Literal('typeSpur'),
          Type.Literal('typePass'),
          Type.Literal('typePlateau'),
          Type.Literal('typeRidge'),
          Type.Literal('typeRavine'),
          Type.Literal('typeCrater'),
          Type.Literal('typeKarst'),
          Type.Literal('typeCliff'),
          Type.Literal('typeVista'),
          Type.Literal('typeDigitalElevationModel'),
          Type.Literal('typeUpland'),
          Type.Literal('typeTerrace'),
          Type.Literal('typeSlope'),
          Type.Literal('typeContourLine'),
          Type.Literal('typePan'),
          Type.Literal('typeUnstableHillside'),
          Type.Literal('typeMountainRange'),
          Type.Literal('typeUndersea'),
          Type.Literal('typeSubmarineSeamount'),
          Type.Literal('typeSubmarineRidge'),
          Type.Literal('typeSubmarineGap'),
          Type.Literal('typeSubmarinePlateau'),
          Type.Literal('typeSubmarineDeep'),
          Type.Literal('typeSubmarineValley'),
          Type.Literal('typeSubmarineBasin'),
          Type.Literal('typeSubmarineSlope'),
          Type.Literal('typeSubmarineCliff'),
          Type.Literal('typeSubmarinePlain'),
          Type.Literal('typeSubmarineFractureZone'),
          Type.Literal('typeCave'),
          Type.Literal('typeRock'),
          Type.Literal('typeArchipelago'),
          Type.Literal('typePostal'),
          Type.Literal('typePostalCode'),
          Type.Literal('typePostalCodePrefix'),
          Type.Literal('typePremise'),
          Type.Literal('typeSubPremise'),
          Type.Literal('typeSuite'),
          Type.Literal('typePostTown'),
          Type.Literal('typePostalRound'),
          Type.Literal('typeMetaFeature'),
          Type.Literal('typeDataSource'),
          Type.Literal('typeLocale'),
          Type.Literal('typeTimezone'),
          Type.Literal('typeBusinessChain'),
          Type.Literal('typePhoneNumberPrefix'),
          Type.Literal('typePhoneNumberAreaCode'),
          Type.Literal('typeBusinessCorridor'),
          Type.Literal('typeAddressTemplate'),
          Type.Literal('typeTransitAgency'),
          Type.Literal('typeFutureGeometry'),
          Type.Literal('typeEvent'),
          Type.Literal('typeEarthquake'),
          Type.Literal('typeHurricane'),
          Type.Literal('typeWeatherCondition'),
          Type.Literal('typeTransient'),
          Type.Literal('typeEntrance'),
          Type.Literal('typeCartographic'),
          Type.Literal('typeHighTension'),
          Type.Literal('typeSkiTrail'),
          Type.Literal('typeSkiLift'),
          Type.Literal('typeSkiBoundary'),
          Type.Literal('typeWatershedBoundary'),
          Type.Literal('typeTarmac'),
          Type.Literal('typeWall'),
          Type.Literal('typePicnicArea'),
          Type.Literal('typePlayGround'),
          Type.Literal('typeTrailHead'),
          Type.Literal('typeGolfTeeingGround'),
          Type.Literal('typeGolfPuttingGreen'),
          Type.Literal('typeGolfRough'),
          Type.Literal('typeGolfSandBunker'),
          Type.Literal('typeGolfFairway'),
          Type.Literal('typeGolfHole'),
          Type.Literal('typeDeprecatedGolfShop'),
          Type.Literal('typeCampingSite'),
          Type.Literal('typeDesignatedBarbecuePit'),
          Type.Literal('typeDesignatedCookingArea'),
          Type.Literal('typeCampfirePit'),
          Type.Literal('typeWaterFountain'),
          Type.Literal('typeLitterReceptacle'),
          Type.Literal('typeLockerArea'),
          Type.Literal('typeAnimalEnclosure'),
          Type.Literal('typeCartographicLine'),
          Type.Literal('typeEstablishment'),
          Type.Literal('typeEstablishmentGrounds'),
          Type.Literal('typeEstablishmentBuilding'),
          Type.Literal('typeEstablishmentPoi'),
          Type.Literal('typeEstablishmentService'),
          Type.Literal('typeCelestial'),
          Type.Literal('typeRoadMonitor'),
          Type.Literal('typePublicSpacesAndMonuments'),
          Type.Literal('typeStatue'),
          Type.Literal('typeTownSquare'),
          Type.Literal('typeLevel'),
          Type.Literal('typeCompound'),
          Type.Literal('typeCompoundGrounds'),
          Type.Literal('typeCompoundBuilding'),
          Type.Literal('typeCompoundSection'),
          Type.Literal('typeTerminalPoint'),
          Type.Literal('typeRegulatedArea'),
          Type.Literal('typeLogicalBorder'),
          Type.Literal('typeDoNotUseReservedToCatchGeneratedFiles'),
          Type.Literal('typeUnknown'),
        ],
        { description: 'The feature type for the FeatureProto returned by the geocoder' },
      ),
    ),
    positionPrecisionMeters: Type.Optional(
      Type.Number({
        description: 'Precision of the center point (lat/long) of the geocoded FeatureProto',
      }),
    ),
    queryString: Type.Optional(Type.String({ description: 'The query sent to the geocoder' })),
  },
  {
    ref: 'GeocodingSummary',
    description: 'Detailed summary of the result from geocoding an address',
  },
)

export type GeocodingSummary = Static<typeof GeocodingSummarySchema>

export const GeographicDivisionSchema = Type.Object(
  {
    alsoKnownAs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Any other valid OCD IDs that refer to the same division.\\n\\nBecause OCD IDs are meant to be human-readable and at least somewhat predictable, there are occasionally several identifiers for a single division. These identifiers are defined to be equivalent to one another, and one is always indicated as the primary identifier. The primary identifier will be returned in ocd_id above, and any other equivalent valid identifiers will be returned in this list.\\n\\nFor example, if this division's OCD ID is ocd-division/country:us/district:dc, this will contain ocd-division/country:us/state:dc.",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the division.' })),
    officeIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of indices in the offices array, one for each office elected from this division. Will only be present if includeOffices was true (or absent) in the request.',
      }),
    ),
  },
  { ref: 'GeographicDivision', description: 'Describes a political geography.' },
)

export type GeographicDivision = Static<typeof GeographicDivisionSchema>

export const OfficeSchema = Type.Object(
  {
    divisionId: Type.Optional(
      Type.String({
        description: 'The OCD ID of the division with which this office is associated.',
      }),
    ),
    levels: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('international'),
          Type.Literal('country'),
          Type.Literal('administrativeArea1'),
          Type.Literal('regional'),
          Type.Literal('administrativeArea2'),
          Type.Literal('locality'),
          Type.Literal('subLocality1'),
          Type.Literal('subLocality2'),
          Type.Literal('special'),
        ]),
        {
          description:
            'The levels of government of which this office is part. There may be more than one in cases where a jurisdiction effectively acts at two different levels of government; for example, the mayor of the District of Columbia acts at "locality" level, but also effectively at both "administrative-area-2" and "administrative-area-1".',
        },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The human-readable name of the office.' })),
    officialIndices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of indices in the officials array of people who presently hold this office.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('headOfState'),
          Type.Literal('headOfGovernment'),
          Type.Literal('deputyHeadOfGovernment'),
          Type.Literal('governmentOfficer'),
          Type.Literal('executiveCouncil'),
          Type.Literal('legislatorUpperBody'),
          Type.Literal('legislatorLowerBody'),
          Type.Literal('highestCourtJudge'),
          Type.Literal('judge'),
          Type.Literal('schoolBoard'),
          Type.Literal('specialPurposeOfficer'),
          Type.Literal('otherRole'),
        ]),
        {
          description:
            'The roles which this office fulfills. Roles are not meant to be exhaustive, or to exactly specify the entire set of responsibilities of a given office, but are meant to be rough categories that are useful for general selection from or sorting of a list of offices.',
        },
      ),
    ),
    sources: Type.Optional(
      Type.Array(SourceSchema, {
        description:
          'A list of sources for this office. If multiple sources are listed, the data has been aggregated from those sources.',
      }),
    ),
  },
  { ref: 'Office', description: 'Information about an Office held by one or more Officials.' },
)

export type Office = Static<typeof OfficeSchema>

export const OfficialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(SimpleAddressTypeSchema, {
        description: 'Addresses at which to contact the official.',
      }),
    ),
    channels: Type.Optional(
      Type.Array(ChannelSchema, {
        description: 'A list of known (social) media channels for this official.',
      }),
    ),
    emails: Type.Optional(
      Type.Array(Type.String(), { description: 'The direct email addresses for the official.' }),
    ),
    geocodingSummaries: Type.Optional(
      Type.Array(GeocodingSummarySchema, {
        description: "Detailed summary about the official's address's geocoding",
      }),
    ),
    name: Type.Optional(Type.String({ description: "The official's name." })),
    party: Type.Optional(
      Type.String({ description: 'The full name of the party the official belongs to.' }),
    ),
    phones: Type.Optional(
      Type.Array(Type.String(), { description: "The official's public contact phone numbers." }),
    ),
    photoUrl: Type.Optional(Type.String({ description: 'A URL for a photo of the official.' })),
    urls: Type.Optional(
      Type.Array(Type.String(), { description: "The official's public website URLs." }),
    ),
  },
  { ref: 'Official', description: 'Information about a person holding an elected office.' },
)

export type Official = Static<typeof OfficialSchema>

export const PollingLocationSchema = Type.Object(
  {
    address: Type.Optional(SimpleAddressTypeSchema),
    endDate: Type.Optional(
      Type.String({
        description:
          'The last date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description:
          'Latitude of the location, in degrees north of the equator. Note this field may not be available for some locations.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description:
          'Longitude of the location, in degrees east of the Prime Meridian. Note this field may not be available for some locations.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the early vote site or drop off location. This field is not populated for polling locations.',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Notes about this location (e.g. accessibility ramp or entrance to use).',
      }),
    ),
    pollingHours: Type.Optional(
      Type.String({ description: 'A description of when this location is open.' }),
    ),
    sources: Type.Optional(
      Type.Array(SourceSchema, {
        description:
          'A list of sources for this location. If multiple sources are listed the data has been aggregated from those sources.',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          'The first date that this early vote site or drop off location may be used. This field is not populated for polling locations.',
      }),
    ),
    voterServices: Type.Optional(
      Type.String({
        description:
          'The services provided by this early vote site or drop off location. This field is not populated for polling locations.',
      }),
    ),
  },
  {
    ref: 'PollingLocation',
    description:
      'A location where a voter can vote. This may be an early vote site, an election day voting location, or a drop off location for a completed ballot.',
  },
)

export type PollingLocation = Static<typeof PollingLocationSchema>

export const PrecinctSchema = Type.Object(
  {
    administrationRegionId: Type.Optional(
      Type.String({
        description:
          'ID of the AdministrationRegion message for this precinct. Corresponds to LocalityId xml tag.',
      }),
    ),
    contestId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'ID(s) of the Contest message(s) for this precinct.',
      }),
    ),
    datasetId: Type.Optional(
      Type.String({ description: 'Required. Dataset ID. What datasets our Precincts come from.' }),
    ),
    earlyVoteSiteId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'ID(s) of the PollingLocation message(s) for this precinct.',
      }),
    ),
    electoralDistrictId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'ID(s) of the ElectoralDistrict message(s) for this precinct.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for this precinct.' }),
    ),
    mailOnly: Type.Optional(
      Type.Boolean({ description: 'Specifies if the precinct runs mail-only elections.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. The name of the precinct.' })),
    number: Type.Optional(Type.String({ description: 'The number of the precinct.' })),
    ocdId: Type.Optional(
      Type.Array(Type.String(), { description: 'Encouraged. The OCD ID of the precinct' }),
    ),
    pollingLocationId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'ID(s) of the PollingLocation message(s) for this precinct.',
      }),
    ),
    spatialBoundaryId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'ID(s) of the SpatialBoundary message(s) for this precinct. Used to specify a geometrical boundary of the precinct.',
      }),
    ),
    splitName: Type.Optional(
      Type.String({
        description:
          'If present, this proto corresponds to one portion of split precinct. Other portions of this precinct are guaranteed to have the same `name`. If not present, this proto represents a full precicnt.',
      }),
    ),
    ward: Type.Optional(
      Type.String({ description: 'Specifies the ward the precinct is contained within.' }),
    ),
  },
  { ref: 'Precinct' },
)

export type Precinct = Static<typeof PrecinctSchema>

export const RepresentativeInfoDataSchema = Type.Object(
  {
    divisions: Type.Optional(
      Type.Record(Type.String(), GeographicDivisionSchema, {
        description:
          'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
      }),
    ),
    offices: Type.Optional(
      Type.Array(OfficeSchema, {
        description:
          'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
    officials: Type.Optional(
      Type.Array(OfficialSchema, {
        description:
          'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
  },
  { ref: 'RepresentativeInfoData' },
)

export type RepresentativeInfoData = Static<typeof RepresentativeInfoDataSchema>

export const RepresentativeInfoResponseSchema = Type.Object(
  {
    divisions: Type.Optional(
      Type.Record(Type.String(), GeographicDivisionSchema, {
        description:
          'A map of political geographic divisions that contain the requested address, keyed by the unique Open Civic Data identifier for this division.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#representativeInfoResponse".',
        default: 'civicinfo#representativeInfoResponse',
      }),
    ),
    normalizedInput: Type.Optional(SimpleAddressTypeSchema),
    offices: Type.Optional(
      Type.Array(OfficeSchema, {
        description:
          'Elected offices referenced by the divisions listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
    officials: Type.Optional(
      Type.Array(OfficialSchema, {
        description:
          'Officials holding the offices listed above. Will only be present if includeOffices was true in the request.',
      }),
    ),
  },
  {
    ref: 'RepresentativeInfoResponse',
    description: 'The result of a representative info lookup query.',
  },
)

export type RepresentativeInfoResponse = Static<typeof RepresentativeInfoResponseSchema>

export const VoterInfoResponseSchema = Type.Object(
  {
    contests: Type.Optional(
      Type.Array(ContestSchema, {
        description: "Contests that will appear on the voter's ballot.",
      }),
    ),
    dropOffLocations: Type.Optional(
      Type.Array(PollingLocationSchema, {
        description:
          'Locations where a voter is eligible to drop off a completed ballot. The voter must have received and completed a ballot prior to arriving at the location. The location may not have ballots available on the premises. These locations could be open on or before election day as indicated in the pollingHours field.',
      }),
    ),
    earlyVoteSites: Type.Optional(
      Type.Array(PollingLocationSchema, {
        description: 'Locations where the voter is eligible to vote early, prior to election day.',
      }),
    ),
    election: Type.Optional(ElectionSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "civicinfo#voterInfoResponse".',
        default: 'civicinfo#voterInfoResponse',
      }),
    ),
    mailOnly: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether voters in the precinct vote only by mailing their ballots (with the possible option of dropping off their ballots as well).',
      }),
    ),
    normalizedInput: Type.Optional(SimpleAddressTypeSchema),
    otherElections: Type.Optional(
      Type.Array(ElectionSchema, {
        description:
          'When there are multiple elections for a voter address, the otherElections field is populated in the API response and there are two possibilities: 1. If the earliest election is not the intended election, specify the election ID of the desired election in a second API request using the electionId field. 2. If these elections occur on the same day, the API doesn?t return any polling location, contest, or election official information to ensure that an additional query is made. For user-facing applications, we recommend displaying these elections to the user to disambiguate. A second API request using the electionId field should be made for the election that is relevant to the user.',
      }),
    ),
    pollingLocations: Type.Optional(
      Type.Array(PollingLocationSchema, {
        description: 'Locations where the voter is eligible to vote on election day.',
      }),
    ),
    precinctId: Type.Optional(Type.String()),
    precincts: Type.Optional(
      Type.Array(PrecinctSchema, {
        description:
          'The precincts that match this voter\'s address. Will only be returned for project IDs which have been whitelisted as "partner projects".',
      }),
    ),
    state: Type.Optional(
      Type.Array(AdministrationRegionSchema, {
        description:
          'Local Election Information for the state that the voter votes in. For the US, there will only be one element in this array.',
      }),
    ),
  },
  { ref: 'VoterInfoResponse', description: 'The result of a voter info lookup query.' },
)

export type VoterInfoResponse = Static<typeof VoterInfoResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
