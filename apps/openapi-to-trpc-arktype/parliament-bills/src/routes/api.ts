import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmendmentDetailSchema,
  AmendmentSearchItemSearchResultSchema,
  BillPublicationListSchema,
  BillSchema,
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
  PublicationDocumentSchema,
  PublicationTypeSearchResultSchema,
  StageReferenceSearchResultSchema,
  StageSummarySearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BillTypes: t.procedure
    .input(
      type({
        'Category?': BillTypeCategorySchema,
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BillTypeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bills: t.procedure
    .input(
      type({
        'SearchTerm?': 'string',
        'Session?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'CurrentHouse?': HouseSchema,
        'OriginatingHouse?': OriginatingHouseSchema,
        'MemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'DepartmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'BillStage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'BillStagesExcluded?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'IsDefeated?': 'boolean',
        'IsWithdrawn?': 'boolean',
        'BillType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'SortOrder?': BillSortOrderSchema,
        'BillIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BillSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillId: t.procedure
    .input(type({ billId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdNewsArticles: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(NewsArticlesSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdPublications: t.procedure
    .input(type({ billId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BillPublicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStages: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StageSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageId: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        billStageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BillStageDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendments: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        billStageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'SearchTerm?': 'string',
        'Decision?': DecisionSchema,
        'MemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AmendmentSearchItemSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        billStageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        amendmentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AmendmentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesStageIdPublications: t.procedure
    .input(
      type({
        billId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        stageId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BillStagePublicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationTypes: t.procedure
    .input(
      type({
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PublicationTypeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentId: t.procedure
    .input(
      type({
        publicationId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        documentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PublicationDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload: t.procedure
    .input(
      type({
        publicationId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        documentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RssBillsIdRss: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RssAllbillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RssPrivatebillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RssPublicbillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Sittings: t.procedure
    .input(
      type({
        'House?': HouseSchema,
        'DateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'DateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BillStageSittingSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Stages: t.procedure
    .input(
      type({
        'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StageReferenceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
