import { t, type UnwrapSchema } from 'elysia'
import { EscalationPolicySchema, PaginationSchema } from '../../components/schemas'

export const EscalationPoliciesModel = {
  listEscalationPoliciesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    'user_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'include[]': t.Optional(
      t.UnionEnum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'], {
        default: undefined,
      }),
    ),
    sort_by: t.Optional(t.UnionEnum(['name', 'name:asc', 'name:desc'], { default: 'name' })),
  }),
  listEscalationPoliciesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listEscalationPoliciesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ escalation_policies: t.Array(EscalationPolicySchema) }),
  ]),
  listEscalationPoliciesResponse400: t.Unknown(),
  listEscalationPoliciesResponse401: t.Unknown(),
  listEscalationPoliciesResponse403: t.Unknown(),
  listEscalationPoliciesResponse429: t.Unknown(),
  createEscalationPolicyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.Optional(t.String({ format: 'email' })),
  }),
  createEscalationPolicyBody: t.Object({ escalation_policy: EscalationPolicySchema }),
  createEscalationPolicyResponse201: t.Object({ escalation_policy: EscalationPolicySchema }),
  createEscalationPolicyResponse400: t.Unknown(),
  createEscalationPolicyResponse401: t.Unknown(),
  createEscalationPolicyResponse402: t.Unknown(),
  createEscalationPolicyResponse403: t.Unknown(),
  createEscalationPolicyResponse429: t.Unknown(),
  getEscalationPolicyParams: t.Object({ id: t.String() }),
  getEscalationPolicyQuery: t.Object({
    'include[]': t.Optional(
      t.UnionEnum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'], {
        default: undefined,
      }),
    ),
  }),
  getEscalationPolicyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getEscalationPolicyResponse200: t.Object({ escalation_policy: EscalationPolicySchema }),
  getEscalationPolicyResponse401: t.Unknown(),
  getEscalationPolicyResponse403: t.Unknown(),
  getEscalationPolicyResponse404: t.Unknown(),
  updateEscalationPolicyParams: t.Object({ id: t.String() }),
  updateEscalationPolicyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateEscalationPolicyBody: t.Object({ escalation_policy: EscalationPolicySchema }),
  updateEscalationPolicyResponse200: t.Object({ escalation_policy: EscalationPolicySchema }),
  updateEscalationPolicyResponse401: t.Unknown(),
  updateEscalationPolicyResponse402: t.Unknown(),
  updateEscalationPolicyResponse403: t.Unknown(),
  updateEscalationPolicyResponse404: t.Unknown(),
  updateEscalationPolicyResponse429: t.Unknown(),
  deleteEscalationPolicyParams: t.Object({ id: t.String() }),
  deleteEscalationPolicyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteEscalationPolicyResponse401: t.Unknown(),
  deleteEscalationPolicyResponse403: t.Unknown(),
  deleteEscalationPolicyResponse404: t.Unknown(),
  deleteEscalationPolicyResponse429: t.Unknown(),
  listEscalationPolicyAuditRecordsParams: t.Object({ id: t.String() }),
  listEscalationPolicyAuditRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
  }),
  listEscalationPolicyAuditRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listEscalationPolicyAuditRecordsResponse400: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse401: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse402: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse403: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse404: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse429: t.Unknown(),
  listEscalationPolicyAuditRecordsResponse500: t.Unknown(),
} as const

export type EscalationPoliciesModel = {
  [k in keyof typeof EscalationPoliciesModel]: UnwrapSchema<(typeof EscalationPoliciesModel)[k]>
}
