import { Elysia } from 'elysia'
import {
  AuditCandidateSearchSchema,
  AuditCandidateSearchListSchema,
  AuditCommitteeSearchSchema,
  AuditCommitteeSearchListSchema,
  CandidateSearchSchema,
  CandidateSearchListSchema,
  CommitteeSearchSchema,
  CommitteeSearchListSchema,
} from '../../components/schemas'
import { NamesModel } from './model'

export const names = new Elysia()
  .model({
    AuditCandidateSearch: AuditCandidateSearchSchema,
    AuditCandidateSearchList: AuditCandidateSearchListSchema,
    AuditCommitteeSearch: AuditCommitteeSearchSchema,
    AuditCommitteeSearchList: AuditCommitteeSearchListSchema,
    CandidateSearch: CandidateSearchSchema,
    CandidateSearchList: CandidateSearchListSchema,
    CommitteeSearch: CommitteeSearchSchema,
    CommitteeSearchList: CommitteeSearchListSchema,
  })
  .get('/names/audit_candidates', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesAudit_candidatesQuery,
    response: { default: 'AuditCandidateSearchList' },
    detail: {
      tags: ['audit'],
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      operationId: 'getNamesAudit_candidates',
    },
  })
  .get('/names/audit_committees', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesAudit_committeesQuery,
    response: { default: 'AuditCommitteeSearchList' },
    detail: {
      tags: ['audit'],
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      operationId: 'getNamesAudit_committees',
    },
  })
  .get('/names/candidates', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesCandidatesQuery,
    response: { default: 'CandidateSearchList' },
    detail: {
      tags: ['search'],
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      operationId: 'getNamesCandidates',
    },
  })
  .get('/names/committees', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesCommitteesQuery,
    response: { default: 'CommitteeSearchList' },
    detail: {
      tags: ['search'],
      description:
        "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
      operationId: 'getNamesCommittees',
    },
  })
