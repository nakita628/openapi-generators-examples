import { Elysia } from 'elysia'
import {
  AltNameSchema,
  CommitteeSchema,
  CommitteeClassificationSchema,
  CommitteeListSchema,
  CommitteeMembershipSchema,
  CompactPersonSchema,
  CurrentRoleSchema,
  HTTPValidationErrorSchema,
  LinkSchema,
  OrgClassificationSchema,
  PaginationMetaSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CommitteesModel } from './model'

export const committees = new Elysia()
  .model({
    AltName: AltNameSchema,
    Committee: CommitteeSchema,
    CommitteeClassification: CommitteeClassificationSchema,
    CommitteeList: CommitteeListSchema,
    CommitteeMembership: CommitteeMembershipSchema,
    CompactPerson: CompactPersonSchema,
    CurrentRole: CurrentRoleSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Link: LinkSchema,
    OrgClassification: OrgClassificationSchema,
    PaginationMeta: PaginationMetaSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/committees', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CommitteesModel.committee_list_committees_getQuery,
    headers: CommitteesModel.committee_list_committees_getHeaders,
    response: { 200: 'CommitteeList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['committees'],
      summary: 'Committee List',
      operationId: 'committee_list_committees_get',
    },
  })
  .get('/committees/:committee_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CommitteesModel.committee_detail_committees__committee_id__getParams,
    query: CommitteesModel.committee_detail_committees__committee_id__getQuery,
    headers: CommitteesModel.committee_detail_committees__committee_id__getHeaders,
    response: { 200: 'Committee', 422: 'HTTPValidationError' },
    detail: {
      tags: ['committees'],
      summary: 'Committee Detail',
      description: 'Get details on a single committee by ID.',
      operationId: 'committee_detail_committees__committee_id__get',
    },
  })
