import { Elysia } from 'elysia'
import {
  AdministrationRegionSchema,
  AdministrativeBodySchema,
  CandidateSchema,
  ChannelSchema,
  ContestSchema,
  DivisionSearchResponseSchema,
  DivisionSearchResultSchema,
  ElectionSchema,
  ElectionOfficialSchema,
  ElectionsQueryResponseSchema,
  ElectoralDistrictSchema,
  FeatureIdProtoSchema,
  GeocodingSummarySchema,
  GeographicDivisionSchema,
  MessageSetSchema,
  OfficeSchema,
  OfficialSchema,
  PollingLocationSchema,
  PrecinctSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  SimpleAddressTypeSchema,
  SourceSchema,
  VoterInfoResponseSchema,
} from '../../components/schemas'
import { CivicinfoModel } from './model'

export const civicinfo = new Elysia()
  .model({
    AdministrationRegion: AdministrationRegionSchema,
    AdministrativeBody: AdministrativeBodySchema,
    Candidate: CandidateSchema,
    Channel: ChannelSchema,
    Contest: ContestSchema,
    DivisionSearchResponse: DivisionSearchResponseSchema,
    DivisionSearchResult: DivisionSearchResultSchema,
    Election: ElectionSchema,
    ElectionOfficial: ElectionOfficialSchema,
    ElectionsQueryResponse: ElectionsQueryResponseSchema,
    ElectoralDistrict: ElectoralDistrictSchema,
    FeatureIdProto: FeatureIdProtoSchema,
    GeocodingSummary: GeocodingSummarySchema,
    GeographicDivision: GeographicDivisionSchema,
    MessageSet: MessageSetSchema,
    Office: OfficeSchema,
    Official: OfficialSchema,
    PollingLocation: PollingLocationSchema,
    Precinct: PrecinctSchema,
    RepresentativeInfoData: RepresentativeInfoDataSchema,
    RepresentativeInfoResponse: RepresentativeInfoResponseSchema,
    SimpleAddressType: SimpleAddressTypeSchema,
    Source: SourceSchema,
    VoterInfoResponse: VoterInfoResponseSchema,
  })
  .get('/civicinfo/v2/divisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: CivicinfoModel.civicinfoDivisionsSearchQuery,
    response: { 200: 'DivisionSearchResponse' },
    detail: {
      tags: ['divisions'],
      description: 'Searches for political divisions by their natural name or OCD ID.',
      operationId: 'civicinfo.divisions.search',
    },
  })
  .get('/civicinfo/v2/elections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CivicinfoModel.civicinfoElectionsElectionQueryQuery,
    response: { 200: 'ElectionsQueryResponse' },
    detail: {
      tags: ['elections'],
      description: 'List of available elections to query.',
      operationId: 'civicinfo.elections.electionQuery',
    },
  })
  .get('/civicinfo/v2/representatives', ({ query }) => { throw new Error('Not implemented') }, {
    query: CivicinfoModel.civicinfoRepresentativesRepresentativeInfoByAddressQuery,
    response: { 200: 'RepresentativeInfoResponse' },
    detail: {
      tags: ['representatives'],
      description:
        'Looks up political geography and representative information for a single address.',
      operationId: 'civicinfo.representatives.representativeInfoByAddress',
    },
  })
  .get('/civicinfo/v2/representatives/:ocdId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CivicinfoModel.civicinfoRepresentativesRepresentativeInfoByDivisionParams,
    query: CivicinfoModel.civicinfoRepresentativesRepresentativeInfoByDivisionQuery,
    response: { 200: 'RepresentativeInfoData' },
    detail: {
      tags: ['representatives'],
      description: 'Looks up representative information for a single geographic division.',
      operationId: 'civicinfo.representatives.representativeInfoByDivision',
    },
  })
  .get('/civicinfo/v2/voterinfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: CivicinfoModel.civicinfoElectionsVoterInfoQueryQuery,
    response: { 200: 'VoterInfoResponse' },
    detail: {
      tags: ['elections'],
      description:
        "Looks up information relevant to a voter based on the voter's registered address.",
      operationId: 'civicinfo.elections.voterInfoQuery',
    },
  })
