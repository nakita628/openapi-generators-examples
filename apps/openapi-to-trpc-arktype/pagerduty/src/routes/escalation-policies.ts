import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  EscalationPolicySchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const escalationPoliciesRouter = t.router({
  getEscalationPolicies: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
        'user_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'include[]?': "'services' | 'teams' | 'targets' | 'escalation_rule_assignment_strategies'",
        'sort_by?': "'name' | 'name:asc' | 'name:desc'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ escalation_policies: type(EscalationPolicySchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEscalationPolicies: t.procedure
    .input(type({ escalation_policy: EscalationPolicySchema }))
    .output(type({ escalation_policy: EscalationPolicySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEscalationPoliciesId: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?': "'services' | 'teams' | 'targets' | 'escalation_rule_assignment_strategies'",
      }),
    )
    .output(type({ escalation_policy: EscalationPolicySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEscalationPoliciesId: t.procedure
    .input(type({ id: 'string', escalation_policy: EscalationPolicySchema }))
    .output(type({ escalation_policy: EscalationPolicySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEscalationPoliciesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEscalationPoliciesIdAuditRecords: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
