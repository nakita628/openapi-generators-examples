import { Elysia } from 'elysia'
import {
  BillSchema,
  BillAbstractSchema,
  BillActionSchema,
  BillDocumentLinkSchema,
  BillDocumentOrVersionSchema,
  BillIdentifierSchema,
  BillListSchema,
  BillSponsorshipSchema,
  BillTitleSchema,
  CompactJurisdictionSchema,
  CompactPersonSchema,
  CurrentRoleSchema,
  HTTPValidationErrorSchema,
  JurisdictionClassificationSchema,
  LinkSchema,
  OrgClassificationSchema,
  OrganizationSchema,
  PaginationMetaSchema,
  PersonVoteSchema,
  RelatedBillSchema,
  ValidationErrorSchema,
  VoteCountSchema,
  VoteEventSchema,
} from '../../components/schemas'
import { BillsModel } from './model'

export const bills = new Elysia()
  .model({
    Bill: BillSchema,
    BillAbstract: BillAbstractSchema,
    BillAction: BillActionSchema,
    BillDocumentLink: BillDocumentLinkSchema,
    BillDocumentOrVersion: BillDocumentOrVersionSchema,
    BillIdentifier: BillIdentifierSchema,
    BillList: BillListSchema,
    BillSponsorship: BillSponsorshipSchema,
    BillTitle: BillTitleSchema,
    CompactJurisdiction: CompactJurisdictionSchema,
    CompactPerson: CompactPersonSchema,
    CurrentRole: CurrentRoleSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    JurisdictionClassification: JurisdictionClassificationSchema,
    Link: LinkSchema,
    OrgClassification: OrgClassificationSchema,
    Organization: OrganizationSchema,
    PaginationMeta: PaginationMetaSchema,
    PersonVote: PersonVoteSchema,
    RelatedBill: RelatedBillSchema,
    ValidationError: ValidationErrorSchema,
    VoteCount: VoteCountSchema,
    VoteEvent: VoteEventSchema,
  })
  .get('/bills', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BillsModel.bills_search_bills_getQuery,
    headers: BillsModel.bills_search_bills_getHeaders,
    response: { 200: 'BillList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['bills'],
      summary: 'Bills Search',
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      operationId: 'bills_search_bills_get',
    },
  })
  .get('/bills/ocd-bill/:openstates_bill_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BillsModel.bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getParams,
    query: BillsModel.bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getQuery,
    headers: BillsModel.bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getHeaders,
    response: { 200: 'Bill', 422: 'HTTPValidationError' },
    detail: {
      tags: ['bills'],
      summary: 'Bill Detail By Id',
      description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
      operationId: 'bill_detail_by_id_bills_ocd_bill__openstates_bill_id__get',
    },
  })
  .get('/bills/:jurisdiction/:session/:bill_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BillsModel.bill_detail_bills__jurisdiction___session___bill_id__getParams,
    query: BillsModel.bill_detail_bills__jurisdiction___session___bill_id__getQuery,
    headers: BillsModel.bill_detail_bills__jurisdiction___session___bill_id__getHeaders,
    response: { 200: 'Bill', 422: 'HTTPValidationError' },
    detail: {
      tags: ['bills'],
      summary: 'Bill Detail',
      description: 'Obtain bill information based on (state, session, bill_id).',
      operationId: 'bill_detail_bills__jurisdiction___session___bill_id__get',
    },
  })
