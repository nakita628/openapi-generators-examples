import { Elysia } from 'elysia'
import {
  BestSellersSchema,
  BrandSchema,
  DateSchema,
  MetricsSchema,
  PriceCompetitivenessSchema,
  PriceInsightsSchema,
  ProductClusterSchema,
  ProductViewSchema,
  ProductViewItemIssueSchema,
  ProductViewItemIssueIssueSeverityPerDestinationSchema,
  ProductViewItemIssueItemIssueSeveritySchema,
  ProductViewItemIssueItemIssueTypeSchema,
  ReportRowSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SegmentsSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    BestSellers: BestSellersSchema,
    Brand: BrandSchema,
    Date: DateSchema,
    Metrics: MetricsSchema,
    PriceCompetitiveness: PriceCompetitivenessSchema,
    PriceInsights: PriceInsightsSchema,
    ProductCluster: ProductClusterSchema,
    ProductView: ProductViewSchema,
    ProductViewItemIssue: ProductViewItemIssueSchema,
    ProductViewItemIssueIssueSeverityPerDestination:
      ProductViewItemIssueIssueSeverityPerDestinationSchema,
    ProductViewItemIssueItemIssueSeverity: ProductViewItemIssueItemIssueSeveritySchema,
    ProductViewItemIssueItemIssueType: ProductViewItemIssueItemIssueTypeSchema,
    ReportRow: ReportRowSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
    Segments: SegmentsSchema,
  })
  .post('/:cssGroupId/reports/search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.contentReportsSearchParams,
    query: ReportsModel.contentReportsSearchQuery,
    body: 'SearchRequest',
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['reports'],
      description:
        'Retrieves merchant performance mertrics matching the search query and optionally segmented by selected dimensions.',
      operationId: 'content.reports.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
