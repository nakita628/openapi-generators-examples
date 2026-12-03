import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  CursorPaginationSchema,
  EscalationPolicySchema,
  EscalationRuleSchema,
  EscalationTargetReferenceSchema,
  PaginationSchema,
  ReferenceSchema,
  ServiceReferenceSchema,
  TeamReferenceSchema,
} from '../../components/schemas'
import { EscalationPoliciesModel } from './model'

export const escalationPolicies = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    CursorPagination: CursorPaginationSchema,
    EscalationPolicy: EscalationPolicySchema,
    EscalationRule: EscalationRuleSchema,
    EscalationTargetReference: EscalationTargetReferenceSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    ServiceReference: ServiceReferenceSchema,
    TeamReference: TeamReferenceSchema,
  })
  .get('/escalation_policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EscalationPoliciesModel.listEscalationPoliciesQuery,
    headers: EscalationPoliciesModel.listEscalationPoliciesHeaders,
    response: {
      200: EscalationPoliciesModel.listEscalationPoliciesResponse200,
      400: EscalationPoliciesModel.listEscalationPoliciesResponse400,
      401: EscalationPoliciesModel.listEscalationPoliciesResponse401,
      403: EscalationPoliciesModel.listEscalationPoliciesResponse403,
      429: EscalationPoliciesModel.listEscalationPoliciesResponse429,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'List escalation policies',
      description:
        'List all of the existing escalation policies.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      operationId: 'listEscalationPolicies',
    },
  })
  .post('/escalation_policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EscalationPoliciesModel.createEscalationPolicyHeaders,
    body: EscalationPoliciesModel.createEscalationPolicyBody,
    response: {
      201: EscalationPoliciesModel.createEscalationPolicyResponse201,
      400: EscalationPoliciesModel.createEscalationPolicyResponse400,
      401: EscalationPoliciesModel.createEscalationPolicyResponse401,
      402: EscalationPoliciesModel.createEscalationPolicyResponse402,
      403: EscalationPoliciesModel.createEscalationPolicyResponse403,
      429: EscalationPoliciesModel.createEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'Create an escalation policy',
      description:
        'Creates a new escalation policy. At least one escalation rule must be provided.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      operationId: 'createEscalationPolicy',
    },
  })
  .get('/escalation_policies/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EscalationPoliciesModel.getEscalationPolicyParams,
    query: EscalationPoliciesModel.getEscalationPolicyQuery,
    headers: EscalationPoliciesModel.getEscalationPolicyHeaders,
    response: {
      200: EscalationPoliciesModel.getEscalationPolicyResponse200,
      401: EscalationPoliciesModel.getEscalationPolicyResponse401,
      403: EscalationPoliciesModel.getEscalationPolicyResponse403,
      404: EscalationPoliciesModel.getEscalationPolicyResponse404,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'Get an escalation policy',
      description:
        'Get information about an existing escalation policy and its rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      operationId: 'getEscalationPolicy',
    },
  })
  .put('/escalation_policies/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EscalationPoliciesModel.updateEscalationPolicyParams,
    headers: EscalationPoliciesModel.updateEscalationPolicyHeaders,
    body: EscalationPoliciesModel.updateEscalationPolicyBody,
    response: {
      200: EscalationPoliciesModel.updateEscalationPolicyResponse200,
      401: EscalationPoliciesModel.updateEscalationPolicyResponse401,
      402: EscalationPoliciesModel.updateEscalationPolicyResponse402,
      403: EscalationPoliciesModel.updateEscalationPolicyResponse403,
      404: EscalationPoliciesModel.updateEscalationPolicyResponse404,
      429: EscalationPoliciesModel.updateEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'Update an escalation policy',
      description:
        'Updates an existing escalation policy and rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      operationId: 'updateEscalationPolicy',
    },
  })
  .delete('/escalation_policies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EscalationPoliciesModel.deleteEscalationPolicyParams,
    headers: EscalationPoliciesModel.deleteEscalationPolicyHeaders,
    response: {
      204: t.Void(),
      401: EscalationPoliciesModel.deleteEscalationPolicyResponse401,
      403: EscalationPoliciesModel.deleteEscalationPolicyResponse403,
      404: EscalationPoliciesModel.deleteEscalationPolicyResponse404,
      429: EscalationPoliciesModel.deleteEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'Delete an escalation policy',
      description:
        'Deletes an existing escalation policy and rules. The escalation policy must not be in use by any services.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      operationId: 'deleteEscalationPolicy',
    },
  })
  .get('/escalation_policies/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EscalationPoliciesModel.listEscalationPolicyAuditRecordsParams,
    query: EscalationPoliciesModel.listEscalationPolicyAuditRecordsQuery,
    headers: EscalationPoliciesModel.listEscalationPolicyAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse400,
      401: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse401,
      402: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse402,
      403: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse403,
      404: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse404,
      429: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse429,
      500: EscalationPoliciesModel.listEscalationPolicyAuditRecordsResponse500,
    },
    detail: {
      tags: ['Escalation Policies'],
      summary: 'List audit records for an escalation policy',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listEscalationPolicyAuditRecords',
    },
  })
