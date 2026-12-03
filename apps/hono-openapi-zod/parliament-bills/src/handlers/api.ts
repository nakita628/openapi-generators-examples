import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AmendmentDetailSchema,
  AmendmentSearchItemSearchResultSchema,
  BillSchema,
  BillPublicationListSchema,
  BillSortOrderSchema,
  BillStageDetailsSchema,
  BillStagePublicationListSchema,
  BillStageSittingSearchResultSchema,
  BillSummarySearchResultSchema,
  BillTypeCategorySchema,
  BillTypeSearchResultSchema,
  DecisionSchema,
  HouseSchema,
  NewsArticlesSummarySearchResultSchema,
  OriginatingHouseSchema,
  ProblemDetailsSchema,
  PublicationDocumentSchema,
  PublicationTypeSearchResultSchema,
  StageReferenceSearchResultSchema,
  StageSummarySearchResultSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BillTypes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillTypeSearchResultSchema) },
            'text/json': { schema: resolver(BillTypeSearchResultSchema) },
            'text/plain': { schema: resolver(BillTypeSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bill types.',
      tags: ['BillTypes'],
    }),
    validator(
      'query',
      z.object({
        Category: BillTypeCategorySchema.exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills',
    describeRoute({
      operationId: 'GetBills',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillSummarySearchResultSchema) },
            'text/json': { schema: resolver(BillSummarySearchResultSchema) },
            'text/plain': { schema: resolver(BillSummarySearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bills.',
      tags: ['Bills'],
    }),
    validator(
      'query',
      z.object({
        SearchTerm: z.string().exactOptional(),
        Session: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CurrentHouse: HouseSchema.exactOptional(),
        OriginatingHouse: OriginatingHouseSchema.exactOptional(),
        MemberId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DepartmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        BillStage: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        BillStagesExcluded: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        IsDefeated: z.stringbool().exactOptional(),
        IsWithdrawn: z.stringbool().exactOptional(),
        BillType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        SortOrder: BillSortOrderSchema.exactOptional(),
        BillIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId',
    describeRoute({
      operationId: 'GetBill',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillSchema) },
            'text/json': { schema: resolver(BillSchema) },
            'text/plain': { schema: resolver(BillSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a Bill.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/NewsArticles',
    describeRoute({
      operationId: 'GetNewsArticles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NewsArticlesSummarySearchResultSchema) },
            'text/json': { schema: resolver(NewsArticlesSummarySearchResultSchema) },
            'text/plain': { schema: resolver(NewsArticlesSummarySearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a list of news articles for a Bill.',
      tags: ['BillNews'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Publications',
    describeRoute({
      operationId: 'GetBillPublication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillPublicationListSchema) },
            'text/json': { schema: resolver(BillPublicationListSchema) },
            'text/plain': { schema: resolver(BillPublicationListSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a list of Bill publications.',
      tags: ['Publications'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Stages',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StageSummarySearchResultSchema) },
            'text/json': { schema: resolver(StageSummarySearchResultSchema) },
            'text/plain': { schema: resolver(StageSummarySearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns all Bill stages.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId',
    describeRoute({
      operationId: 'GetBillStageDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillStageDetailsSchema) },
            'text/json': { schema: resolver(BillStageDetailsSchema) },
            'text/plain': { schema: resolver(BillStageDetailsSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a Bill stage.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        billStageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments',
    describeRoute({
      operationId: 'GetAmendments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AmendmentSearchItemSearchResultSchema) },
            'text/json': { schema: resolver(AmendmentSearchItemSearchResultSchema) },
            'text/plain': { schema: resolver(AmendmentSearchItemSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a list of amendments.',
      tags: ['Amendments'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        billStageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        SearchTerm: z.string().exactOptional(),
        Decision: DecisionSchema.exactOptional(),
        MemberId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments/:amendmentId',
    describeRoute({
      operationId: 'GetAmendment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AmendmentDetailSchema) },
            'text/json': { schema: resolver(AmendmentDetailSchema) },
            'text/plain': { schema: resolver(AmendmentDetailSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns an amendment.',
      tags: ['Amendments'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        billStageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        amendmentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Bills/:billId/Stages/:stageId/Publications',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillStagePublicationListSchema) },
            'text/json': { schema: resolver(BillStagePublicationListSchema) },
            'text/plain': { schema: resolver(BillStagePublicationListSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a list of Bill stage publications.',
      tags: ['Publications'],
    }),
    validator(
      'param',
      z.object({
        billId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/PublicationTypes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublicationTypeSearchResultSchema) },
            'text/json': { schema: resolver(PublicationTypeSearchResultSchema) },
            'text/plain': { schema: resolver(PublicationTypeSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of publication types.',
      tags: ['PublicationTypes'],
    }),
    validator(
      'query',
      z.object({
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Publications/:publicationId/Documents/:documentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublicationDocumentSchema) },
            'text/json': { schema: resolver(PublicationDocumentSchema) },
            'text/plain': { schema: resolver(PublicationDocumentSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return information on a document.',
      tags: ['Documents'],
    }),
    validator(
      'param',
      z.object({
        publicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        documentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Publications/:publicationId/Documents/:documentId/Download',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a document.',
      tags: ['Documents'],
    }),
    validator(
      'param',
      z.object({
        publicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        documentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/Bills/:id.rss',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns an Rss feed of a certain Bill.',
      tags: ['Rss'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/allbills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of all Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/privatebills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of private Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/publicbills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of public Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Sittings',
    describeRoute({
      operationId: 'GetSittings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BillStageSittingSearchResultSchema) },
            'text/json': { schema: resolver(BillStageSittingSearchResultSchema) },
            'text/plain': { schema: resolver(BillStageSittingSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Sittings.',
      tags: ['Sittings'],
    }),
    validator(
      'query',
      z.object({
        House: HouseSchema.exactOptional(),
        DateFrom: z.iso.datetime({ offset: true }).exactOptional(),
        DateTo: z.iso.datetime({ offset: true }).exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Stages',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StageReferenceSearchResultSchema) },
            'text/json': { schema: resolver(StageReferenceSearchResultSchema) },
            'text/plain': { schema: resolver(StageReferenceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bill stages.',
      tags: ['Stages'],
    }),
    validator(
      'query',
      z.object({
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
