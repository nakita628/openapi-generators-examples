import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  DeveloperSearchResponseSchema,
  DeveloperSearchResultSchema,
  DiscoveredToolSchema,
  FeedbackErrorResponseSchema,
  FeedbackResponseSchema,
  FormatsSchema,
  GovSearchResponseSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ResearchIdMapSchema,
  ResearchPaperMetadataSchema,
  ResearchPaperMetadataResponseSchema,
  ResearchPaperResultSchema,
  ResearchPaperSignalsSchema,
  ResearchPassageSchema,
  ResearchReadPaperResponseSchema,
  ResearchSearchPapersResponseSchema,
  ResearchSimilarPapersResponseSchema,
  ScrapeOptionsSchema,
  SearchFeedbackRequestSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    DeveloperSearchResponse: DeveloperSearchResponseSchema,
    DeveloperSearchResult: DeveloperSearchResultSchema,
    DiscoveredTool: DiscoveredToolSchema,
    FeedbackErrorResponse: FeedbackErrorResponseSchema,
    FeedbackResponse: FeedbackResponseSchema,
    Formats: FormatsSchema,
    GovSearchResponse: GovSearchResponseSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ResearchIdMap: ResearchIdMapSchema,
    ResearchPaperMetadata: ResearchPaperMetadataSchema,
    ResearchPaperMetadataResponse: ResearchPaperMetadataResponseSchema,
    ResearchPaperResult: ResearchPaperResultSchema,
    ResearchPaperSignals: ResearchPaperSignalsSchema,
    ResearchPassage: ResearchPassageSchema,
    ResearchReadPaperResponse: ResearchReadPaperResponseSchema,
    ResearchSearchPapersResponse: ResearchSearchPapersResponseSchema,
    ResearchSimilarPapersResponse: ResearchSimilarPapersResponseSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    SearchFeedbackRequest: SearchFeedbackRequestSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .post('/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.searchAndScrapeBody,
    response: {
      200: SearchModel.searchAndScrapeResponse200,
      408: SearchModel.searchAndScrapeResponse408,
      500: SearchModel.searchAndScrapeResponse500,
    },
    detail: {
      tags: ['Search'],
      summary: 'Search and optionally scrape search results',
      operationId: 'searchAndScrape',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/search/:jobId/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SearchModel.submitSearchFeedbackParams,
    body: 'SearchFeedbackRequest',
    response: {
      200: 'FeedbackResponse',
      400: 'FeedbackErrorResponse',
      403: 'FeedbackErrorResponse',
      404: 'FeedbackErrorResponse',
      409: 'FeedbackErrorResponse',
      500: 'FeedbackErrorResponse',
    },
    detail: {
      tags: ['Search', 'Feedback'],
      summary: 'Submit feedback for a search job',
      operationId: 'submitSearchFeedback',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/search/research/papers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.researchSearchPapersQuery,
    response: {
      200: 'ResearchSearchPapersResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Research'],
      summary: 'Search papers',
      operationId: 'researchSearchPapers',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/search/research/papers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.researchGetPaperParams,
    query: SearchModel.researchGetPaperQuery,
    response: {
      200: SearchModel.researchGetPaperResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Research'],
      summary: 'Inspect or read a paper',
      operationId: 'researchGetPaper',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/search/research/papers/:id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.researchRelatedPapersParams,
    query: SearchModel.researchRelatedPapersQuery,
    response: {
      200: 'ResearchSimilarPapersResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Research'],
      summary: 'Find related papers',
      operationId: 'researchRelatedPapers',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/search/developer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.developerSearchQuery,
    response: {
      200: 'DeveloperSearchResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Developer'],
      summary: 'Search the developer index',
      operationId: 'developerSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/search/developer', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.developerSearchPostBody,
    response: {
      200: 'DeveloperSearchResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Developer'],
      summary: 'Search the developer index',
      operationId: 'developerSearchPost',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/search/gov', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.govSearchQuery,
    response: {
      200: 'GovSearchResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      502: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['Government'],
      summary: 'Search the Government Index',
      operationId: 'govSearch',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/search/gov', ({ body }) => { throw new Error('Not implemented') }, {
    body: SearchModel.govSearchPostBody,
    response: {
      200: 'GovSearchResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      502: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['Government'],
      summary: 'Search the Government Index',
      operationId: 'govSearchPost',
      security: [{ bearerAuth: [] }],
    },
  })
