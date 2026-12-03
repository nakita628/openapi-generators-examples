import { Elysia, t } from 'elysia'
import {
  AmendmentDecisionSchema,
  AmendmentDetailSchema,
  AmendmentLineSchema,
  AmendmentMemberSchema,
  AmendmentSearchItemSchema,
  AmendmentSearchItemSearchResultSchema,
  AmendmentTypeSchema,
  BillSchema,
  BillAgentSchema,
  BillPublicationSchema,
  BillPublicationListSchema,
  BillStageDetailsSchema,
  BillStagePublicationListSchema,
  BillStageSittingSchema,
  BillStageSittingPublicationListSchema,
  BillStageSittingSearchResultSchema,
  BillSummarySchema,
  BillSummarySearchResultSchema,
  BillTypeSchema,
  BillTypeCategorySchema,
  BillTypeSearchResultSchema,
  CommitteeSchema,
  CommitteeHouseSchema,
  HouseSchema,
  MemberSchema,
  NewsArticlesSummarySchema,
  NewsArticlesSummarySearchResultSchema,
  OrganisationSchema,
  ProblemDetailsSchema,
  PromoterSchema,
  PublicationSchema,
  PublicationDocumentSchema,
  PublicationLinkSchema,
  PublicationTypeSchema,
  PublicationTypeSearchResultSchema,
  SponsorSchema,
  StageReferenceSchema,
  StageReferenceSearchResultSchema,
  StageSummarySchema,
  StageSummarySearchResultSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AmendmentDecision: AmendmentDecisionSchema,
    AmendmentDetail: AmendmentDetailSchema,
    AmendmentLine: AmendmentLineSchema,
    AmendmentMember: AmendmentMemberSchema,
    AmendmentSearchItem: AmendmentSearchItemSchema,
    AmendmentSearchItemSearchResult: AmendmentSearchItemSearchResultSchema,
    AmendmentType: AmendmentTypeSchema,
    Bill: BillSchema,
    BillAgent: BillAgentSchema,
    BillPublication: BillPublicationSchema,
    BillPublicationList: BillPublicationListSchema,
    BillStageDetails: BillStageDetailsSchema,
    BillStagePublicationList: BillStagePublicationListSchema,
    BillStageSitting: BillStageSittingSchema,
    BillStageSittingPublicationList: BillStageSittingPublicationListSchema,
    BillStageSittingSearchResult: BillStageSittingSearchResultSchema,
    BillSummary: BillSummarySchema,
    BillSummarySearchResult: BillSummarySearchResultSchema,
    BillType: BillTypeSchema,
    BillTypeCategory: BillTypeCategorySchema,
    BillTypeSearchResult: BillTypeSearchResultSchema,
    Committee: CommitteeSchema,
    CommitteeHouse: CommitteeHouseSchema,
    House: HouseSchema,
    Member: MemberSchema,
    NewsArticlesSummary: NewsArticlesSummarySchema,
    NewsArticlesSummarySearchResult: NewsArticlesSummarySearchResultSchema,
    Organisation: OrganisationSchema,
    ProblemDetails: ProblemDetailsSchema,
    Promoter: PromoterSchema,
    Publication: PublicationSchema,
    PublicationDocument: PublicationDocumentSchema,
    PublicationLink: PublicationLinkSchema,
    PublicationType: PublicationTypeSchema,
    PublicationTypeSearchResult: PublicationTypeSearchResultSchema,
    Sponsor: SponsorSchema,
    StageReference: StageReferenceSchema,
    StageReferenceSearchResult: StageReferenceSearchResultSchema,
    StageSummary: StageSummarySchema,
    StageSummarySearchResult: StageSummarySearchResultSchema,
  })
  .get('/api/v1/BillTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BillTypesQuery,
    response: { 200: 'BillTypeSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['BillTypes'],
      summary: 'Returns a list of Bill types.',
      operationId: 'getApiV1BillTypes',
    },
  })
  .get('/api/v1/Bills', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetBillsQuery,
    response: { 200: 'BillSummarySearchResult', 400: 'ProblemDetails' },
    detail: { tags: ['Bills'], summary: 'Returns a list of Bills.', operationId: 'GetBills' },
  })
  .get('/api/v1/Bills/:billId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBillParams,
    response: { 200: 'Bill', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Bills'], summary: 'Return a Bill.', operationId: 'GetBill' },
  })
  .get('/api/v1/Bills/:billId/NewsArticles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetNewsArticlesParams,
    query: ApiModel.GetNewsArticlesQuery,
    response: {
      200: 'NewsArticlesSummarySearchResult',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['BillNews'],
      summary: 'Returns a list of news articles for a Bill.',
      operationId: 'GetNewsArticles',
    },
  })
  .get('/api/v1/Bills/:billId/Publications', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBillPublicationParams,
    response: { 200: 'BillPublicationList', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Publications'],
      summary: 'Return a list of Bill publications.',
      operationId: 'GetBillPublication',
    },
  })
  .get('/api/v1/Bills/:billId/Stages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BillsByBillIdStagesParams,
    query: ApiModel.getApiV1BillsByBillIdStagesQuery,
    response: { 200: 'StageSummarySearchResult', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Bills'],
      summary: 'Returns all Bill stages.',
      operationId: 'getApiV1BillsByBillIdStages',
    },
  })
  .get('/api/v1/Bills/:billId/Stages/:billStageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBillStageDetailsParams,
    response: { 200: 'BillStageDetails', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Bills'],
      summary: 'Returns a Bill stage.',
      operationId: 'GetBillStageDetails',
    },
  })
  .get('/api/v1/Bills/:billId/Stages/:billStageId/Amendments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetAmendmentsParams,
    query: ApiModel.GetAmendmentsQuery,
    response: {
      200: 'AmendmentSearchItemSearchResult',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['Amendments'],
      summary: 'Returns a list of amendments.',
      operationId: 'GetAmendments',
    },
  })
  .get('/api/v1/Bills/:billId/Stages/:billStageId/Amendments/:amendmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetAmendmentParams,
    response: { 200: 'AmendmentDetail', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['Amendments'], summary: 'Returns an amendment.', operationId: 'GetAmendment' },
  })
  .get('/api/v1/Bills/:billId/Stages/:billStageId/Publications', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BillsByBillIdStagesByBillStageIdPublicationsParams,
    response: { 200: 'BillStagePublicationList', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Publications'],
      summary: 'Return a list of Bill stage publications.',
      operationId: 'getApiV1BillsByBillIdStagesByBillStageIdPublications',
    },
  })
  .get('/api/v1/PublicationTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1PublicationTypesQuery,
    response: { 200: 'PublicationTypeSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['PublicationTypes'],
      summary: 'Returns a list of publication types.',
      operationId: 'getApiV1PublicationTypes',
    },
  })
  .get('/api/v1/Publications/:publicationId/Documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1PublicationsByPublicationIdDocumentsByDocumentIdParams,
    response: { 200: 'PublicationDocument', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Documents'],
      summary: 'Return information on a document.',
      operationId: 'getApiV1PublicationsByPublicationIdDocumentsByDocumentId',
    },
  })
  .get('/api/v1/Publications/:publicationId/Documents/:documentId/Download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1PublicationsByPublicationIdDocumentsByDocumentIdDownloadParams,
    response: { 200: t.Void(), 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Documents'],
      summary: 'Return a document.',
      operationId: 'getApiV1PublicationsByPublicationIdDocumentsByDocumentIdDownload',
    },
  })
  .get('/api/v1/Rss/allbills.rss', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Rss'],
      summary: 'Returns an Rss feed of all Bills.',
      operationId: 'getApiV1RssAllbills.rss',
    },
  })
  .get('/api/v1/Rss/privatebills.rss', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Rss'],
      summary: 'Returns an Rss feed of private Bills.',
      operationId: 'getApiV1RssPrivatebills.rss',
    },
  })
  .get('/api/v1/Rss/publicbills.rss', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Rss'],
      summary: 'Returns an Rss feed of public Bills.',
      operationId: 'getApiV1RssPublicbills.rss',
    },
  })
  .get('/api/v1/Sittings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetSittingsQuery,
    response: { 200: 'BillStageSittingSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['Sittings'],
      summary: 'Returns a list of Sittings.',
      operationId: 'GetSittings',
    },
  })
  .get('/api/v1/Stages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1StagesQuery,
    response: { 200: 'StageReferenceSearchResult', 400: 'ProblemDetails' },
    detail: {
      tags: ['Stages'],
      summary: 'Returns a list of Bill stages.',
      operationId: 'getApiV1Stages',
    },
  })
