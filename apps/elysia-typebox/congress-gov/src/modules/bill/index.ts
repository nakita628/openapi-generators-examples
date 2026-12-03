import { Elysia, t } from 'elysia'
import {
  ActionsSchema,
  ActivitySchema,
  AmendmentsSchema,
  BillSchema,
  BillDetailSchema,
  BillSummariesSchema,
  CoSponsorSchema,
  CommitteeSchema,
  RelatedBillsSchema,
  SponsorSchema,
  SubjectsSchema,
  TextSchema,
  TitlesSchema,
  BillSummariesArraySchema,
  FormatsSchema,
  LegislativeSubjectsSchema,
  PolicyAreaSchema,
  RelationshipDetailsSchema,
  TextVersionsSchema,
  TitlesArraySchema,
} from '../../components/schemas'
import { BillModel } from './model'

export const bill = new Elysia()
  .model({
    Actions: ActionsSchema,
    Activity: ActivitySchema,
    Amendments: AmendmentsSchema,
    Bill: BillSchema,
    BillDetail: BillDetailSchema,
    BillSummaries: BillSummariesSchema,
    CoSponsor: CoSponsorSchema,
    Committee: CommitteeSchema,
    RelatedBills: RelatedBillsSchema,
    Sponsor: SponsorSchema,
    Subjects: SubjectsSchema,
    Text: TextSchema,
    Titles: TitlesSchema,
    BillSummariesArray: BillSummariesArraySchema,
    Formats: FormatsSchema,
    LegislativeSubjects: LegislativeSubjectsSchema,
    PolicyArea: PolicyAreaSchema,
    RelationshipDetails: RelationshipDetailsSchema,
    TextVersions: TextVersionsSchema,
    TitlesArray: TitlesArraySchema,
  })
  .get('/bill', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillModel.getBillsQuery,
    response: { 200: 'Bill', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns a list of bills sorted by date of latest action',
      description: 'Returns a list of bills sorted by date of latest action',
      operationId: 'getBills',
    },
  })
  .get('/bill/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillsByCongressParams,
    query: BillModel.getBillsByCongressQuery,
    response: { 200: 'Bill', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary:
        'Returns a list of bills filtered by the specified congress, sorted by date of latest action',
      description:
        'Returns a list of bills filtered by the specified congress, sorted by date of latest action',
      operationId: 'getBillsByCongress',
    },
  })
  .get('/bill/:congress/:billType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillsByCongressAndBillTypeParams,
    query: BillModel.getBillsByCongressAndBillTypeQuery,
    response: { 200: 'Bill', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary:
        'Returns a list of bills filtered by the specified congress and bill type, sorted by date of latest action.',
      description:
        'Returns a list of bills filtered by the specified congress and bill type, sorted by date of latest action.',
      operationId: 'getBillsByCongressAndBillType',
    },
  })
  .get('/bill/:congress/:billType/:billNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillParams,
    query: BillModel.getBillQuery,
    response: { 200: 'BillDetail', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns detailed information for a specified bill.',
      description: 'Returns detailed information for a specified bill.',
      operationId: 'getBill',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillActionsParams,
    query: BillModel.getBillActionsQuery,
    response: { 200: 'Actions', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of actions on a specified bill.',
      description: 'Returns the list of actions on a specified bill.',
      operationId: 'getBillActions',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/amendments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillAmendmentsParams,
    query: BillModel.getBillAmendmentsQuery,
    response: { 200: 'Amendments', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of amendments to a specified bill.',
      description: 'Returns the list of amendments to a specified bill.',
      operationId: 'getBillAmendments',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillCommitteesParams,
    query: BillModel.getBillCommitteesQuery,
    response: { 200: 'Committee', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of committees associated with a specified bill.',
      description: 'Returns the list of committees associated with a specified bill.',
      operationId: 'getBillCommittees',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/cosponsors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillCosponsorsParams,
    query: BillModel.getBillCosponsorsQuery,
    response: { 200: 'CoSponsor', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of cosponsors on a specified bill.',
      description: 'Returns the list of cosponsors on a specified bill.',
      operationId: 'getBillCosponsors',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/relatedbills', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillRelatedBillsParams,
    query: BillModel.getBillRelatedBillsQuery,
    response: { 200: 'RelatedBills', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of related bills to a specified bill.',
      description: 'Returns the list of related bills to a specified bill.',
      operationId: 'getBillRelatedBills',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/subjects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillSubjectsParams,
    query: BillModel.getBillSubjectsQuery,
    response: { 200: 'Subjects', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of legislative subjects on a specified bill.',
      description: 'Returns the list of legislative subjects on a specified bill.',
      operationId: 'getBillSubjects',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/summaries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillSummariesParams,
    query: BillModel.getBillSummariesQuery,
    response: { 200: 'BillSummaries', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of summaries for a specified bill.',
      description: 'Returns the list of summaries for a specified bill.',
      operationId: 'getBillSummaries',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/text', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillTextsParams,
    query: BillModel.getBillTextsQuery,
    response: { 200: 'Text', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of text versions for a specified bill.',
      description: 'Returns the list of text versions for a specified bill.',
      operationId: 'getBillTexts',
    },
  })
  .get('/bill/:congress/:billType/:billNumber/titles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillModel.getBillTitlesParams,
    query: BillModel.getBillTitlesQuery,
    response: { 200: 'Titles', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns the list of titles for a specified bill.',
      description: 'Returns the list of titles for a specified bill.',
      operationId: 'getBillTitles',
    },
  })
